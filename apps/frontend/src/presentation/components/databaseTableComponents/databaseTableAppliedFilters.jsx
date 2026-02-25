import React from "react";
import { FaTimes, FaFilter, FaEdit } from "react-icons/fa";
import PropTypes from "prop-types";
import { Button } from "../ui/button";

/**
 * Compact applied-filters summary shown in the toolbar.
 * Displays filter count and search term with edit/clear actions.
 */
export const AppliedFiltersCompact = ({
    databaseTableColumnFilters,
    debouncedSearchTerm,
    onClearAllFilters,
    onEditFilters,
}) => {
    const filterCount =
        databaseTableColumnFilters?.filter(
            (f) => f.field && !f.groupStart && !f.groupEnd && !f.combinator
    ).length || 0;

    const hasFilters = filterCount > 0;
    const hasSearch = !!debouncedSearchTerm;

    if (!hasFilters && !hasSearch) return null;

    return (
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded text-sm border border-transparent">
          <FaFilter className="h-3.5 w-3.5 text-primary" />

          <div className="flex items-center gap-2">
              {hasFilters && (
                  <span className="font-medium text-primary text-xs">
                      {filterCount} filter{filterCount !== 1 ? "s" : ""}
                  </span>
              )}
              {hasFilters && hasSearch && (
                  <span className="text-primary text-xs">•</span>
              )}
              {hasSearch && (
                  <span className="font-medium text-primary text-xs">
                      Search: &quot;{debouncedSearchTerm.substring(0, 20)}
                      {debouncedSearchTerm.length > 20 ? "..." : ""}&quot;
                  </span>
              )}
          </div>

          <div className="flex items-center gap-0.5 ml-1">
              {onEditFilters && (
                  <Button
                      onClick={onEditFilters}
                      variant="ghost"
                      size="sm"
                      className="!px-1"
                      title="Edit filters"
                  >
                      <FaEdit className="h-3 w-3" />
                  </Button>
              )}
              <Button
                  onClick={onClearAllFilters}
                  variant="ghost"
                  size="sm"
                  className="!px-1"
                  title="Clear all"
              >
                  <FaTimes className="h-3 w-3" />
              </Button>
          </div>
      </div>
  );
};

AppliedFiltersCompact.propTypes = {
    databaseTableColumnFilters: PropTypes.array,
    debouncedSearchTerm: PropTypes.string,
    onClearAllFilters: PropTypes.func.isRequired,
    onEditFilters: PropTypes.func,
};
