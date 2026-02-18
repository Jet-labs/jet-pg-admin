import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  useAuthActions,
  useAuthState,
} from "../../../logic/contexts/authContext";
import { CONSTANTS } from "../../../constants";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { Dropdown } from "../ui/dropdown";
import { Spinner } from "../ui/spinner";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { MdOutlineVpnKeyOff } from "react-icons/md";
import { FaPlus } from "react-icons/fa";

const PrimaryKeyConstraintSelector = ({ databaseTableColumns,selectedDatabaseTablePrimaryKeys, setSelectedDatabaseTablePrimaryKeys }) => {
  PrimaryKeyConstraintSelector.propTypes = {
    databaseTableColumns: PropTypes.array.isRequired,
    selectedDatabaseTablePrimaryKeys: PropTypes.array.isRequired,
    setSelectedDatabaseTablePrimaryKeys: PropTypes.func.isRequired,
  };
  const toggleColumnInPrimaryKey = (columnName) => {
    const primaryKey = [
      ...selectedDatabaseTablePrimaryKeys,
    ];
    const columnIndex = primaryKey.indexOf(columnName);

    if (columnIndex === -1) {
      primaryKey.push(columnName);
    } else {
      primaryKey.splice(columnIndex, 1);
    }
    setSelectedDatabaseTablePrimaryKeys(primaryKey);
  };

  return (
    <div className="mb-4">
      <span className="block mb-1 text-xs font-medium text-slate-500">
        {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_TITLE}
      </span>
      <div className="relative w-full flex flex-col justify-start items-stretch">
        <div className="flex flex-row flex-wrap justify-start items-start gap-2 w-full border p-2 rounded border-primary/50 border-dashed bg-[#f5f5ff]">
          <Dropdown
            trigger={["click"]}
            menu={{
              items: databaseTableColumns?.map((column, index) => ({
                key: column.databaseTableColumnName,
                label: (
                  <label className="flex items-center space-x-3 cursor-pointer w-full">
                    <Checkbox
                      checked={selectedDatabaseTablePrimaryKeys?.includes(
                        column.databaseTableColumnName
                      )}
                      onChange={() =>
                        toggleColumnInPrimaryKey(column.databaseTableColumnName)
                      }
                    />
                    <span className="ml-1 block text-sm text-gray-900">
                      {column.databaseTableColumnName}
                    </span>
                  </label>
                ),
              })),
            }}
          >
            <Button
              type="button"
              variant="outline"
              size="sm"
              startIcon={<FaPlus className="h-3 w-3" />}
            >
              {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_COLUMN_LABEL}
            </Button>
          </Dropdown>

          {selectedDatabaseTablePrimaryKeys?.map(
            (column, index) => (
              <span
                key={index}
                className="text-xs text-slate-700 border bg-white px-2 py-1 border-slate-300 rounded"
              >
                {column}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export const DatabaseTablePrimaryColumnSelection = ({
  tenantID,
  databaseSchemaName,
  databaseTableName,
  databaseTableColumns,
  children,
}) => {
    const [selectedDatabaseTablePrimaryKeys, setSelectedDatabaseTablePrimaryKeys] = useState([])
  const userConfigKey = `${databaseSchemaName}_${databaseTableName}_${CONSTANTS.USER_CONFIG_KEYS.DATABASE_TABLE_CUSTOM_PRIMARY_KEY}`;
  DatabaseTablePrimaryColumnSelection.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    databaseTableName: PropTypes.string.isRequired,
    children: PropTypes.node.isRequired,
    databaseTableColumns: PropTypes.array.isRequired,
  };
  const {
    userConfig,
    isFetchingUserConfig,
    isUpdatingUserConfig,
    getUserConfigError,
  } = useAuthState();

  const { updateUserConfigKey } = useAuthActions();

  const databaseTablePrimaryKey =
    userConfig && userConfig[userConfigKey]
      ? String(userConfig[userConfigKey])
      : null;

  const _handleSetCustomPrimaryKey = (databaseTablePrimaryKey) => {
    updateUserConfigKey({
      tenantID,
      key: userConfigKey,
      value: databaseTablePrimaryKey,
    });
  };
  console.log({ databaseTablePrimaryKey ,databaseTableColumns,getUserConfigError});
  return databaseTablePrimaryKey && databaseTableName ? (
    <div className="w-full flex flex-col justify-start items-center h-full">
      <div className="flex flex-row justify-between items-center w-full px-3 py-2 border-b border-gray-200 ">
        <div className="w-full  flex flex-col justify-center items-start">
          <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-700">
            {databaseTableName}
          </h1>
          <span className="text-xs text-primary mt-2">{`Custom primary key: ${databaseTablePrimaryKey}`}</span>
        </div>
        <div className="flex flex-row justify-center items-center gap-2">
          {isUpdatingUserConfig ? (
            <Spin size="small" />
          ) : (
            <div>
              <PrimaryKeyConstraintSelector
                databaseTableColumns={databaseTableColumns}
                selectedDatabaseTablePrimaryKeys={
                  selectedDatabaseTablePrimaryKeys
                }
                setSelectedDatabaseTablePrimaryKeys={
                  setSelectedDatabaseTablePrimaryKeys
                }
              />
                <Button
                  variant="default"
                  size="sm"
                onClick={() =>
                  _handleSetCustomPrimaryKey(selectedDatabaseTablePrimaryKeys)
                }
              >
                Confirm
                </Button>
            </div>
          )}
        </div>
      </div>
      {children}
    </div>
  ) : (
    <ReactQueryLoadingErrorWrapper
      isLoading={isFetchingUserConfig}
      error={getUserConfigError}
    >
      <div className="h-full w-full flex justify-center items-center p-6">
        <div className="bg-white p-8 max-w-md text-center">
          <div className="flex justify-center mb-4">
              <div className="bg-primary/10 p-4 rounded-full">
                <MdOutlineVpnKeyOff className="text-primary text-4xl" />
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-700 mb-2">
            {CONSTANTS.STRINGS.DATABASE_TABLE_NO_PRIMARY_KEY_TITLE}
          </h2>
          <p className="text-slate-600 mb-6">
            {CONSTANTS.STRINGS.DATABASE_TABLE_NO_PRIMARY_KEY_DESCRIPTION}
          </p>
          <div className="flex flex-row justify-center items-center gap-2">
            {isUpdatingUserConfig ? (
                <Spin size="small" />
            ) : (
              <div>
                <PrimaryKeyConstraintSelector
                  databaseTableColumns={databaseTableColumns}
                  selectedDatabaseTablePrimaryKeys={
                    selectedDatabaseTablePrimaryKeys
                  }
                  setSelectedDatabaseTablePrimaryKeys={
                    setSelectedDatabaseTablePrimaryKeys
                  }
                />
                    <Button
                      variant="default"
                      size="sm"
                  onClick={() =>
                    _handleSetCustomPrimaryKey(selectedDatabaseTablePrimaryKeys)
                  }
                >
                  Confirm
                    </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </ReactQueryLoadingErrorWrapper>
  );
};
