import { Modal } from "../ui/modal";
import { Spinner } from "../ui/spinner";
import { useMutation } from "@tanstack/react-query";
import React, { useCallback, useState } from "react";
import { CONSTANTS } from "../../../constants";
import { databaseTableBulkRowExportAPI } from "../../../data/apis/databaseTable";
import { displayError, displaySuccess } from "../../../utils/notification";
import PropTypes from "prop-types";
import { Button } from "../ui/button";
import { Radio, RadioGroup } from "../ui/radio-group";

export const DatabaseTableRowsExportForm = ({
  tenantID,
  databaseSchemaName,
  databaseTableName,
  filterQuery,
  isAllRowSelectChecked,
  databaseTableRowCount,
  rowSelectionModel,
  multipleSelectedQuery,
}) => {
  DatabaseTableRowsExportForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    databaseTableName: PropTypes.string.isRequired,
    filterQuery: PropTypes.string,
    isAllRowSelectChecked: PropTypes.bool.isRequired,
    databaseTableRowCount: PropTypes.number.isRequired,
    rowSelectionModel: PropTypes.array.isRequired,
    multipleSelectedQuery: PropTypes.string,
  };
  const [isExportRowsConfirmationOpen, setIsExportRowsConfirmationOpen] =
    useState(false);
  const [exportFormat, setExportFormat] = useState("json");

  const {
    mutate: bulkExportDatabaseTableRows,
    isPending: isBulkExportingDatabaseTableRows,
  } = useMutation({
    mutationFn: ({ exportFormat }) =>
      databaseTableBulkRowExportAPI({
        tenantID,
        databaseSchemaName,
        databaseTableName,
        query: isAllRowSelectChecked ? filterQuery : multipleSelectedQuery,
        exportFormat,
      }),
    retry: false,
    onSuccess: () => {
      displaySuccess(
        CONSTANTS.STRINGS.DATABASE_TABLE_VIEW_CHANGES_EXPORTED_SUCCESS
      );
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const _handleOpenExportRowsConfirmation = () =>
    setIsExportRowsConfirmationOpen(true);
  const _handleCloseExportRowsConfirmation = () =>
    setIsExportRowsConfirmationOpen(false);
  const _handleFormatChange = (event) => setExportFormat(event.target.value);
  const _handleExportRows = useCallback(
    () => bulkExportDatabaseTableRows({ exportFormat }),
    [exportFormat]
  );

  return (
    <>
      <Button
        size="xs"
        variant="outline"
        onClick={_handleOpenExportRowsConfirmation}
        disabled={isBulkExportingDatabaseTableRows}
        className={`flex items-center rounded px-2 py-0.5 text-xs mr-2 ${
          isBulkExportingDatabaseTableRows
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
          : "bg-white text-primary border border-primary hover:bg-primary/10"
        }`}
      >
        {isBulkExportingDatabaseTableRows ? (
          <>
            Exporting selected rows...
            <Spin size="small" className="ml-2" />
          </>
        ) : (
          `Export ${
            isAllRowSelectChecked
              ? databaseTableRowCount
              : rowSelectionModel?.length
          } ${rowSelectionModel?.length === 1 ? "row" : "rows"}`
        )}
      </Button>

      <Modal
        open={isExportRowsConfirmationOpen}
        onCancel={_handleCloseExportRowsConfirmation}
        title={CONSTANTS.STRINGS.ROW_EXPORT_CONFIRMATION_TITLE}
        width={400}
        destroyOnClose
        footer={[
          <Button
            key="cancel"
            onClick={_handleCloseExportRowsConfirmation}
            variant="secondary"
            size="sm"
          >
            {CONSTANTS.STRINGS.ROW_EXPORT_CONFIRMATION_CANCEL_BUTTON}
          </Button>,
          <Button
            key="export"
            onClick={_handleExportRows}
            size="sm"
          >
            {CONSTANTS.STRINGS.ROW_EXPORT_CONFIRMATION_BUTTON}
          </Button>,
        ]}
      >
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            {CONSTANTS.STRINGS.ROW_EXPORT_CONFIRMATION_BODY}
          </label>

          <div className="space-y-2">
            <RadioGroup onChange={_handleFormatChange} value={exportFormat}>
              <div className="flex flex-col space-y-2">
                {["json", "csv", "xlsx"].map((format) => (
                  <Radio key={format} value={format}>
                    {format.toUpperCase()}
                  </Radio>
                ))}
              </div>
            </RadioGroup>
          </div>
        </div>
      </Modal>
    </>
  );
};
