import React from "react";
import { useQuery } from "@tanstack/react-query";
import { FaPlus, FaTimes } from "react-icons/fa";
import { Dropdown } from "../ui/dropdown";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { Space } from "../ui/space";
import { CONSTANTS } from "../../../constants";
import { getDatabaseMetadataAPI } from "../../../data/apis/database";
import PropTypes from "prop-types";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
// Using Ant Design Button directly where possible or our wrapper if needed.
// Since we are moving to Ant Design, let's use Ant Design components directly for consistency in this complex form.
import { Button } from "../ui/button";

const MultipleColumnSelectDropdownForForeignKeyConstraint = ({
  tableEditorForm,
  fkIndex,
}) => {
  MultipleColumnSelectDropdownForForeignKeyConstraint.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
    fkIndex: PropTypes.number.isRequired,
  };

  const toggleColumnInForeignKey = (fkIndex, databaseTableColumnName) => {
    const foreignKeys = [
      ...tableEditorForm.values.databaseTableConstraints.foreignKeys,
    ];
    const columnIndex = foreignKeys[fkIndex].databaseTableColumns.indexOf(
      databaseTableColumnName
    );

    if (columnIndex === -1) {
      foreignKeys[fkIndex].databaseTableColumns = [
        ...foreignKeys[fkIndex].databaseTableColumns,
        databaseTableColumnName,
      ];
    } else {
      foreignKeys[fkIndex].databaseTableColumns = foreignKeys[
        fkIndex
      ].databaseTableColumns.filter((col) => col !== databaseTableColumnName);
    }

    tableEditorForm.setFieldValue(
      "databaseTableConstraints.foreignKeys",
      foreignKeys
    );
  };

  const menuItems = tableEditorForm.values.databaseTableColumns.map((column) => ({
    key: column.databaseTableColumnName,
    label: (
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={tableEditorForm.values.databaseTableConstraints.foreignKeys[
            fkIndex
          ].databaseTableColumns.includes(column.databaseTableColumnName)}
          onChange={() =>
            toggleColumnInForeignKey(fkIndex, column.databaseTableColumnName)
          }
        >
          {column.databaseTableColumnName}
        </Checkbox>
      </div>
    ),
  }));

  return (
    <div className="relative w-full flex flex-col justify-start items-stretch">
      <div className="flex flex-row flex-wrap justify-start items-start gap-2 w-full border p-2 rounded border-primary/30 border-dashed bg-[#f5f5ff]">
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <Button variant="outline" size="xs">
            <FaPlus className="h-3 w-3 mr-1" />
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_COLUMN_LABEL}
          </Button>
        </Dropdown>

        {tableEditorForm.values.databaseTableConstraints.foreignKeys[
          fkIndex
        ].databaseTableColumns?.map((column, index) => (
          <span
            key={index}
            className="text-xs text-slate-700 border bg-white px-2 py-1 border-slate-300 rounded"
          >
            {column}
          </span>
        ))}
      </div>
    </div>
  );
};

const MultipleRefColumnSelectDropdownForForeignKeyConstraint = ({
  tableEditorForm,
  fkIndex,
  referencedTable,
}) => {
  MultipleRefColumnSelectDropdownForForeignKeyConstraint.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
    fkIndex: PropTypes.number.isRequired,
    referencedTable: PropTypes.object.isRequired,
  };

  const toggleRefColumnInForeignKey = (fkIndex, databaseTableColumnName) => {
    const foreignKeys = [
      ...tableEditorForm.values.databaseTableConstraints.foreignKeys,
    ];
    const columnIndex = foreignKeys[fkIndex].referencedColumns.indexOf(
      databaseTableColumnName
    );

    if (columnIndex === -1) {
      foreignKeys[fkIndex].referencedColumns = [
        ...foreignKeys[fkIndex].referencedColumns,
        databaseTableColumnName,
      ];
    } else {
      foreignKeys[fkIndex].referencedColumns = foreignKeys[
        fkIndex
      ].referencedColumns.filter((col) => col !== databaseTableColumnName);
    }

    tableEditorForm.setFieldValue(
      "databaseTableConstraints.foreignKeys",
      foreignKeys
    );
  };

  const menuItems = referencedTable.databaseTableColumns.map((column) => ({
    key: column.databaseTableColumnName,
    label: (
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={tableEditorForm.values.databaseTableConstraints.foreignKeys[
            fkIndex
          ].referencedColumns.includes(column.databaseTableColumnName)}
          onChange={() =>
            toggleRefColumnInForeignKey(fkIndex, column.databaseTableColumnName)
          }
        >
          {column.databaseTableColumnName}
        </Checkbox>
      </div>
    ),
  }));

  return (
    <div className="relative w-full flex flex-col justify-start items-stretch">
      <div className="flex flex-row flex-wrap justify-start items-start gap-2 w-full border p-2 rounded border-primary/30 border-dashed bg-[#f5f5ff]">
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <Button variant="outline" size="xs">
            <FaPlus className="h-3 w-3 mr-1" />
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_REFERENCE_COLUMN_LABEL}
          </Button>
        </Dropdown>

        {tableEditorForm.values.databaseTableConstraints.foreignKeys[
          fkIndex
        ].referencedColumns?.map((column, index) => (
          <span
            key={index}
            className="text-xs text-slate-700 border bg-white px-2 py-1 border-slate-300 rounded"
          >
            {column}
          </span>
        ))}
      </div>
    </div>
  );
};

const PrimaryKeyConstraintSelector = ({ tableEditorForm }) => {
  PrimaryKeyConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };

  const toggleColumnInPrimaryKey = (columnName) => {
    const primaryKey = [
      ...tableEditorForm.values.databaseTableConstraints.primaryKey,
    ];
    const columnIndex = primaryKey.indexOf(columnName);

    if (columnIndex === -1) {
      primaryKey.push(columnName);
    } else {
      primaryKey.splice(columnIndex, 1);
    }

    tableEditorForm.setFieldValue(
      "databaseTableConstraints.primaryKey",
      primaryKey
    );
  };

  const menuItems = tableEditorForm.values.databaseTableColumns.map((column) => ({
    key: column.databaseTableColumnName,
    label: (
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={tableEditorForm.values.databaseTableConstraints.primaryKey.includes(
            column.databaseTableColumnName
          )}
          onChange={() => toggleColumnInPrimaryKey(column.databaseTableColumnName)}
        >
          {column.databaseTableColumnName}
        </Checkbox>
      </div>
    ),
  }));

  return (
    <div className="mb-4">
      <span className="block mb-1 text-xs font-medium text-slate-500">
        {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_TITLE}
      </span>
      <div className="relative w-full flex flex-col justify-start items-stretch">
        <div className="flex flex-row flex-wrap justify-start items-start gap-2 w-full border p-2 rounded border-primary/30 border-dashed bg-[#f5f5ff]">
          <Dropdown menu={{ items: menuItems }} trigger={['click']}>
            <Button variant="outline" size="xs">
              <FaPlus className="h-3 w-3 mr-1" />
              {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_COLUMN_LABEL}
            </Button>
          </Dropdown>

          {tableEditorForm.values.databaseTableConstraints.primaryKey?.map(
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

const UniqueConstraintSelector = ({ tableEditorForm }) => {
  UniqueConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };

  const _handleAddConstraint = () => {
    const newConstraints = [
      ...tableEditorForm.values.databaseTableConstraints.unique,
      { constraintName: `unique_${Date.now()}`, databaseTableColumns: [] },
    ];
    tableEditorForm.setFieldValue(
      "databaseTableConstraints.unique",
      newConstraints
    );
  };

  const _handleDeleteConstraint = (index) => {
    const newConstraints =
      tableEditorForm.values.databaseTableConstraints.unique.filter(
        (_, i) => i !== index
      );
    tableEditorForm.setFieldValue(
      "databaseTableConstraints.unique",
      newConstraints
    );
  };

  const toggleColumnInUniqueConstraint = (constraintIndex, columnName) => {
    const constraints = [
      ...tableEditorForm.values.databaseTableConstraints.unique,
    ];
    const constraint = constraints[constraintIndex];
    const columnIndex = constraint.databaseTableColumns.indexOf(columnName);

    if (columnIndex === -1) {
      constraint.databaseTableColumns.push(columnName);
    } else {
      constraint.databaseTableColumns.splice(columnIndex, 1);
    }

    tableEditorForm.setFieldValue(
      "databaseTableConstraints.unique",
      constraints
    );
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="block mb-1 text-xs font-medium text-slate-500">
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_UNIQUE_TITLE}
        </span>
      </div>

      {tableEditorForm.values.databaseTableConstraints.unique.map(
        (constraint, index) => {
          const menuItems = tableEditorForm.values.databaseTableColumns.map((column) => ({
            key: column.databaseTableColumnName,
            label: (
              <div onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={constraint.databaseTableColumns.includes(
                    column.databaseTableColumnName
                  )}
                  onChange={() => toggleColumnInUniqueConstraint(index, column.databaseTableColumnName)}
                >
                  {column.databaseTableColumnName}
                </Checkbox>
              </div>
            ),
          }));

          return (
            <div
              key={index}
              className={`rounded w-full ml-0 flex flex-row justify-start items-start ${index === 0 ? "mt-1" : "mt-3"
                }`}
            >
              <div className="flex w-full flex-wrap gap-2 p-2 rounded border border-primary/30 border-dashed bg-[#f5f5ff] mr-2">
                <Dropdown menu={{ items: menuItems }} trigger={['click']}>
                  <Button variant="outline" size="xs">
                    <FaPlus className="h-3 w-3 mr-1" />
                    {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_UNIQUE_CONSTRAINT_COLUMN_LABEL}
                  </Button>
                </Dropdown>

                {constraint?.databaseTableColumns?.map((column, colIndex) => (
                  <span
                    key={colIndex}
                    className="text-xs text-slate-700 border bg-white px-2 py-1 border-slate-300 rounded"
                  >
                    {column}
                  </span>
                ))}
              </div>
              <div className="col-span-1 flex items-center flex-row justify-end">
                <Button
                  onClick={() => _handleDeleteConstraint(index)}
                  variant="ghost"
                  size="icon"
                  className="hover:text-red-400 p-1 text-slate-700"
                >
                  <FaTimes className="text-sm" />
                </Button>
              </div>
            </div>
          );
        }
      )}
      <div className=" w-full flex flex-row justify-end items-center mt-2">
        <Button
          onClick={_handleAddConstraint}
          variant="ghost"
          size="xs"
        >
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_UNIQUE_CONSTRAINT_BUTTON}
        </Button>
      </div>
    </div>
  );
};

const ForeignKeyConstraintSelector = ({
  tableEditorForm,
  databaseMetadata,
}) => {
  ForeignKeyConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
    databaseMetadata: PropTypes.object.isRequired,
  };
  const _handleAddForeignKey = () => {
    tableEditorForm.setFieldValue("databaseTableConstraints.foreignKeys", [
      ...tableEditorForm.values.databaseTableConstraints.foreignKeys,
      {
        constraintName: "",
        constraintSchema: "",
        databaseTableColumns: [], // Array of databaseTableColumns involved in foreign key
        referencedTable: "", // Referenced table
        referencedColumns: [], // Referenced databaseTableColumns
        onDelete: "", // ON DELETE action
        onUpdate: "", // ON UPDATE action
      },
    ]);
  };

  const _handleDeleteForeignKey = (index) => {
    const _d = structuredClone(
      tableEditorForm.values.databaseTableConstraints.foreignKeys
    );
    _d.splice(index, 1);
    tableEditorForm.setFieldValue("databaseTableConstraints.foreignKeys", [
      ..._d,
    ]);
  };

  return (
    <div className="mt-6">
      {tableEditorForm.values.databaseTableConstraints.foreignKeys?.length >
        0 && (
        <span className="block mb-1 text-xs font-medium text-slate-500">
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_FOREIGN_KEY_TITLE}
        </span>
      )}
      {tableEditorForm.values.databaseTableConstraints.foreignKeys.map(
        (foreignKey, index) => {
          const selectedSchema = databaseMetadata?.schemas?.find((schema) => {
            return (
              schema.databaseSchemaName ==
              tableEditorForm.values.databaseTableConstraints.foreignKeys[index]
                .constraintSchema
            );
          });
          const selectedRefTable = selectedSchema?.tables?.find((table) => {
            return (
              table.databaseTableName ==
              tableEditorForm.values.databaseTableConstraints.foreignKeys[index]
                .referencedTable
            );
          });
          return (
            <div
              key={`table_form_foreignKey_${index}`}
              className={`border rounded w-full ml-0 ${
                index === 0 ? "mt-1" : "mt-3"
              }`}
            >
              <div className="grid grid-cols-5 gap-2 p-2">
                {/* Column Name */}
                <div className="col-span-4">
                  <Input
                    type="text"
                    id={`databaseTableConstraints.foreignKeys[${index}].constraintName`}
                    name={`databaseTableConstraints.foreignKeys[${index}].constraintName`}
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_NAME_LABEL}
                    value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].constraintName}
                    onChange={tableEditorForm.handleChange}
                    onBlur={tableEditorForm.handleBlur}
                    size="small"
                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.constraintName && (
                    <span className="text-red-500 text-xs">
                      {
                        tableEditorForm.errors.databaseTableConstraints
                          .foreignKeys[index].constraintName
                      }
                    </span>
                  )}
                </div>
                <div className="col-span-1 flex items-center flex-row justify-end">
                  <Button
                    onClick={() => _handleDeleteForeignKey(index)}
                    variant="ghost"
                    size="icon"
                    className="hover:text-red-400 p-1 text-slate-700"
                  >
                    <FaTimes className="text-sm" />
                  </Button>
                </div>

                <div className="col-span-5">
                  <MultipleColumnSelectDropdownForForeignKeyConstraint
                    tableEditorForm={tableEditorForm}
                    fkIndex={index}
                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.constraintSchema && (
                    <span className="text-red-500 text-xs">
                      {
                        tableEditorForm.errors?.databaseTableConstraints
                          ?.foreignKeys?.[index]?.constraintSchema
                      }
                    </span>
                  )}
                </div>
                <div className="col-span-1">
                  <Select
                    style={{ width: '100%' }}
                    size="small"
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_SCHEMA_LABEL}
                    value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].constraintSchema || undefined}
                    onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].constraintSchema`, value)}
                    status={tableEditorForm.errors?.databaseTableConstraints?.foreignKeys?.[index]?.constraintSchema ? "error" : ""}
                    options={databaseMetadata?.schemas?.map((schema) => ({
                      value: schema.databaseSchemaName,
                      label: schema.databaseSchemaName,
                    }))}
                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.constraintSchema && (
                    <span className="text-red-500 text-xs">
                      {
                        tableEditorForm.errors?.databaseTableConstraints
                          ?.foreignKeys?.[index]?.constraintSchema
                      }
                    </span>
                  )}
                </div>
                {
                  <div className="col-span-4">
                    <Select
                      style={{ width: '100%' }}
                      size="small"
                      placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_REFERENCE_TABLE_PLACEHOLDER}
                      value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].referencedTable || undefined}
                      onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].referencedTable`, value)}
                      status={tableEditorForm.errors?.databaseTableConstraints?.foreignKeys?.[index]?.referencedTable ? "error" : ""}
                      options={selectedSchema?.tables?.map((table) => ({
                        value: table.databaseTableName,
                        label: table.databaseTableName,
                      }))}
                    />
                    {tableEditorForm.errors?.databaseTableConstraints
                      ?.foreignKeys?.[index]?.referencedTable && (
                      <span className="text-red-500 text-xs">
                        {
                          tableEditorForm.errors?.databaseTableConstraints
                            ?.foreignKeys?.[index]?.referencedTable
                        }
                      </span>
                    )}
                  </div>
                }
                {selectedRefTable && (
                  <div className="col-span-5">
                    <MultipleRefColumnSelectDropdownForForeignKeyConstraint
                      tableEditorForm={tableEditorForm}
                      fkIndex={index}
                      referencedTable={selectedRefTable}
                    />
                    {tableEditorForm.errors?.databaseTableConstraints
                      ?.foreignKeys?.[index]?.constraintSchema && (
                      <span className="text-red-500 text-xs">
                        {
                          tableEditorForm.errors?.databaseTableConstraints
                            ?.foreignKeys?.[index]?.constraintSchema
                        }
                      </span>
                    )}
                  </div>
                )}
                <div className="col-span-1">
                  <Select
                    style={{ width: '100%' }}
                    size="small"
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_ON_DELETE_LABEL}
                    value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].onDelete || undefined}
                    onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].onDelete`, value)}
                    options={CONSTANTS.TABLE_FOREIGN_KEY_ACTIONS.map((action) => ({
                      value: action,
                      label: action,
                    }))}
                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.onDelete && (
                    <span className="text-red-500 text-xs">
                      {
                        tableEditorForm.errors?.databaseTableConstraints
                          ?.foreignKeys?.[index]?.onDelete
                      }
                    </span>
                  )}
                </div>
                <div className="col-span-1">
                  <Select
                    style={{ width: '100%' }}
                    size="small"
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_ON_UPDATE_LABEL}
                    value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].onUpdate || undefined}
                    onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].onUpdate`, value)}
                    options={CONSTANTS.TABLE_FOREIGN_KEY_ACTIONS.map((action) => ({
                      value: action,
                      label: action,
                    }))}
                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.onUpdate && (
                    <span className="text-red-500 text-xs">
                      {
                        tableEditorForm.errors?.databaseTableConstraints
                          ?.foreignKeys?.[index]?.onUpdate
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        }
      )}
      <div className=" w-full flex flex-row justify-end items-center mt-2">
        <Button
          onClick={_handleAddForeignKey}
          variant="ghost"
          size="xs"
        >
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_FOREIGN_KEY_BUTTON}
        </Button>
      </div>
    </div>
  );
};

const ExcludeConstraintSelector = ({ tableEditorForm }) => {
  ExcludeConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };
  return (
    <div className="mb-4">
      <span className="block mb-1 text-xs font-medium text-slate-500">
        {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_EXCLUDE_TITLE}
      </span>
      <div className="w-full">
        <Input
          type="text"
          id="databaseTableConstraints.exclude"
          name="databaseTableConstraints.exclude"
          placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_EXCLUDE_PLACEHOLDER}
          value={tableEditorForm.values.databaseTableConstraints.exclude}
          onChange={tableEditorForm.handleChange}
          onBlur={tableEditorForm.handleBlur}
          size="small"
        />
        {tableEditorForm.errors?.databaseTableConstraints?.exclude && (
          <span className="text-red-500 text-xs">
            {tableEditorForm.errors.databaseTableConstraints.exclude}
          </span>
        )}
      </div>
    </div>
  );
};

const ColumnSelector = ({ tableEditorForm }) => {
  ColumnSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };
  const _handleAddColumn = () => {
    tableEditorForm.setFieldValue("databaseTableColumns", [
      ...tableEditorForm.values.databaseTableColumns,
      {
        databaseTableColumnName: CONSTANTS.STRINGS.UNTITLED,
        databaseTableColumnType: CONSTANTS.POSTGRE_SQL_DATA_TYPES.serial.name,
        storage: "DEFAULT",
        collation: "",
        defaultValue: "",
        notNull: true,
        unique: false,
        primaryKey: false,
        check: "",
      },
    ]);
  };

  const _handleDeleteColumn = (index) => {
    const _d = structuredClone(tableEditorForm.values.databaseTableColumns);
    _d.splice(index, 1);
    tableEditorForm.setFieldValue("databaseTableColumns", [..._d]);
  };
  return (
    <div>
      {tableEditorForm.values.databaseTableColumns?.length > 0 && (
        <span className="block mb-1 text-xs font-medium text-slate-500">
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_COLUMN_TITLE}
        </span>
      )}
      {tableEditorForm.values.databaseTableColumns.map((column, index) => {
        return (
          <div
            key={`table_form_column_${index}`}
            className={`border rounded w-full ml-0 ${
              index === 0 ? "mt-1" : "mt-3"
            }`}
          >
            <div className="grid grid-cols-5 gap-2 p-2">
              {/* Column Name */}
              <div className="col-span-1">
                <Input
                  required
                  type="text"
                  id={`databaseTableColumns[${index}].databaseTableColumnName`}
                  name={`databaseTableColumns[${index}].databaseTableColumnName`}
                  placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_NAME_LABEL}
                  value={tableEditorForm.values.databaseTableColumns[index].databaseTableColumnName}
                  onChange={tableEditorForm.handleChange}
                  onBlur={tableEditorForm.handleBlur}
                  size="small"
                />
                {tableEditorForm.errors?.databaseTableColumns?.[index]
                  ?.databaseTableColumnName && (
                  <span className="text-red-500 text-xs">
                    {
                      tableEditorForm.errors.databaseTableColumns[index]
                        .databaseTableColumnName
                    }
                  </span>
                )}
              </div>
              {/* Data Type */}
              <div className="col-span-1">
                <Select
                  style={{ width: '100%' }}
                  size="small"
                  value={tableEditorForm.values.databaseTableColumns[index].databaseTableColumnType}
                  onChange={(value) => tableEditorForm.setFieldValue(`databaseTableColumns[${index}].databaseTableColumnType`, value)}
                  options={Object.keys(CONSTANTS.POSTGRE_SQL_DATA_TYPES).map((type) => ({
                    value: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].name,
                    label: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].name,
                  }))}
                />
                {tableEditorForm.errors?.databaseTableColumns?.[index]
                  ?.databaseTableColumnType && (
                  <span className="text-red-500 text-xs">
                    {
                      tableEditorForm.errors.databaseTableColumns[index]
                        .databaseTableColumnType
                    }
                  </span>
                )}
              </div>

              {/* Default Value */}
              <div className="col-span-1">
                <Input
                  type="text"
                  id={`databaseTableColumns[${index}].defaultValue`}
                  name={`databaseTableColumns[${index}].defaultValue`}
                  placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_DEFAULT_PLACEHOLDER}
                  value={tableEditorForm.values.databaseTableColumns[index].defaultValue}
                  onChange={tableEditorForm.handleChange}
                  onBlur={tableEditorForm.handleBlur}
                  size="small"
                />
                {tableEditorForm.errors?.databaseTableColumns?.[index]
                  ?.defaultValue && (
                  <span className="text-red-500 text-xs">
                    {
                      tableEditorForm.errors.databaseTableColumns[index]
                        .defaultValue
                    }
                  </span>
                )}
              </div>
              {/* Check Expression */}
              <div className="col-span-1">
                <Input
                  type="text"
                  id={`databaseTableColumns[${index}].check`}
                  name={`databaseTableColumns[${index}].check`}
                  placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_CHECK_PLACEHOLDER}
                  value={tableEditorForm.values.databaseTableColumns[index].check}
                  onChange={tableEditorForm.handleChange}
                  onBlur={tableEditorForm.handleBlur}
                  size="small"
                />
                {tableEditorForm.errors?.databaseTableColumns?.[index]
                  ?.check && (
                  <span className="text-red-500 text-xs">
                    {tableEditorForm.errors.databaseTableColumns[index].check}
                  </span>
                )}
              </div>
              <div className="col-span-1 flex items-center flex-row justify-end">
                <Button
                  type="button"
                  onClick={() => _handleDeleteColumn(index)}
                  variant="ghost"
                  size="icon"
                  className="hover:text-red-400 p-1 text-slate-700"
                >
                  <FaTimes className="text-sm" />
                </Button>
              </div>
              {/* Unique Checkbox */}
              <div className="col-span-1 flex items-center">
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].unique}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].unique`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-slate-500">
                    {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_UNIQUE_CHECK_LABEL}
                  </span>
                </Checkbox>
              </div>
              {/* Primary Key Checkbox */}
              <div className="col-span-1 flex items-center">
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].primaryKey}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].primaryKey`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-slate-500">
                    {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_PRIMARY_CHECK_LABEL}
                  </span>
                </Checkbox>
              </div>
              {/* Not NULL Checkbox */}
              <div className="col-span-1 flex items-center">
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].notNull}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].notNull`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-slate-500">
                    {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_NOT_NULL_CHECK_LABEL}
                  </span>
                </Checkbox>
              </div>
            </div>
          </div>
        );
      })}
      <div className=" w-full flex flex-row justify-end items-center mt-2">
        <Button
          onClick={_handleAddColumn}
          variant="ghost"
          size="xs"
        >
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_COLUMN_BUTTON}
        </Button>
      </div>
    </div>
  );
};

const CheckConstraintSelector = ({ tableEditorForm }) => {
  CheckConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };
  return (
    <div className="mb-4">
      <span className="block mb-1 text-xs font-medium text-slate-500">
        {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_CHECK_TITLE || "Check Constraint"}
      </span>
      <div className="w-full">
        <Input
          type="text"
          id="databaseTableConstraints.check"
          name="databaseTableConstraints.check"
          placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_CHECK_PLACEHOLDER}
          value={tableEditorForm.values.databaseTableConstraints.check}
          onChange={tableEditorForm.handleChange}
          onBlur={tableEditorForm.handleBlur}
          size="small"
        />
        {tableEditorForm.errors?.databaseTableConstraints?.check && (
          <span className="text-red-500 text-xs">
            {tableEditorForm.errors.databaseTableConstraints.check}
          </span>
        )}
      </div>
    </div>
  );
};

export const DatabaseTableEditor = ({ tenantID, tableEditorForm }) => {
  DatabaseTableEditor.propTypes = {
    tenantID: PropTypes.number.isRequired,
    tableEditorForm: PropTypes.object.isRequired,
  };
  const {
    isLoading: isLoadingDatabaseMetadata,
    isFetching: isFetchingDatabaseMetadata,
    isRefetching: isRefetchingDatabaseMetadata,
    data: databaseMetadata,
    error: databaseMetadataError,
    refetch: refetchDatabaseMetadata,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.DATABASE_METADATA(tenantID)],
    queryFn: () => getDatabaseMetadataAPI({ tenantID: tenantID }),
    refetchOnWindowFocus: false,
  });

  return (
    <>
      <div>
        <label
          htmlFor="databaseTableName"
          className="block mb-1 text-xs font-medium text-slate-500"
        >
          {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_NAME_FIELD_LABEL}
        </label>
        <Input
          type="databaseTableName"
          name="databaseTableName"
          id="databaseTableName"
          placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_NAME_FIELD_PLACEHOLDER}
          value={tableEditorForm.values.databaseTableName}
          onChange={tableEditorForm.handleChange}
          onBlur={tableEditorForm.handleBlur}
          size="small"
        />
      </div>
      <div className="flex flex-row justify-start items-center mt-2">
        <Checkbox
          id="ifNotExists"
          checked={tableEditorForm.values["ifNotExists"]}
          onChange={(e) => {
            tableEditorForm?.setFieldValue("ifNotExists", e.target.checked);
          }}
        >
          <span className="text-xs font-medium text-slate-500 ">
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_IF_NOT_EXIST_FIELD_LABEL}
          </span>
        </Checkbox>
      </div>

      <ColumnSelector tableEditorForm={tableEditorForm} />

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingDatabaseMetadata}
        isFetching={isFetchingDatabaseMetadata}
        isRefetching={isRefetchingDatabaseMetadata}
        error={databaseMetadataError}
        refetch={refetchDatabaseMetadata}
      >
        {databaseMetadata && databaseMetadata.schemas?.length > 0 && (
          <ForeignKeyConstraintSelector
            tableEditorForm={tableEditorForm}
            databaseMetadata={databaseMetadata}
          />
        )}
      </ReactQueryLoadingErrorWrapper>

      {/* Table Constraints Section */}
      <div className="mt-6">
        {/* Unique Constraint */}
        <UniqueConstraintSelector tableEditorForm={tableEditorForm} />

        {/* Primary Key Constraint */}
        <PrimaryKeyConstraintSelector tableEditorForm={tableEditorForm} />
        {/* Check Constraint */}

        {/* Exclude Constraint */}
        <ExcludeConstraintSelector tableEditorForm={tableEditorForm} />

        {/* Check Constraint */}
        <CheckConstraintSelector tableEditorForm={tableEditorForm} />
      </div>
    </>
  );
};
