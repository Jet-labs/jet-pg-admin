import { useCallback, useEffect, useMemo, useState } from "react";
import { PostgreSQLUtils } from "../../utils/postgre";

/**
 * Custom hook that encapsulates row selection state and logic,
 * including "select all" across pages and building the query
 * for bulk operations on selected rows.
 *
 * @param {object} params
 * @param {Array} params.databaseTableRows - Current page of row data
 * @param {Array} params.databaseTablePrimaryKey - Primary key column names
 * @param {number} params.databaseTableRowCount - Total row count (across all pages)
 * @returns {object} Selection state, handlers, and computed query
 */
export const useTableRowSelection = ({
  databaseTableRows,
  databaseTablePrimaryKey,
  databaseTableRowCount,
}) => {
  const [rowSelection, setRowSelection] = useState({});
  const [isAllRowSelectChecked, setIsAllRowSelectChecked] = useState(false);

  // Selection banner becomes visible when any rows are selected
  const selectedRowCount = Object.keys(rowSelection).length;
  const isSelectAllRowCheckBoxEnabled = selectedRowCount > 0;

  // Reset "select all" when row selection changes
  useEffect(() => {
    if (selectedRowCount === 0) {
      setIsAllRowSelectChecked(false);
    }
  }, [selectedRowCount]);

  /**
   * Toggle the "select all rows across pages" checkbox.
   */
  const handleToggleAllRowSelectCheckbox = useCallback((checked) => {
    setIsAllRowSelectChecked(checked);
  }, []);

  /**
   * Clear all row selections.
   */
  const handleClearSelection = useCallback(() => {
    setRowSelection({});
    setIsAllRowSelectChecked(false);
  }, []);

  /**
   * Build a WHERE clause query from the selected rows' primary keys.
   * This is used by bulk delete/export to target specific rows.
   */
  const multipleSelectedQuery = useMemo(() => {
    if (!databaseTableRows || selectedRowCount === 0) return null;

    const selectedIndices = Object.keys(rowSelection)
      .map(Number)
      .filter((idx) => !isNaN(idx));

    const selectedRows = selectedIndices
      .map((idx) => databaseTableRows[idx])
      .filter(Boolean);

    if (selectedRows.length === 0) return null;

    // Build OR query from each selected row's primary key
    const pkColumns = databaseTablePrimaryKey || ["ctid"];
    const conditions = selectedRows.map((row) =>
      PostgreSQLUtils.combinePrimaryKeyToWhereClause(pkColumns, row)
    );

    if (conditions.length === 1) return conditions[0];
    return { OR: conditions };
  }, [rowSelection, databaseTableRows, databaseTablePrimaryKey]);

  return {
    rowSelection,
    setRowSelection,
    isSelectAllRowCheckBoxEnabled,
    isAllRowSelectChecked,
    selectedRowCount,
    multipleSelectedQuery,
    handleToggleAllRowSelectCheckbox,
    handleClearSelection,
  };
};
