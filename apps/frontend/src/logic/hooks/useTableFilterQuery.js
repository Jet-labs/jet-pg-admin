import { useEffect, useState } from "react";
import { useDebounce } from "@uidotdev/usehooks";
import { CONSTANTS } from "../../constants";

/**
 * Operator mapping from SQL-like operators to query format keys.
 */
const OPERATOR_MAP = {
  "=": "eq",
  "!=": "ne",
  ">": "gt",
  ">=": "gte",
  "<": "lt",
  "<=": "lte",
  LIKE: "like",
  "NOT LIKE": "nlike",
  ILIKE: "ilike",
  "NOT ILIKE": "nilike",
  IN: "in",
  "NOT IN": "nin",
  "IS NULL": "null",
  "IS NOT NULL": "nnull",
  "@>": "contains",
  "<@": "containedBy",
  "?": "hasKey",
};

/**
 * Build a single filter condition with proper operator handling.
 * @param {object} filter - { field, operator, value }
 * @returns {object|null} Query condition object
 */
const buildFilterCondition = (filter) => {
  const { field, operator, value } = filter;

  // Handle NULL checks (no value needed)
  if (operator === "IS NULL") {
    return { [field]: { null: true } };
  }
  if (operator === "IS NOT NULL") {
    return { [field]: { nnull: true } };
  }

  // Handle BETWEEN operator
  if (operator === "BETWEEN") {
    if (Array.isArray(value) && value.length === 2) {
      return {
        AND: [{ [field]: { gte: value[0] } }, { [field]: { lte: value[1] } }],
      };
    }
    return null;
  }

  // Handle STARTS_WITH
  if (operator === "STARTS_WITH") {
    return { [field]: { ilike: `${value}%` } };
  }

  // Handle ENDS_WITH
  if (operator === "ENDS_WITH") {
    return { [field]: { ilike: `%${value}` } };
  }

  // Handle array values (IN, NOT IN)
  if (Array.isArray(value)) {
    const mappedOp = OPERATOR_MAP[operator] || operator.toLowerCase();
    return { [field]: { [mappedOp]: value } };
  }

  // Handle standard operators
  const mappedOperator = OPERATOR_MAP[operator] || operator.toLowerCase();
  return { [field]: { [mappedOperator]: value } };
};

/**
 * Build complex filter query from filter structure.
 * Handles nested groups, special operators, and combinators.
 * @param {Array} filters - Array of filter objects
 * @returns {object|null} Composed query object
 */
const buildComplexFilterQuery = (filters) => {
  if (!filters || filters.length === 0) return null;

  const stack = [{ combinator: "AND", queries: [] }];
  let currentLevel = stack[0];

  filters.forEach((filter) => {
    // Handle group start — create new nesting level
    if (filter.groupStart) {
      const newLevel = { combinator: "AND", queries: [] };
      stack.push(newLevel);
      currentLevel = newLevel;
      return;
    }

    // Handle group end — pop level and add to parent
    if (filter.groupEnd) {
      const completedLevel = stack.pop();
      currentLevel = stack[stack.length - 1];

      if (completedLevel.queries.length > 0) {
        const groupQuery =
          completedLevel.queries.length === 1
            ? completedLevel.queries[0]
            : { [completedLevel.combinator]: completedLevel.queries };
        currentLevel.queries.push(groupQuery);
      }
      return;
    }

    // Handle combinator
    if (filter.combinator) {
      currentLevel.combinator = filter.combinator;
      return;
    }

    // Handle regular filter rule
    if (filter.field && filter.operator) {
      const query = buildFilterCondition(filter);
      if (query) {
        currentLevel.queries.push(query);
      }
    }
  });

  // Build final query from root level
  if (currentLevel.queries.length === 0) return null;
  if (currentLevel.queries.length === 1) return currentLevel.queries[0];
  return { [currentLevel.combinator]: currentLevel.queries };
};

/**
 * Build search query across all string-type columns.
 * @param {string} searchTerm
 * @param {Array} databaseTableColumns
 * @returns {object|null} OR-combined ilike query
 */
const buildSearchQuery = (searchTerm, databaseTableColumns) => {
  if (!searchTerm || !databaseTableColumns) return null;

  const trimmedSearchTerm = searchTerm.trim();
  const searchQueries = [];

  databaseTableColumns.forEach((column) => {
    const columnType =
      CONSTANTS.POSTGRE_SQL_DATA_TYPES[column.databaseTableColumnType];

    // Only search in string type columns
    if (columnType && columnType.normalizedType === CONSTANTS.DATA_TYPES.STRING) {
      searchQueries.push({
        [column.databaseTableColumnName]: {
          ilike: `%${trimmedSearchTerm}%`,
        },
      });
    }
  });

  if (searchQueries.length === 0) return null;
  if (searchQueries.length === 1) return searchQueries[0];
  return { OR: searchQueries };
};

/**
 * Custom hook that builds a filter query from column filters and search term.
 *
 * @param {object} params
 * @param {Array} params.databaseTableColumnFilters - Active filter rules
 * @param {string} params.searchTerm - Raw search term (will be debounced internally)
 * @param {Array} params.databaseTableColumns - Column metadata
 * @param {string} params.databaseTableName - Table name
 * @returns {{ filterQuery: object|null, debouncedSearchTerm: string }}
 */
export const useTableFilterQuery = ({
  databaseTableColumnFilters,
  searchTerm,
  databaseTableColumns,
  databaseTableName,
}) => {
  const [filterQuery, setFilterQuery] = useState(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    let composedFilterQuery = null;
    let searchQuery = null;

    // Build filter query from complex filter structure
    if (
      databaseTableColumns &&
      databaseTableName &&
      databaseTableColumnFilters &&
      databaseTableColumnFilters.length > 0
    ) {
      composedFilterQuery = buildComplexFilterQuery(databaseTableColumnFilters);
    }

    // Build search query
    if (
      databaseTableColumns &&
      databaseTableName &&
      debouncedSearchTerm &&
      debouncedSearchTerm.trim() !== ""
    ) {
      searchQuery = buildSearchQuery(
        debouncedSearchTerm.trim(),
        databaseTableColumns
      );
    }

    // Combine filter and search queries
    if (composedFilterQuery && searchQuery) {
      setFilterQuery({ AND: [composedFilterQuery, searchQuery] });
    } else if (composedFilterQuery) {
      setFilterQuery(composedFilterQuery);
    } else if (searchQuery) {
      setFilterQuery(searchQuery);
    } else {
      setFilterQuery(null);
    }
  }, [
    databaseTableColumnFilters,
    debouncedSearchTerm,
    databaseTableColumns,
    databaseTableName,
  ]);

  return { filterQuery, debouncedSearchTerm };
};
