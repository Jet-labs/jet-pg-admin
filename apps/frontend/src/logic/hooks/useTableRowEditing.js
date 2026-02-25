import { useCallback, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { CONSTANTS } from "../../constants";
import { displayError } from "../../utils/notification";

/**
 * Custom hook that encapsulates all row editing state and handlers,
 * including inline cell edits, new row creation, and commit/discard logic.
 *
 * @param {object} params
 * @param {Array} params.databaseTableColumns - Column metadata array
 * @param {Function} params.invalidateDatabaseTableRows - Invalidates react-query cache
 * @param {Function} params.reloadDatabaseTableRows - Refetches rows
 * @param {Function} params.bulkUpdateDatabaseTableRows - Mutation fn for bulk update
 * @param {Function} params.bulkAdditionDatabaseTableRows - Mutation fn for bulk add
 * @returns {object} All editing state, handlers, refs, and computed values
 */
export const useTableRowEditing = ({
  databaseTableColumns,
  invalidateDatabaseTableRows,
  reloadDatabaseTableRows,
  bulkUpdateDatabaseTableRows,
  bulkAdditionDatabaseTableRows,
}) => {
  // --- State ---
  const [databaseTableRowChanges, setDatabaseTableRowChanges] = useState({});
  const [
    databaseTableRowChangesForUITracking,
    setDatabaseTableRowChangesForUITracking,
  ] = useState({});
  const [databaseTableNewRows, setDatabaseTableNewRows] = useState([]);

  // --- Refs (avoid column recreation on every edit, prevents focus loss) ---
  const dirtyChangesRef = useRef(databaseTableRowChangesForUITracking);
  dirtyChangesRef.current = databaseTableRowChangesForUITracking;

  const updateDataRef = useRef(null);
  const newRowsExistRef = useRef(false);
  newRowsExistRef.current = databaseTableNewRows.length > 0;

  // --- Computed ---
  const databaseTableRowChangeCount = Object.values(
    databaseTableRowChangesForUITracking
  ).reduce((acc, row) => acc + Object.keys(row).length, 0);

  // --- Handlers ---

  /**
   * Handle a single cell edit. Returns false if the edit was rejected
   * (e.g. trying to edit existing rows while new rows are pending).
   */
  const handleDataGridRowUpdate = useCallback(
    (rowIndex, columnId, value, originalRow) => {
      if (!originalRow.__is__new__row && databaseTableNewRows?.length > 0) {
        displayError(CONSTANTS.ERROR_CODES.CANNOT_EDIT_ROW_WHILE_ADDING);
        return false;
      }

      if (originalRow.__is__new__row) {
        // Update new row state
        setDatabaseTableNewRows((prev) => {
          const updatedNewRows = [...prev];
          updatedNewRows[rowIndex] = {
            ...updatedNewRows[rowIndex],
            [columnId]: value,
          };
          return updatedNewRows;
        });
      } else {
        const rowUID = originalRow.__row__uid;

        // Track changes for UI highlighting
        setDatabaseTableRowChangesForUITracking((prev) => ({
          ...prev,
          [rowUID]: {
            ...prev[rowUID],
            [columnId]: value,
          },
        }));

        // Track changes for saving
        setDatabaseTableRowChanges((prev) => ({
          ...prev,
          [rowUID]: {
            ...prev[rowUID],
            [columnId]: value,
          },
        }));
      }
      return true;
    },
    [databaseTableNewRows]
  );

  // Keep the ref in sync so columns can access it without re-renders
  updateDataRef.current = handleDataGridRowUpdate;

  /**
   * Add a blank new row to the top of the table.
   */
  const handleAddBlankRow = useCallback(() => {
    if (databaseTableColumns) {
      const newRow = {
        __is__new__row: true,
        __new__row__uuid: `__${uuidv4()}`,
      };
      databaseTableColumns.forEach((col) => {
        newRow[col.databaseTableColumnName] = undefined;
      });
      setDatabaseTableNewRows((prev) => [newRow, ...prev]);
    }
  }, [databaseTableColumns]);

  /**
   * Discard all new rows.
   */
  const handleClearNewRows = useCallback(() => {
    setDatabaseTableNewRows([]);
  }, []);

  /**
   * Discard all unsaved cell edits and reload data.
   */
  const handleClearRowChanges = useCallback(() => {
    setDatabaseTableRowChanges({});
    setDatabaseTableRowChangesForUITracking({});
    invalidateDatabaseTableRows?.();
    reloadDatabaseTableRows?.();
  }, [invalidateDatabaseTableRows, reloadDatabaseTableRows]);

  /**
   * Commit (save) all unsaved cell edits via bulk update.
   */
  const handleCommitRowChanges = useCallback(() => {
    bulkUpdateDatabaseTableRows?.({
      databaseTableRowData: Object.keys(databaseTableRowChanges).map((key) => {
        // eslint-disable-next-line no-unused-vars
        const { __row__uid, ...data } = databaseTableRowChanges[key];
        return { query: key, data };
      }),
    });
  }, [databaseTableRowChanges, bulkUpdateDatabaseTableRows]);

  /**
   * Commit (save) all new rows via bulk add.
   */
  const handleCommitAddRow = useCallback(() => {
    bulkAdditionDatabaseTableRows?.({
      databaseTableRowData: databaseTableNewRows.map((row) => {
        // eslint-disable-next-line no-unused-vars
        const { __is__new__row, __new__row__uuid, ...data } = row;
        return data;
      }),
    });
  }, [databaseTableNewRows, bulkAdditionDatabaseTableRows]);

  return {
    // State
    databaseTableNewRows,
    databaseTableRowChangeCount,

    // Refs (for column definitions — avoids re-renders)
    dirtyChangesRef,
    updateDataRef,
    newRowsExistRef,

    // Handlers
    handleDataGridRowUpdate,
    handleAddBlankRow,
    handleClearNewRows,
    handleClearRowChanges,
    handleCommitRowChanges,
    handleCommitAddRow,
  };
};
