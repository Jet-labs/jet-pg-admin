import PropTypes from "prop-types";
import { FaPlus } from "react-icons/fa";
import { MdOutlineRefresh } from "react-icons/md";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";
import { AppliedFiltersCompact } from "./databaseTableAppliedFilters";

/**
 * Main toolbar for the database table grid.
 * Shows: applied filters summary, add row, add filter, refresh buttons.
 */
export const DatabaseTableGridToolbar = ({
  databaseTableColumnFilters,
  debouncedSearchTerm,
  isFetchingDatabaseTableRows,
  onAddRow,
  onAddFilter,
  onRefresh,
  onClearAllFilters,
  onEditFilters,
}) => {
  const hasActiveFilters =
    databaseTableColumnFilters && databaseTableColumnFilters.length > 0;

  return (
    <div className="px-2 py-2 border-b border-border flex flex-row justify-between items-start gap-2 w-full">
      <div className="flex flex-row justify-end items-center gap-2">
        <AppliedFiltersCompact
          databaseTableColumnFilters={databaseTableColumnFilters}
          debouncedSearchTerm={debouncedSearchTerm}
          onClearAllFilters={onClearAllFilters}
          onEditFilters={onEditFilters}
        />

        {!hasActiveFilters && (
          <Button onClick={onAddRow} variant="soft" size="sm">
            <FaPlus className="mr-2 h-4 w-4" />
            {CONSTANTS.STRINGS.DATABASE_TABLE_VIEW_ADD_ROW}
          </Button>
        )}

        <Button onClick={onAddFilter} variant="soft" size="sm">
          <FaPlus className="mr-2 h-4 w-4" />
          {CONSTANTS.STRINGS.DATABASE_TABLE_VIEW_ADD_FILTER}
        </Button>

        <Button
          onClick={onRefresh}
          variant="soft"
          size="sm"
          className="px-1"
        >
          <MdOutlineRefresh
            className={`h-5 w-5 ${
              isFetchingDatabaseTableRows ? "animate-spin" : ""
            }`}
          />
        </Button>
      </div>
    </div>
  );
};

DatabaseTableGridToolbar.propTypes = {
  databaseTableColumnFilters: PropTypes.array.isRequired,
  debouncedSearchTerm: PropTypes.string,
  isFetchingDatabaseTableRows: PropTypes.bool,
  onAddRow: PropTypes.func.isRequired,
  onAddFilter: PropTypes.func.isRequired,
  onRefresh: PropTypes.func.isRequired,
  onClearAllFilters: PropTypes.func.isRequired,
  onEditFilters: PropTypes.func.isRequired,
};
