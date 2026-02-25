import PropTypes from "prop-types";
import { useCallback, useMemo, useState } from "react";
import { useDatabaseTable } from "../../../logic/hooks/useDatabaseTable";
import { useDatabaseTableMutations } from "../../../logic/hooks/useDatabaseTableMutations";
import { useDatabaseTableRows } from "../../../logic/hooks/useDatabaseTableRows";
import { useDatabaseTableStatistics } from "../../../logic/hooks/useDatabaseTableStatistics";
import { useTableFilterQuery } from "../../../logic/hooks/useTableFilterQuery";
import { useTableRowEditing } from "../../../logic/hooks/useTableRowEditing";
import { useTableRowSelection } from "../../../logic/hooks/useTableRowSelection";
import { DataTable } from "../ui/dataTable";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { DatabaseTableColumnFilter } from "./databaseTableColumnFilter";
import { DatabaseTableGridChangesBanner } from "./databaseTableGridChangesBanner";
import { getFormattedTableColumns } from "./databaseTableGridFormatter";
import { DatabaseTableGridNewRowBanner } from "./databaseTableGridNewRowBanner";
import { DatabaseTableGridSelectionBanner } from "./databaseTableGridSelectionBanner";
import { DatabaseTableGridToolbar } from "./databaseTableGridToolbar";
import { DatabaseTableStatistics } from "./databaseTableStatistics";

export const DatabaseTableGrid = ({
  tenantID,
  databaseSchemaName,
  databaseTableName,
  showStats,
  containerClass,
  initialFilterQuery,
  visiblyShowPagination = true,
  visiblyShowFilters = true,
}) => {
  // --- Pagination & sorting state ---
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sorting, setSorting] = useState([]);

  // --- Filter state ---
  const [searchTerm, setSearchTerm] = useState("");
  const [databaseTableColumnFilters, setDatabaseTableColumnFilters] = useState(
    initialFilterQuery || []
  );
  const [
    isDatabaseTableColumnFiltersMenuOpen,
    setIsDatabaseTableColumnFilterMenuOpen,
  ] = useState(false);

  // --- Data fetching hooks ---
  const {
    databaseTableColumns,
    databaseTablePrimaryKey,
    databaseTableColumnForeignKeyMap,
    isLoading: isLoadingDatabaseTable,
    error: loadDatabaseTableError,
    isFetching: isFetchingDatabaseTable,
  } = useDatabaseTable({ tenantID, databaseSchemaName, databaseTableName });

  // Build filter query from column filters + search term
  const { filterQuery, debouncedSearchTerm } = useTableFilterQuery({
    databaseTableColumnFilters,
    searchTerm,
    databaseTableColumns,
    databaseTableName,
  });

  const {
    isLoading: isLoadingDatabaseTableRows,
    rows: databaseTableRows,
    error: loadDatabaseTableRowsError,
    isFetching: isFetchingDatabaseTableRows,
    reloadDatabaseTableRows,
    invalidateDatabaseTableRows,
  } = useDatabaseTableRows({
    tenantID,
    databaseSchemaName,
    databaseTableName,
    page,
    pageSize,
    databaseTablePrimaryKey,
    filterQuery,
    databaseTableColumnSortModel:
      sorting.length > 0
        ? { field: sorting[0].id, order: sorting[0].desc ? "desc" : "asc" }
        : null,
  });

  const { databaseTableRowCount, isLoading: isLoadingDatabaseTableStatistics } =
    useDatabaseTableStatistics({
      tenantID,
      databaseSchemaName,
      databaseTableName,
      filterQuery,
    });

  // --- Mutation hooks ---
  const {
    bulkAddRows: bulkAdditionDatabaseTableRows,
    bulkUpdateRows: bulkUpdateDatabaseTableRows,
    isAdding: isBulkAddingDatabaseTableRows,
    isUpdating: isBulkUpdatingDatabaseTableRows,
  } = useDatabaseTableMutations({
    tenantID,
    databaseSchemaName,
    databaseTableName,
    reloadDatabaseTableRows,
    invalidateDatabaseTableRows,
    onBulkAddSuccess: () => editingState.handleClearNewRows(),
    onBulkUpdateSuccess: () => editingState.handleClearRowChanges(),
  });

  // --- Row editing hook ---
  const editingState = useTableRowEditing({
    databaseTableColumns,
    invalidateDatabaseTableRows,
    reloadDatabaseTableRows,
    bulkUpdateDatabaseTableRows,
    bulkAdditionDatabaseTableRows,
  });

  // --- Row selection hook ---
  const selectionState = useTableRowSelection({
    databaseTableRows,
    databaseTablePrimaryKey,
    databaseTableRowCount: databaseTableRowCount
      ? parseInt(databaseTableRowCount)
      : 0,
  });

  // --- Column definitions (memoized, with refs to avoid re-renders) ---
  const formattedDatabaseTableColumns = useMemo(() => {
    if (!databaseTableColumns || !databaseTableName) return [];

    const cols = getFormattedTableColumns({
      databaseTableColumns,
      tenantID,
      databaseSchemaName,
      databaseTableName,
      databaseTableColumnForeignKeyMap,
    });

    // Attach refs via meta so columns aren't recreated on every edit
    return cols.map((col) => ({
      ...col,
      meta: {
        ...col.meta,
        updateDataRef: editingState.updateDataRef,
        dirtyChangesRef: editingState.dirtyChangesRef,
        newRowsExistRef: editingState.newRowsExistRef,
      },
    }));
  }, [
    databaseTableName,
    databaseTableColumnForeignKeyMap,
    databaseTableColumns,
  ]);

  // --- Filter menu handlers ---
  const handleOpenFilterMenu = useCallback(() => {
    setIsDatabaseTableColumnFilterMenuOpen(true);
  }, []);

  const handleCloseFilterMenu = useCallback(() => {
    setIsDatabaseTableColumnFilterMenuOpen(false);
  }, []);

  const handleClearAllFilters = useCallback(() => {
    setDatabaseTableColumnFilters([]);
    setSearchTerm("");
  }, []);

  const handleEditFilters = useCallback(() => {
    setIsDatabaseTableColumnFilterMenuOpen(true);
  }, []);

  const handleRefresh = useCallback(() => {
    invalidateDatabaseTableRows();
    reloadDatabaseTableRows();
  }, [invalidateDatabaseTableRows, reloadDatabaseTableRows]);

  // --- Determine which banner/toolbar to show ---
  const hasUnsavedChanges = editingState.databaseTableRowChangeCount > 0;
  const hasNewRows =
    editingState.databaseTableNewRows &&
    editingState.databaseTableNewRows.length > 0;
  const hasSelection = selectionState.isSelectAllRowCheckBoxEnabled;
  const showToolbar =
    !hasUnsavedChanges && !hasSelection && visiblyShowFilters;

  // --- Composed data for DataTable ---
  const tableData = useMemo(
    () => [
      ...(editingState.databaseTableNewRows || []),
      ...(databaseTableRows || []),
    ],
    [editingState.databaseTableNewRows, databaseTableRows]
  );

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingDatabaseTable || isLoadingDatabaseTableRows}
      error={loadDatabaseTableRowsError || loadDatabaseTableError}
      isFetching={isFetchingDatabaseTableRows || isFetchingDatabaseTable}
      refetch={reloadDatabaseTableRows}
    >
      <div
        className={`w-full h-full !overflow-y-hidden flex flex-col justify-start items-stretch ${containerClass} `}
      >
        <div className="w-full flex flex-col justify-start items-stretch">
          {/* Statistics */}
          {showStats && (
            <div className="p-2 border-b border-border">
              <DatabaseTableStatistics
                tenantID={tenantID}
                databaseSchemaName={databaseSchemaName}
                databaseTableName={databaseTableName}
                isLoadingDatabaseTableStatistics={
                  isLoadingDatabaseTableStatistics
                }
                databaseTableRowCount={databaseTableRowCount}
              />
            </div>
          )}

          {/* Toolbar — visible only when no banners are showing */}
          {showToolbar && (
            <DatabaseTableGridToolbar
              databaseTableColumnFilters={databaseTableColumnFilters}
              debouncedSearchTerm={debouncedSearchTerm}
              isFetchingDatabaseTableRows={isFetchingDatabaseTableRows}
              onAddRow={editingState.handleAddBlankRow}
              onAddFilter={handleOpenFilterMenu}
              onRefresh={handleRefresh}
              onClearAllFilters={handleClearAllFilters}
              onEditFilters={handleEditFilters}
            />
          )}

          {/* Unsaved changes banner */}
          <DatabaseTableGridChangesBanner
            changeCount={editingState.databaseTableRowChangeCount}
            isSaving={isBulkUpdatingDatabaseTableRows}
            onSave={editingState.handleCommitRowChanges}
            onDiscard={editingState.handleClearRowChanges}
          />

          {/* New rows banner */}
          <DatabaseTableGridNewRowBanner
            newRowCount={
              editingState.databaseTableNewRows
                ? editingState.databaseTableNewRows.length
                : 0
            }
            isSaving={isBulkAddingDatabaseTableRows}
            onSave={editingState.handleCommitAddRow}
            onDiscard={editingState.handleClearNewRows}
          />

          {/* Selection banner */}
          <DatabaseTableGridSelectionBanner
            tenantID={tenantID}
            databaseSchemaName={databaseSchemaName}
            databaseTableName={databaseTableName}
            filterQuery={filterQuery}
            isAllRowSelectChecked={selectionState.isAllRowSelectChecked}
            databaseTableRowCount={
              databaseTableRowCount
                ? parseInt(databaseTableRowCount)
                : 0
            }
            selectedRowCount={selectionState.selectedRowCount}
            multipleSelectedQuery={selectionState.multipleSelectedQuery}
            onToggleSelectAll={selectionState.handleToggleAllRowSelectCheckbox}
            onReload={handleRefresh}
          />

          {/* Filter panel */}
          <DatabaseTableColumnFilter
            isDatabaseTableColumnFiltersMenuOpen={
              isDatabaseTableColumnFiltersMenuOpen
            }
            handleCloseDatabaseTableColumnFiltersMenu={handleCloseFilterMenu}
            databaseTableColumnFilters={databaseTableColumnFilters}
            setDatabaseTableColumnFilters={setDatabaseTableColumnFilters}
            databaseTableColumns={databaseTableColumns}
            databaseTableName={databaseTableName}
          />
        </div>

        {/* DataTable */}
        <div className="w-full flex flex-col flex-grow min-h-0 overflow-hidden justify-between items-stretch text-sm font-medium text-foreground">
          <DataTable
            data={tableData}
            columns={formattedDatabaseTableColumns}
            isLoading={isLoadingDatabaseTableRows}
            enableCheckboxSelection={true}
            pagination={{
              pageIndex: page - 1,
              pageSize: pageSize,
            }}
            onPaginationChange={({ pageIndex, pageSize: newPageSize }) => {
              setPage(pageIndex + 1);
              setPageSize(newPageSize);
            }}
            rowCount={
              databaseTableRowCount ? parseInt(databaseTableRowCount) : 0
            }
            sorting={sorting}
            onSortingChange={setSorting}
            rowSelection={selectionState.rowSelection}
            onRowSelectionChange={selectionState.setRowSelection}
            className="flex-grow min-h-0 border-0"
          />
        </div>
      </div>
    </ReactQueryLoadingErrorWrapper>
  );
};

DatabaseTableGrid.propTypes = {
  tenantID: PropTypes.number.isRequired,
  databaseSchemaName: PropTypes.string.isRequired,
  databaseTableName: PropTypes.string.isRequired,
  showStats: PropTypes.bool,
  containerClass: PropTypes.string,
  initialFilterQuery: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
  visiblyShowPagination: PropTypes.bool,
  visiblyShowFilters: PropTypes.bool,
};
