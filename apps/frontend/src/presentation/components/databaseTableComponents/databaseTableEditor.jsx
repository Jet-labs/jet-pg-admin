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
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { CloseOutlined } from "@ant-design/icons";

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
      <div className="flex flex-row flex-wrap justify-start items-center gap-2 w-full border p-2 rounded border-border bg-muted/10 min-h-[40px]">
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <Button variant="outline" size="xs">
            <FaPlus className="h-3 w-3 mr-1" />
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_COLUMN_LABEL}
          </Button>
        </Dropdown>

        {tableEditorForm.values.databaseTableConstraints.foreignKeys[
          fkIndex
        ].databaseTableColumns?.map((column, index) => (
          <Badge key={index} variant="secondary" className={"py-1"}>
            {column}
          </Badge>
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
      <div className="flex flex-row flex-wrap justify-start items-center gap-2 w-full border p-2 rounded border-border bg-muted/10 min-h-[40px]">
        <Dropdown menu={{ items: menuItems }} trigger={['click']}>
          <Button variant="outline" size="xs">
            <FaPlus className="h-3 w-3 mr-1" />
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_REFERENCE_COLUMN_LABEL}
          </Button>
        </Dropdown>

        {tableEditorForm.values.databaseTableConstraints.foreignKeys[
          fkIndex
        ].referencedColumns?.map((column, index) => (
          <Badge key={index} variant="secondary" className={"py-1"}>
            {column}
          </Badge>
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
    <div className="flex flex-col gap-1.5">
      <span className="block text-xs font-medium text-muted-foreground">
        {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_TITLE}
      </span>
      <div className="relative w-full flex flex-col justify-start items-stretch">
        <div className="flex flex-row flex-wrap justify-start items-center gap-2 w-full border p-2 rounded border-border bg-muted/10 min-h-[40px]">
          <Dropdown menu={{ items: menuItems }} trigger={['click']}>
            <Button variant="outline" size="xs">
              <FaPlus className="h-3 w-3 mr-1" />
              {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_PRIMARY_KEY_COLUMN_LABEL}
            </Button>
          </Dropdown>

          {tableEditorForm.values.databaseTableConstraints.primaryKey?.map(
            (column, index) => (
              <Badge key={index} variant="secondary" className={"py-1 !border"}>
                {column}
              </Badge>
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
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span className="block text-xs font-medium text-muted-foreground">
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
              className={`rounded w-full ml-0 flex flex-row items-center mt-1 border border-border bg-muted/10 p-2 pr-1 gap-2`}
            >
              <div className="flex w-full flex-wrap gap-2 items-center flex-1">
                <Dropdown menu={{ items: menuItems }} trigger={['click']}>
                  <Button variant="outline" size="xs">
                    <FaPlus className="h-3 w-3 mr-1" />
                    {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_UNIQUE_CONSTRAINT_COLUMN_LABEL}
                  </Button>
                </Dropdown>

                {constraint?.databaseTableColumns?.map((column, colIndex) => (
                  <Badge key={colIndex} variant="secondary" className={"py-1"}>
                    {column}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center flex-row justify-end">
                <Button
                  onClick={() => _handleDeleteConstraint(index)}
                  icon={<CloseOutlined />}
                  color="danger" variant="filled"

                >

                </Button>
              </div>
            </div>
          );
        }
      )}
      <div className="w-full flex flex-row justify-start items-center mt-1">
        <Button
          onClick={_handleAddConstraint}
          variant="secondary"
          size="xs"
        >
          <FaPlus className="h-3 w-3 mr-1" />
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
    <div className="flex flex-col gap-1.5">
      {tableEditorForm.values.databaseTableConstraints.foreignKeys?.length >
        0 && (
        <span className="block text-xs font-medium text-muted-foreground">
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
              className={`border border-border bg-background rounded w-full ml-0 relative mt-1`}
            >
              <div className="absolute top-2 right-2">
                <Button
                  onClick={() => _handleDeleteForeignKey(index)}
                  icon={<CloseOutlined />}
                  color="danger" variant="filled"
                >
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 p-3 pr-10">
                {/* Column Name */}
                <div className="md:col-span-3">
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Constraint Name</span>
                  <Input
                    type="text"
                    id={`databaseTableConstraints.foreignKeys[${index}].constraintName`}
                    name={`databaseTableConstraints.foreignKeys[${index}].constraintName`}
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_NAME_LABEL}
                    value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].constraintName}
                    onChange={tableEditorForm.handleChange}
                    onBlur={tableEditorForm.handleBlur}

                  />
                  {tableEditorForm.errors?.databaseTableConstraints
                    ?.foreignKeys?.[index]?.constraintName && (
                    <span className="text-destructive text-xs">
                      {
                        tableEditorForm.errors.databaseTableConstraints
                          .foreignKeys[index].constraintName
                      }
                    </span>
                  )}
                </div>
                <div className="md:col-span-3">
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Reference Table</span>
                  <div className="flex gap-2">
                    <Select
                      style={{ width: '40%' }}

                      placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_SCHEMA_LABEL}
                      value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].constraintSchema || undefined}
                      onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].constraintSchema`, value)}
                      status={tableEditorForm.errors?.databaseTableConstraints?.foreignKeys?.[index]?.constraintSchema ? "error" : ""}
                      options={databaseMetadata?.schemas?.map((schema) => ({
                        value: schema.databaseSchemaName,
                        label: schema.databaseSchemaName,
                      }))}
                    />
                    <Select
                      style={{ width: '60%' }}

                      placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_REFERENCE_TABLE_PLACEHOLDER}
                      value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].referencedTable || undefined}
                      onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].referencedTable`, value)}
                      status={tableEditorForm.errors?.databaseTableConstraints?.foreignKeys?.[index]?.referencedTable ? "error" : ""}
                      options={selectedSchema?.tables?.map((table) => ({
                        value: table.databaseTableName,
                        label: table.databaseTableName,
                      }))}
                    />
                  </div>
                </div>

                <div className="md:col-span-3">
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Source Columns</span>
                  <MultipleColumnSelectDropdownForForeignKeyConstraint
                    tableEditorForm={tableEditorForm}
                    fkIndex={index}
                  />
                </div>



                {selectedRefTable && (
                  <div className="md:col-span-3">
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Reference Columns</span>
                    <MultipleRefColumnSelectDropdownForForeignKeyConstraint
                      tableEditorForm={tableEditorForm}
                      fkIndex={index}
                      referencedTable={selectedRefTable}
                    />
                  </div>
                )}

                <div className="md:col-span-6 grid grid-cols-2 gap-3 mt-1 pt-3 border-t border-border/50">
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">On Delete</span>
                    <Select
                      style={{ width: '100%' }}

                      placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_ON_DELETE_LABEL}
                      value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].onDelete || undefined}
                      onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].onDelete`, value)}
                      options={CONSTANTS.TABLE_FOREIGN_KEY_ACTIONS.map((action) => ({
                        value: action,
                        label: action,
                      }))}
                    />
                  </div>
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">On Update</span>
                    <Select
                      style={{ width: '100%' }}

                      placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_FOREIGN_KEY_ON_UPDATE_LABEL}
                      value={tableEditorForm.values.databaseTableConstraints.foreignKeys[index].onUpdate || undefined}
                      onChange={(value) => tableEditorForm.setFieldValue(`databaseTableConstraints.foreignKeys[${index}].onUpdate`, value)}
                      options={CONSTANTS.TABLE_FOREIGN_KEY_ACTIONS.map((action) => ({
                        value: action,
                        label: action,
                      }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        }
      )}
      <div className="w-full flex flex-row justify-start items-center mt-2">
        <Button
          onClick={_handleAddForeignKey}
          variant="secondary"
          size="xs"
        >
          <FaPlus className="h-3 w-3 mr-1" />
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
    <div className="flex flex-col gap-1.5">
      <span className="block text-xs font-medium text-muted-foreground">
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

        />
        {tableEditorForm.errors?.databaseTableConstraints?.exclude && (
          <span className="text-destructive text-xs mt-1 block">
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
    <Card className="mb-4">
      <CardHeader className="pb-3 border-b border-border/50">
        <div className="flex flex-row justify-between items-center h-4">
          <CardTitle className="text-sm">
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_COLUMN_TITLE || "Columns"}
          </CardTitle>
          <Button
            onClick={_handleAddColumn}
            variant="secondary"
            size="xs"
          >
            <FaPlus className="h-3 w-3 mr-1" />
            {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_ADD_COLUMN_BUTTON}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-4 flex flex-col gap-3">
        {tableEditorForm.values.databaseTableColumns.map((column, index) => {
          return (
            <div
              key={`table_form_column_${index}`}
              className="flex flex-col gap-3 p-3 border border-border rounded bg-muted/10 relative"
            >
              <div className="absolute top-2 right-2 z-10">
                <Button
                  onClick={() => _handleDeleteColumn(index)}
                  icon={<CloseOutlined />}
                  color="danger" variant="filled"
                >

                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pr-8">
                {/* Column Name */}
                <div>
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Name</span>
                  <Input
                    required
                    type="text"
                    id={`databaseTableColumns[${index}].databaseTableColumnName`}
                    name={`databaseTableColumns[${index}].databaseTableColumnName`}
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_NAME_LABEL}
                    value={tableEditorForm.values.databaseTableColumns[index].databaseTableColumnName}
                    onChange={tableEditorForm.handleChange}
                    onBlur={tableEditorForm.handleBlur}

                  />
                  {tableEditorForm.errors?.databaseTableColumns?.[index]
                    ?.databaseTableColumnName && (
                      <span className="text-destructive text-xs">
                        {
                          tableEditorForm.errors.databaseTableColumns[index]
                            .databaseTableColumnName
                        }
                      </span>
                    )}
                </div>
                {/* Data Type */}
                <div>
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Type</span>
                  <Select
                    style={{ width: '100%' }}

                    value={tableEditorForm.values.databaseTableColumns[index].databaseTableColumnType}
                    onChange={(value) => tableEditorForm.setFieldValue(`databaseTableColumns[${index}].databaseTableColumnType`, value)}
                    options={Object.keys(CONSTANTS.POSTGRE_SQL_DATA_TYPES).map((type) => ({
                      value: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].name,
                      label: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].name,
                    }))}
                  />
                  {tableEditorForm.errors?.databaseTableColumns?.[index]
                    ?.databaseTableColumnType && (
                      <span className="text-destructive text-xs">
                        {
                          tableEditorForm.errors.databaseTableColumns[index]
                            .databaseTableColumnType
                        }
                      </span>
                    )}
                </div>

                {/* Default Value */}
                <div>
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Default</span>
                  <Input
                    type="text"
                    id={`databaseTableColumns[${index}].defaultValue`}
                    name={`databaseTableColumns[${index}].defaultValue`}
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_DEFAULT_PLACEHOLDER}
                    value={tableEditorForm.values.databaseTableColumns[index].defaultValue}
                    onChange={tableEditorForm.handleChange}
                    onBlur={tableEditorForm.handleBlur}

                  />
                  {tableEditorForm.errors?.databaseTableColumns?.[index]
                    ?.defaultValue && (
                      <span className="text-destructive text-xs">
                        {
                          tableEditorForm.errors.databaseTableColumns[index]
                            .defaultValue
                        }
                      </span>
                    )}
                </div>
                {/* Check Expression */}
                <div>
                  <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Check</span>
                  <Input
                    type="text"
                    id={`databaseTableColumns[${index}].check`}
                    name={`databaseTableColumns[${index}].check`}
                    placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_COLUMN_CHECK_PLACEHOLDER}
                    value={tableEditorForm.values.databaseTableColumns[index].check}
                    onChange={tableEditorForm.handleChange}
                    onBlur={tableEditorForm.handleBlur}

                  />
                  {tableEditorForm.errors?.databaseTableColumns?.[index]
                    ?.check && (
                      <span className="text-destructive text-xs">
                        {tableEditorForm.errors.databaseTableColumns[index].check}
                      </span>
                    )}
                </div>
              </div>

              <div className="flex flex-row flex-wrap items-center gap-4 mt-1 border-t border-border/50 pt-2">
                {/* Primary Key Checkbox */}
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].primaryKey}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].primaryKey`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-muted-foreground">Primary Key</span>
                </Checkbox>

                {/* Not NULL Checkbox */}
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].notNull}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].notNull`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-muted-foreground">Not NULL</span>
                </Checkbox>

                {/* Unique Checkbox */}
                <Checkbox
                  checked={tableEditorForm.values.databaseTableColumns[index].unique}
                  onChange={(e) =>
                    tableEditorForm.setFieldValue(
                      `databaseTableColumns[${index}].unique`,
                      e.target.checked
                    )
                  }
                >
                  <span className="text-xs text-muted-foreground">Unique</span>
                </Checkbox>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

const CheckConstraintSelector = ({ tableEditorForm }) => {
  CheckConstraintSelector.propTypes = {
    tableEditorForm: PropTypes.object.isRequired,
  };
  return (
    <div className="flex flex-col gap-1.5">
      <span className="block text-xs font-medium text-muted-foreground">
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

        />
        {tableEditorForm.errors?.databaseTableConstraints?.check && (
          <span className="text-destructive text-xs mt-1 block">
            {tableEditorForm.errors.databaseTableConstraints.check}
          </span>
        )}
      </div>
    </div>
  );
};

export const DatabaseTableEditor = ({ tenantID, tableEditorForm }) => {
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
    <div className="flex flex-col gap-4">
      <Card>
        <CardContent className="pt-4 flex flex-col gap-3">
          <div>
            <span className="block mb-1 text-xs font-medium text-muted-foreground">
              {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_NAME_FIELD_LABEL}
            </span>
            <Input
              type="databaseTableName"
              name="databaseTableName"
              id="databaseTableName"
              placeholder={CONSTANTS.STRINGS.TABLE_EDITOR_FORM_NAME_FIELD_PLACEHOLDER}
              value={tableEditorForm.values.databaseTableName}
              onChange={tableEditorForm.handleChange}
              onBlur={tableEditorForm.handleBlur}
            />
          </div>
          <div className="flex flex-row justify-start items-center">
            <Checkbox
              id="ifNotExists"
              checked={tableEditorForm.values["ifNotExists"]}
              onChange={(e) => {
                tableEditorForm?.setFieldValue("ifNotExists", e.target.checked);
              }}
            >
              <span className="text-xs font-medium text-muted-foreground ">
                {CONSTANTS.STRINGS.TABLE_EDITOR_FORM_IF_NOT_EXIST_FIELD_LABEL}
              </span>
            </Checkbox>
          </div>
        </CardContent>
      </Card>

      <ColumnSelector tableEditorForm={tableEditorForm} />

      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Constraints</CardTitle>
        </CardHeader>
        <CardContent className="pt-4 flex flex-col gap-5">
          {/* Primary Key Constraint */}
          <PrimaryKeyConstraintSelector tableEditorForm={tableEditorForm} />

          {/* Unique Constraint */}
          <UniqueConstraintSelector tableEditorForm={tableEditorForm} />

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

          {/* Exclude Constraint */}
          <ExcludeConstraintSelector tableEditorForm={tableEditorForm} />

          {/* Check Constraint */}
          <CheckConstraintSelector tableEditorForm={tableEditorForm} />
        </CardContent>
      </Card>
    </div>
  );
};
