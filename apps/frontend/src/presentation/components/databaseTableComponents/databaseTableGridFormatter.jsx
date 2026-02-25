import { BiCalendar, BiUnlink } from "react-icons/bi";
import { CONSTANTS } from "../../../constants";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { DatePicker } from "../ui/datePicker";
import { InputNumber } from "../ui/inputNumber";
import moment from "moment";
import ReactJson from "react-json-view";
import PropTypes from "prop-types";
import { DatabaseTableGridCellForeignKeyPopup } from "./databaseTableGridCellForeignKeyPopup";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { EditCellWrapper } from "../ui/editCellWrapper";
import { DatabaseTableGridJSONEditor } from "./databaseTableGridJSONEditor";


/**
 * Returns width for different field types
 */
const getFieldWidth = (type) => {
  const widths = {
    [CONSTANTS.DATA_TYPES.STRING]: 300,
    [CONSTANTS.DATA_TYPES.BOOLEAN]: 150,
    [CONSTANTS.DATA_TYPES.DATETIME]: 250,
    [CONSTANTS.DATA_TYPES.INT]: 150,
    [CONSTANTS.DATA_TYPES.JSON]: 450,
  };
  return widths[type] || 300;
};

// --- Cell Editors ---

const StringCellEditor = ({ value, onChange, onBlur }) => {
  const [localValue, setLocalValue] = useState(value ?? "");

  useEffect(() => {
    setLocalValue(value ?? "");
  }, [value]);

  const handleBlur = () => {
    onChange(localValue);
    onBlur();
  }

  return (
    <Input
      autoFocus
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={handleBlur}
      variant="borderless"
      className="w-full h-full px-2 rounded-none"
    />
  );
};

const NumberCellEditor = ({ value, onChange, onBlur }) => {
  return (
    <InputNumber
      autoFocus
      value={value}
      onChange={onChange}
      onBlur={onBlur} // InputNumber onBlur might behave differently, check Antd docs if needed
      controls={false}
      className="w-full"
    />
  );
}

const BooleanCellEditor = ({ value, onChange, onBlur }) => {
  return (
    <Select
      autoFocus
      defaultOpen
      value={value === null || value === undefined ? "null" : String(value)}
      onChange={(val) => {
        let finalValue = val;
        if (val === "true") finalValue = true;
        else if (val === "false") finalValue = false;
        else if (val === "null") finalValue = null;
        onChange(finalValue);
        onBlur(); // Close edit mode after selection
      }}
      onBlur={onBlur}
      options={[
        { value: 'true', label: 'true' },
        { value: 'false', label: 'false' },
        { value: 'null', label: 'null' },
      ]}
      variant="borderless"
      className="w-full"
    />
  )
}

const DateCellEditor = ({ value, onChange, onBlur, showTime = false }) => {
  const dateValue = value ? dayjs(value) : null;
  return (
    <DatePicker
      autoFocus
      defaultOpen={true}
      showTime={showTime}
      value={dateValue}
      onChange={(date) => {
        const dateObj = date ? date.toDate() : null;
        onChange(dateObj);
        onBlur();
      }}
      onBlur={onBlur}
      inputReadOnly={true}
      allowClear
      suffixIcon={null}
      variant="borderless"
      className="w-full"
    />
  );
}

const JsonEditCell = ({ value, onChange, onBlur, field }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  const handleSave = (newValue) => {
    onChange(newValue);
    setIsPopupOpen(false);
    onBlur();
  };

  const handleCancel = () => {
    setIsPopupOpen(false);
    onBlur();
  };

  return (
    <>
      <div className="italic text-gray-400 pl-2">Editing JSON...</div>
      <DatabaseTableGridJSONEditor
        title={`Edit "${field}"`}
        open={isPopupOpen}
        value={value}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </>
  );
};


const EditableCell = ({
  value: initialValue,
  row,
  column,
  table,
  convertedType,
  customIntMapping,
  foreignKeyReference,
  tenantID,
  databaseSchemaName,
  type,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // On mount/remount, check parent ref for persisted dirty state
  const persistedDirtyValue = column.columnDef.meta?.dirtyChangesRef?.current?.[row.original.__row__uid]?.[column.id];
  const hasPersistedDirty = persistedDirtyValue !== undefined;

  // Track dirty state locally so highlights work without parent re-renders
  const [isLocalDirty, setIsLocalDirty] = useState(hasPersistedDirty);
  const [value, setValue] = useState(hasPersistedDirty ? persistedDirtyValue : initialValue);

  // Sync when the underlying row data changes (e.g. after save/reload)
  useEffect(() => {
    const dirtyVal = column.columnDef.meta?.dirtyChangesRef?.current?.[row.original.__row__uid]?.[column.id];
    if (dirtyVal !== undefined) {
      setValue(dirtyVal);
      setIsLocalDirty(true);
    } else {
      setValue(initialValue);
      setIsLocalDirty(false);
    }
  }, [initialValue]);

  const onBlur = () => {
    setIsEditing(false);
  };

  const onChange = (newValue) => {
    const accepted = column.columnDef.meta?.updateDataRef?.current?.(row.index, column.id, newValue, row.original);
    if (accepted === false) return; // Edit was rejected, don't update local state
    setValue(newValue);
    setIsLocalDirty(true);
  };

  // If double clicked, enter edit mode
  const handleDoubleClick = () => {
    if (!column.columnDef.meta?.editable) return;
    // Block editing existing rows while new rows are being added
    if (!row.original.__is__new__row && column.columnDef.meta?.newRowsExistRef?.current) {
      return;
    }
    setIsEditing(true);
  }

  // --- Render Read Mode ---
  if (!isEditing) {
    return (
      <div
        className={`w-full h-full min-h-[30px] flex items-center cursor-pointer px-1 ${isLocalDirty ? "bg-[#ffe7a4] !text-black" : ""}`}
        onDoubleClick={handleDoubleClick}
      >
        {getFieldFormatting({
          tenantID,
          databaseSchemaName,
          type,
          isList: column.columnDef.meta?.isList,
          value,
          customIntMapping,
          foreignKeyReference,
        })}
      </div>
    )
  }

  // --- Render Edit Mode ---
  switch (convertedType) {
    case "number":
      return <NumberCellEditor value={value} onChange={onChange} onBlur={onBlur} />;
    case "boolean":
      return <BooleanCellEditor value={value} onChange={onChange} onBlur={onBlur} />;
    case "date":
      return <DateCellEditor value={value} onChange={onChange} onBlur={onBlur} />;
    case "datetime":
      return <DateCellEditor value={value} onChange={onChange} onBlur={onBlur} showTime />;
    case "object":
      return <JsonEditCell value={value} onChange={onChange} onBlur={onBlur} field={column.id} />;
    default:
      return <StringCellEditor value={value} onChange={onChange} onBlur={onBlur} />;
  }
}


const getFieldFormatting = ({
  tenantID,
  databaseSchemaName,
  type,
  isList,
  value: cellValue,
  customIntMapping,
  foreignKeyReference,
}) => {
  const convertedType = CONSTANTS.POSTGRE_SQL_DATA_TYPES[type]?.js_type;
  const commonTextStyle =
    "text-justify break-all overflow-hidden text-ellipsis whitespace-pre-wrap h-full flex items-center";
  const chipStyle = "px-2 py-0.5 rounded text-sm font-medium w-min";
  const foreignKeyIndicatorStyle =
    cellValue === undefined || cellValue === null || cellValue === ""
      ? ""
      : "inline-flex items-center  text-primary ";


  const renderForeignKeyIndicator = (val) => {
    return (
      <span className={foreignKeyIndicatorStyle}>
        {val === undefined || val === null || val === "" ? (
          <div className="p-1 bg-destructive/10 mr-2 rounded cursor-not-allowed">
            <BiUnlink size={14} className="text-red-400" />
          </div>
        ) : (
            <DatabaseTableGridCellForeignKeyPopup
              tenantID={tenantID}
              databaseSchemaName={databaseSchemaName}
              foreignKeyReference={foreignKeyReference}
              cellValue={cellValue}
              type={type}
            >

            </DatabaseTableGridCellForeignKeyPopup>
        )}
        {/* Icon to indicate foreign key */}
        <span>{val}</span>
      </span>
    );
  };

  switch (convertedType) {
    case CONSTANTS.JS_DATA_TYPES.STRING:
      return isList ? (
        <ul className="space-y-1">
          {cellValue?.map((val, index) => (
            <li key={index} className={commonTextStyle}>
              {foreignKeyReference ? renderForeignKeyIndicator(val) : val}
            </li>
          ))}
        </ul>
      ) : (
        <span className={commonTextStyle}>
          {foreignKeyReference
            ? renderForeignKeyIndicator(cellValue)
            : cellValue}
        </span>
      );

    case CONSTANTS.JS_DATA_TYPES.BOOLEAN: {
      if (cellValue === null || cellValue === undefined) {
        return (
          <div className={"w-full flex h-full flex-row justify-start items-center"}>
            <span className={`${chipStyle} bg-surface-100 text-muted-foreground italic`}>null</span>
          </div>
        );
      }
      const boolValue = Boolean(cellValue);
      const boolStyle = `${chipStyle} ${
        boolValue
          ? "bg-green-100 text-green-800 w-full flex  flex-row justify-start items-center p-2"
          : "bg-destructive/10 text-red-800 w-full flex  flex-row justify-start items-center p-2"
      }`;
      return isList ? (
        <div className="space-y-1 w-full flex h-full flex-row justify-start items-center">
          {cellValue?.map((val, index) => (
            <div key={index} className={boolStyle}>
              {foreignKeyReference
                ? renderForeignKeyIndicator(String(Boolean(val)))
                : String(Boolean(val))}
            </div>
          ))}
        </div>
      ) : (
        <div
          className={"w-full flex h-full flex-row justify-start items-center"}
        >
          {foreignKeyReference ? (
            renderForeignKeyIndicator(String(boolValue))
          ) : (
            <span className={boolStyle}>{String(boolValue)}</span>
          )}
        </div>
      );
    }

    case CONSTANTS.JS_DATA_TYPES.DATE:
      return (
        <div className="space-x-2 w-fit flex h-full flex-row justify-start items-center">
          <BiCalendar className="text-primary flex-shrink-0" />
          <span className={commonTextStyle}>
            {cellValue
              ? foreignKeyReference
                ? renderForeignKeyIndicator(
                    moment(cellValue).toDate().toISOString()
                  )
                : moment(cellValue).toDate().toISOString()
              : ""}
          </span>
        </div>
      );

    case CONSTANTS.JS_DATA_TYPES.NUMBER: {
      const renderValue = (val) => (
        <div className="w-fit flex h-full flex-row justify-start items-center">
          {foreignKeyReference
            ? renderForeignKeyIndicator(customIntMapping?.[val] || val)
            : customIntMapping?.[val] || val}
        </div>
      );
      return isList ? (
        <div className="flex flex-wrap gap-1">
          {cellValue?.map((val, index) => (
            <div key={index}>
              {customIntMapping ? (
                <span title={val}>{renderValue(val)}</span>
              ) : (
                  renderValue(val)
              )}
            </div>
          ))}
        </div>
      ) : (
        renderValue(cellValue)
      );
    }

    case CONSTANTS.JS_DATA_TYPES.BIGINT:
      return (
        <span className={commonTextStyle}>
          {foreignKeyReference
            ? renderForeignKeyIndicator(cellValue)
            : cellValue}
        </span>
      );

    case CONSTANTS.JS_DATA_TYPES.OBJECT: {
      let parsedCellValue;
      try {
        parsedCellValue =
          typeof cellValue === "string" ? JSON.parse(cellValue) : cellValue;
      } catch (error) {
        console.warn("Invalid JSON data:", cellValue, error);
        parsedCellValue = null; // Fallback to null if parsing fails
      }

      return (
        <div className="max-h-32 overflow-auto rounded !text-foreground p-2">
          {parsedCellValue !== null ? (
            <ReactJson
              name={false}
              src={parsedCellValue}
              theme="rjv-default"
              displayDataTypes={false}
              collapsed={1}
              style={{ backgroundColor: "transparent" }}
            />
          ) : (
            <span className="text-destructive">Invalid JSON data</span>
          )}
        </div>
      );
    }

    default:
      return (
        <span className={commonTextStyle}>{JSON.stringify(cellValue)}</span>
      );
  }
};


/**
 * Generates column definitions for TanStack Table.
 */
export const getFormattedTableColumns = ({
  tenantID,
  databaseSchemaName,
  databaseTableName,
  databaseTableColumns,
  customIntMappings,
  databaseTableColumnForeignKeyMap,
}) => {
  try {
    return databaseTableColumns.map((column) => {
      const convertedType =
        CONSTANTS.POSTGRE_SQL_DATA_TYPES[column.databaseTableColumnType]
          ?.js_type || "string";

      const foreignKeyReference =
        databaseTableColumnForeignKeyMap?.get(column.databaseTableColumnName)
          ?.length > 0
          ? databaseTableColumnForeignKeyMap?.get(
              column.databaseTableColumnName
            )
          : null;

      const columnDef = {
        accessorKey: column.databaseTableColumnName,
        header: String(column.databaseTableColumnName),
        size: getFieldWidth(column.databaseTableColumnType),
        meta: {
          editable: !column.isID && !column.isList,
          type: convertedType,
          dbType: column.databaseTableColumnType,
          isList: column.isList,
        },
        cell: ({ getValue, row, column, table }) => (
          <EditableCell
            value={getValue()}
            row={row}
            column={column}
            table={table}
            convertedType={convertedType}
            customIntMapping={customIntMappings?.[column.id]}
            foreignKeyReference={foreignKeyReference}
            tenantID={tenantID}
            databaseSchemaName={databaseSchemaName}
            type={column.columnDef.meta.dbType}
          />
        )
      };

      return columnDef;
    });
  } catch (error) {
    console.error("Error encountered in getFormattedTableColumns:", error);
    return []; 
  }
};
