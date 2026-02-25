import PropTypes from "prop-types";
import { CONSTANTS } from "../../../constants";
import { Checkbox } from "../ui/checkbox";
import { DatabaseTableRowsDeletionForm } from "./databaseTableRowsDeletionForm";
import { DatabaseTableRowsExportForm } from "./databaseTableRowsExportForm";

/**
 * Banner shown when rows are selected via checkbox.
 * Contains: select-all checkbox, export button, delete button.
 */
export const DatabaseTableGridSelectionBanner = ({
  tenantID,
  databaseSchemaName,
  databaseTableName,
  filterQuery,
  isAllRowSelectChecked,
  databaseTableRowCount,
  selectedRowCount,
  multipleSelectedQuery,
  onToggleSelectAll,
  onReload,
}) => {
  if (selectedRowCount <= 0 || isNaN(databaseTableRowCount)) return null;

  const displayCount = isAllRowSelectChecked
    ? databaseTableRowCount
    : selectedRowCount;

  return (
    <div className="w-full flex flex-row bg-[#ffe7a4] justify-between items-center gap-2 p-2 border-b border-border">
      <div>
        <Checkbox
          checked={isAllRowSelectChecked}
          onChange={(e) => onToggleSelectAll(e.target.checked)}
          className="!p-0 text-primary hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <span className="text-sm font-medium mr-2 text-foreground">
          {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_SELECT_ALL_ROWS(
            databaseTableRowCount
          )}
        </span>
      </div>
      <div className="flex flex-row justify-end items-center">
        <DatabaseTableRowsExportForm
          tenantID={tenantID}
          databaseSchemaName={databaseSchemaName}
          databaseTableName={databaseTableName}
          filterQuery={filterQuery}
          isAllRowSelectChecked={isAllRowSelectChecked}
          databaseTableRowCount={databaseTableRowCount}
          rowSelectionCount={displayCount}
          multipleSelectedQuery={multipleSelectedQuery}
        />
        <DatabaseTableRowsDeletionForm
          tenantID={tenantID}
          databaseSchemaName={databaseSchemaName}
          databaseTableName={databaseTableName}
          filterQuery={filterQuery}
          isAllRowSelectChecked={isAllRowSelectChecked}
          databaseTableRowCount={databaseTableRowCount}
          rowSelectionCount={displayCount}
          multipleSelectedQuery={multipleSelectedQuery}
          reloadDatabaseTableRows={onReload}
        />
      </div>
    </div>
  );
};

DatabaseTableGridSelectionBanner.propTypes = {
  tenantID: PropTypes.number.isRequired,
  databaseSchemaName: PropTypes.string.isRequired,
  databaseTableName: PropTypes.string.isRequired,
  filterQuery: PropTypes.object,
  isAllRowSelectChecked: PropTypes.bool.isRequired,
  databaseTableRowCount: PropTypes.number,
  selectedRowCount: PropTypes.number.isRequired,
  multipleSelectedQuery: PropTypes.object,
  onToggleSelectAll: PropTypes.func.isRequired,
  onReload: PropTypes.func.isRequired,
};
