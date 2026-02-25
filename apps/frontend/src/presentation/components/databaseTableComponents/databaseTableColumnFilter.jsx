import React, { useMemo, useState, useCallback, useEffect } from "react";
import {
  MdClose,
  MdAdd,
  MdFilterList,
  MdPlaylistAdd,
} from "react-icons/md";
import { CONSTANTS } from "../../../constants";
import PropTypes from "prop-types";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { InputNumber } from "../ui/inputNumber";
import { DatePicker } from "../ui/datePicker";
import { Space } from "../ui/space";
import { Modal } from "../ui/modal";
import { PostgreSQLUtils } from "../../../utils/postgre";
import dayjs from "dayjs";

// ---------------------------------------------------------------------------
// Operator definitions by normalized field type
// ---------------------------------------------------------------------------
const OPERATORS_BY_TYPE = {
  string: [
    { value: "=", label: "Equals", requiresValue: true },
    { value: "!=", label: "Not Equals", requiresValue: true },
    { value: "LIKE", label: "Contains", requiresValue: true },
    { value: "NOT LIKE", label: "Not Contains", requiresValue: true },
    {
      value: "ILIKE",
      label: "Contains (case-insensitive)",
      requiresValue: true,
    },
    { value: "STARTS_WITH", label: "Starts With", requiresValue: true },
    { value: "ENDS_WITH", label: "Ends With", requiresValue: true },
    { value: "IN", label: "In", requiresValue: true, multiValue: true },
    { value: "NOT IN", label: "Not In", requiresValue: true, multiValue: true },
    { value: "IS NULL", label: "Is Empty", requiresValue: false },
    { value: "IS NOT NULL", label: "Is Not Empty", requiresValue: false },
  ],
  number: [
    { value: "=", label: "Equals", requiresValue: true },
    { value: "!=", label: "Not Equals", requiresValue: true },
    { value: ">", label: "Greater Than", requiresValue: true },
    { value: ">=", label: "Greater or Equal", requiresValue: true },
    { value: "<", label: "Less Than", requiresValue: true },
    { value: "<=", label: "Less or Equal", requiresValue: true },
    {
      value: "BETWEEN",
      label: "Between",
      requiresValue: true,
      rangeValue: true,
    },
    { value: "IN", label: "In", requiresValue: true, multiValue: true },
    { value: "NOT IN", label: "Not In", requiresValue: true, multiValue: true },
    { value: "IS NULL", label: "Is Empty", requiresValue: false },
    { value: "IS NOT NULL", label: "Is Not Empty", requiresValue: false },
  ],
  boolean: [
    { value: "=", label: "Equals", requiresValue: true },
    { value: "IS NULL", label: "Is Empty", requiresValue: false },
    { value: "IS NOT NULL", label: "Is Not Empty", requiresValue: false },
  ],
  datetime: [
    { value: "=", label: "Equals", requiresValue: true },
    { value: "!=", label: "Not Equals", requiresValue: true },
    { value: ">", label: "After", requiresValue: true },
    { value: ">=", label: "On or After", requiresValue: true },
    { value: "<", label: "Before", requiresValue: true },
    { value: "<=", label: "On or Before", requiresValue: true },
    {
      value: "BETWEEN",
      label: "Between",
      requiresValue: true,
      rangeValue: true,
    },
    { value: "IS NULL", label: "Is Empty", requiresValue: false },
    { value: "IS NOT NULL", label: "Is Not Empty", requiresValue: false },
  ],
  json: [
    { value: "=", label: "Equals", requiresValue: true },
    { value: "!=", label: "Not Equals", requiresValue: true },
    { value: "@>", label: "Contains", requiresValue: true },
    { value: "<@", label: "Contained By", requiresValue: true },
    { value: "?", label: "Has Key", requiresValue: true },
    { value: "IS NULL", label: "Is Empty", requiresValue: false },
    { value: "IS NOT NULL", label: "Is Not Empty", requiresValue: false },
  ],
};

// ---------------------------------------------------------------------------
// CombinatorToggle — pill-style AND/OR switch
// ---------------------------------------------------------------------------
const CombinatorToggle = ({ value, onChange }) => (
  <div className="inline-flex rounded-md border border-border overflow-hidden text-xs font-medium">
    <button

      className={`px-2.5 py-1 transition-colors ${value === "AND"
        ? "bg-primary text-primary-foreground"
        : "bg-background text-muted-foreground hover:bg-accent"
        }`}
      onClick={() => onChange("AND")}
    >
      {CONSTANTS.STRINGS.FILTER_MATCH_ALL}
    </button>
    <button

      className={`px-2.5 py-1 transition-colors border-l border-border ${value === "OR"
        ? "bg-primary text-primary-foreground"
        : "bg-background text-muted-foreground hover:bg-accent"
        }`}
      onClick={() => onChange("OR")}
    >
      {CONSTANTS.STRINGS.FILTER_MATCH_ANY}
    </button>
  </div>
);

CombinatorToggle.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

// ---------------------------------------------------------------------------
// FilterRule — single row: [Field | Operator | Value | ✕]
// ---------------------------------------------------------------------------
const FilterRule = ({ rule, index, onUpdate, onRemove, databaseTableColumns }) => {
  const fieldType = useMemo(() => {
    if (databaseTableColumns && rule.field) {
      return databaseTableColumns.find(
        (col) => col.databaseTableColumnName === rule.field
      )?.databaseTableColumnType;
    }
    return null;
  }, [databaseTableColumns, rule.field]);

  const normalizedFieldType = useMemo(
    () =>
      CONSTANTS.POSTGRE_SQL_DATA_TYPES[fieldType]?.normalizedType || "string",
    [fieldType]
  );

  const availableOperators = useMemo(
    () => OPERATORS_BY_TYPE[normalizedFieldType] || OPERATORS_BY_TYPE.string,
    [normalizedFieldType]
  );

  const selectedOperator = useMemo(
    () => availableOperators.find((op) => op.value === rule.operator),
    [availableOperators, rule.operator]
  );

  // Column options for Select
  const fieldOptions = useMemo(
    () =>
      databaseTableColumns?.map((col) => ({
        label: col.databaseTableColumnName,
        value: col.databaseTableColumnName,
      })) || [],
    [databaseTableColumns]
  );

  const operatorOptions = useMemo(
    () => availableOperators.map((op) => ({ label: op.label, value: op.value })),
    [availableOperators]
  );

  const handleFieldChange = (value) => {
    onUpdate(index, { ...rule, field: value, operator: "", value: "" });
  };

  const handleOperatorChange = (value) => {
    const opDef = availableOperators.find((op) => op.value === value);
    onUpdate(index, {
      ...rule,
      operator: value,
      value: opDef?.requiresValue ? rule.value : null,
    });
  };

  const handleValueChange = (value) => {
    onUpdate(index, { ...rule, value });
  };

  // --- Value input renderer ---
  const renderValueInput = () => {
    if (!selectedOperator?.requiresValue) {
      return (
        <span className="text-xs text-muted-foreground italic px-2">
          {CONSTANTS.STRINGS.FILTER_NO_VALUE_REQUIRED}
        </span>
      );
    }

    // Multi-value (IN, NOT IN)
    if (selectedOperator.multiValue) {
      return (
        <Select
          mode="tags"
          placeholder={CONSTANTS.STRINGS.FILTER_ENTER_VALUES}
          value={
            Array.isArray(rule.value)
              ? rule.value
              : rule.value
                ? [rule.value]
                : []
          }
          onChange={(values) => handleValueChange(values)}
          tokenSeparators={[","]}
          style={{ width: "100%" }}
        />
      );
    }

    // Range (BETWEEN)
    if (selectedOperator.rangeValue) {
      const [min = "", max = ""] = Array.isArray(rule.value)
        ? rule.value
        : ["", ""];
      const isDate = normalizedFieldType === CONSTANTS.DATA_TYPES.DATETIME;
      const isNumber = normalizedFieldType === CONSTANTS.DATA_TYPES.NUMBER;

      if (isDate) {
        return (
          <Space.Compact style={{ width: "100%" }}>
            <DatePicker
              showTime
              value={min ? dayjs(min) : null}
              onChange={(date) =>
                handleValueChange([date ? date.toISOString() : "", max])
              }
              placeholder={CONSTANTS.STRINGS.FILTER_START_DATE}
              style={{ width: "50%" }}
            />
            <DatePicker
              showTime
              value={max ? dayjs(max) : null}
              onChange={(date) =>
                handleValueChange([min, date ? date.toISOString() : ""])
              }
              placeholder={CONSTANTS.STRINGS.FILTER_END_DATE}
              style={{ width: "50%" }}
            />
          </Space.Compact>
        );
      }

      if (isNumber) {
        return (
          <Space.Compact style={{ width: "100%" }}>
            <InputNumber
              value={min}
              onChange={(val) => handleValueChange([val, max])}
              placeholder={CONSTANTS.STRINGS.FILTER_MIN}
              style={{ width: "50%" }}
            />
            <InputNumber
              value={max}
              onChange={(val) => handleValueChange([min, val])}
              placeholder={CONSTANTS.STRINGS.FILTER_MAX}
              style={{ width: "50%" }}
            />
          </Space.Compact>
        );
      }

      return (
        <Space.Compact style={{ width: "100%" }}>
          <Input
            value={min}
            onChange={(e) => handleValueChange([e.target.value, max])}
            placeholder={CONSTANTS.STRINGS.FILTER_MIN}
            style={{ width: "50%" }}
          />
          <Input
            value={max}
            onChange={(e) => handleValueChange([min, e.target.value])}
            placeholder={CONSTANTS.STRINGS.FILTER_MAX}
            style={{ width: "50%" }}
          />
        </Space.Compact>
      );
    }

    // Boolean
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.BOOLEAN) {
      return (
        <Select
          value={rule.value === "" ? undefined : String(rule.value)}
          onChange={(val) => handleValueChange(val === "true")}
          placeholder="Select..."
          options={[
            { label: "True", value: "true" },
            { label: "False", value: "false" },
          ]}
          style={{ width: "100%" }}
        />
      );
    }

    // Number
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.NUMBER) {
      return (
        <InputNumber
          value={rule.value}
          onChange={(val) => handleValueChange(val)}
          placeholder={CONSTANTS.STRINGS.FILTER_ENTER_NUMBER}
          style={{ width: "100%" }}
        />
      );
    }

    // DateTime
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.DATETIME) {
      return (
        <DatePicker
          showTime
          value={rule.value ? dayjs(rule.value) : null}
          onChange={(date) =>
            handleValueChange(date ? date.toISOString() : "")
          }
          style={{ width: "100%" }}
        />
      );
    }

    // Default: text
    return (
      <Input
        value={rule.value}
        onChange={(e) => handleValueChange(e.target.value)}
        placeholder={CONSTANTS.STRINGS.FILTER_ENTER_VALUE}
        style={{ width: "100%" }}
      />
    );
  };

  return (
    <div className="flex items-start gap-2 p-2.5 bg-secondary/50 rounded-lg border border-border">
      {/* Field */}
      <div className="w-[30%] min-w-[120px]">
        <Select
          showSearch
          placeholder={CONSTANTS.STRINGS.FILTER_SELECT_FIELD}
          optionFilterProp="label"
          value={rule.field || undefined}
          onChange={handleFieldChange}
          options={fieldOptions}
          style={{ width: "100%" }}
        />
      </div>

      {/* Operator */}
      <div className="w-[25%] min-w-[100px]">
        <Select
          placeholder={CONSTANTS.STRINGS.FILTER_SELECT_OPERATOR}
          value={rule.operator || undefined}
          onChange={handleOperatorChange}
          disabled={!rule.field}
          options={operatorOptions}
          style={{ width: "100%" }}
        />
      </div>

      {/* Value */}
      <div className="flex-1 min-w-[100px]">{renderValueInput()}</div>

      {/* Remove */}
      <Button
        onClick={() => onRemove(index)}
        variant="ghost"
        size="sm"
        className="!px-1.5 text-muted-foreground hover:text-destructive flex-shrink-0"
        title="Remove rule"
      >
        <MdClose className="w-4 h-4" />
      </Button>
    </div>
  );
};

FilterRule.propTypes = {
  rule: PropTypes.object.isRequired,
  index: PropTypes.number.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  databaseTableColumns: PropTypes.array.isRequired,
};

// ---------------------------------------------------------------------------
// FilterGroup — supports nesting with left-border visual
// ---------------------------------------------------------------------------
const FilterGroup = ({
  group,
  groupIndex,
  onUpdate,
  onRemove,
  databaseTableColumns,
  isRoot = false,
}) => {
  const handleCombinatorChange = (value) => {
    onUpdate(groupIndex, { ...group, combinator: value });
  };

  const handleAddRule = () => {
    const newRule = { field: "", operator: "", value: "" };
    onUpdate(groupIndex, {
      ...group,
      rules: [...(group.rules || []), newRule],
    });
  };

  const handleAddGroup = () => {
    const newGroup = {
      combinator: "AND",
      rules: [{ field: "", operator: "", value: "" }],
    };
    onUpdate(groupIndex, {
      ...group,
      rules: [...(group.rules || []), newGroup],
    });
  };

  const handleUpdateRule = (ruleIndex, updatedRule) => {
    const newRules = [...(group.rules || [])];
    newRules[ruleIndex] = updatedRule;
    onUpdate(groupIndex, { ...group, rules: newRules });
  };

  const handleRemoveRule = (ruleIndex) => {
    const newRules = (group.rules || []).filter((_, i) => i !== ruleIndex);
    if (newRules.length === 0 && !isRoot) {
      onRemove(groupIndex);
    } else {
      onUpdate(groupIndex, { ...group, rules: newRules });
    }
  };

  return (
    <div
      className={`space-y-2.5 ${!isRoot
        ? "pl-4 ml-2 border-l-2 border-primary/30 py-2"
        : ""
        }`}
    >
      {/* Group header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {!isRoot && (
            <MdFilterList className="w-4 h-4 text-primary/60" />
          )}
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {isRoot ? "Match" : "Group"}
          </span>
          <CombinatorToggle
            value={group.combinator}
            onChange={handleCombinatorChange}
          />
          <span className="text-xs text-muted-foreground">
            {CONSTANTS.STRINGS.FILTER_MATCH_LABEL}
          </span>
        </div>
        {!isRoot && (
          <Button
            onClick={() => onRemove(groupIndex)}
            variant="ghost"
            size="sm"
            className="!px-1.5 text-muted-foreground hover:text-destructive"
            title="Remove group"
          >
            <MdClose className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Rules and nested groups */}
      <div className="space-y-2">
        {(group.rules || []).map((rule, index) => {
          if (rule.combinator !== undefined) {
            return (
              <FilterGroup
                key={index}
                group={rule}
                groupIndex={index}
                onUpdate={handleUpdateRule}
                onRemove={handleRemoveRule}
                databaseTableColumns={databaseTableColumns}
                isRoot={false}
              />
            );
          }
          return (
            <FilterRule
              key={index}
              rule={rule}
              index={index}
              onUpdate={handleUpdateRule}
              onRemove={handleRemoveRule}
              databaseTableColumns={databaseTableColumns}
            />
          );
        })}
      </div>

      {/* Add buttons */}
      <div className="flex gap-2 pt-1">
        <Button
          onClick={handleAddRule}
          variant="outline"
          size="sm"
          icon={<MdAdd className="w-4 h-4" />}
        >
          {CONSTANTS.STRINGS.FILTER_ADD_RULE}
        </Button>
        <Button
          onClick={handleAddGroup}
          variant="outline"
          size="sm"
          icon={<MdPlaylistAdd className="w-4 h-4" />}
        >
          {CONSTANTS.STRINGS.FILTER_ADD_GROUP}
        </Button>
      </div>
    </div>
  );
};

FilterGroup.propTypes = {
  group: PropTypes.object.isRequired,
  groupIndex: PropTypes.number.isRequired,
  onUpdate: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
  databaseTableColumns: PropTypes.array.isRequired,
  isRoot: PropTypes.bool,
};

// ---------------------------------------------------------------------------
// Main Filter Component (Modal)
// ---------------------------------------------------------------------------
export const DatabaseTableColumnFilter = ({
  setDatabaseTableColumnFilters,
  databaseTableColumnFilters,
  isDatabaseTableColumnFiltersMenuOpen,
  handleCloseDatabaseTableColumnFiltersMenu,
  databaseTableColumns,
}) => {
  // Convert flat filter array → nested tree structure
  const convertFlatToNested = useCallback((flatFilters, defaultCombinator) => {
    if (!flatFilters || flatFilters.length === 0) {
      return {
        combinator: defaultCombinator || "AND",
        rules: [{ field: "", operator: "", value: "" }],
      };
    }
    const stack = [
      { combinator: defaultCombinator || "AND", rules: [] },
    ];
    let currentLevel = stack[0];

    flatFilters.forEach((filter) => {
      if (filter.groupStart) {
        const newGroup = { combinator: "AND", rules: [] };
        currentLevel.rules.push(newGroup);
        stack.push(newGroup);
        currentLevel = newGroup;
      } else if (filter.groupEnd) {
        if (stack.length > 1) {
          stack.pop();
          currentLevel = stack[stack.length - 1];
        }
      } else if (filter.combinator) {
        currentLevel.combinator = filter.combinator;
      } else if (filter.field) {
        currentLevel.rules.push({
          field: filter.field,
          operator: filter.operator,
          value: filter.value,
          fieldType: filter.fieldType,
        });
      }
    });

    if (stack[0].rules.length === 0) {
      stack[0].rules.push({ field: "", operator: "", value: "" });
    }
    return stack[0];
  }, []);

  const [filterStructure, setFilterStructure] = useState(() =>
    convertFlatToNested(databaseTableColumnFilters)
  );

  // Re-sync when modal opens
  useEffect(() => {
    if (isDatabaseTableColumnFiltersMenuOpen) {
      setFilterStructure(convertFlatToNested(databaseTableColumnFilters));
    }
  }, [
    isDatabaseTableColumnFiltersMenuOpen,
    databaseTableColumnFilters,
    convertFlatToNested,
  ]);

  const handleUpdateGroup = useCallback((_groupIndex, updatedGroup) => {
    setFilterStructure(updatedGroup);
  }, []);

  const handleRemoveGroup = useCallback(() => {
    setFilterStructure({
      combinator: "AND",
      rules: [{ field: "", operator: "", value: "" }],
    });
  }, []);

  // --- Validation ---
  const validateRule = (rule) => {
    if (!rule.field || !rule.operator) return false;

    const normalizedType =
      CONSTANTS.POSTGRE_SQL_DATA_TYPES[
        databaseTableColumns.find(
          (col) => col.databaseTableColumnName === rule.field
        )?.databaseTableColumnType
      ]?.normalizedType || "string";

    const operatorDef = (
      OPERATORS_BY_TYPE[normalizedType] || OPERATORS_BY_TYPE.string
    ).find((op) => op.value === rule.operator);

    if (!operatorDef?.requiresValue) return true;

    if (operatorDef.multiValue || operatorDef.rangeValue) {
      return (
        Array.isArray(rule.value) &&
        rule.value.length > 0 &&
        rule.value.every((v) => v !== "")
      );
    }

    return rule.value !== "" && rule.value !== null && rule.value !== undefined;
  };

  const validateFilterStructure = (structure) => {
    if (!structure.rules || structure.rules.length === 0) return false;
    return structure.rules.every((rule) => {
      if (rule.combinator !== undefined && rule.rules !== undefined) {
        return validateFilterStructure(rule);
      }
      return validateRule(rule);
    });
  };

  // --- Value processing ---
  const processFilterValue = (rule) => {
    const fieldType = databaseTableColumns.find(
      (col) => col.databaseTableColumnName === rule.field
    )?.databaseTableColumnType;
    const jsType = CONSTANTS.POSTGRE_SQL_DATA_TYPES[fieldType]?.js_type;

    if (Array.isArray(rule.value)) {
      return rule.value.map((v) =>
        PostgreSQLUtils.processFilterValueAccordingToFieldType({
          type: jsType,
          value: v,
        })
      );
    }
    return PostgreSQLUtils.processFilterValueAccordingToFieldType({
      type: jsType,
      value: rule.value,
    });
  };

  // --- Convert tree → flat array for parent ---
  const convertToFilterArray = (structure) => {
    const filters = [];
    const processGroup = (group, parentCombinator = null) => {
      group.rules.forEach((rule, index) => {
        if (rule.combinator !== undefined && rule.rules !== undefined) {
          if (index > 0 || parentCombinator) {
            filters.push({ combinator: group.combinator });
          }
          filters.push({ groupStart: true });
          processGroup(rule, group.combinator);
          filters.push({ groupEnd: true });
        } else {
          if (index > 0) {
            filters.push({ combinator: group.combinator });
          } else if (parentCombinator) {
            filters.push({ combinator: parentCombinator });
          }

          const fieldType = databaseTableColumns.find(
            (col) => col.databaseTableColumnName === rule.field
          )?.databaseTableColumnType;

          filters.push({
            field: rule.field,
            operator: rule.operator,
            value: processFilterValue(rule),
            fieldType,
          });
        }
      });
    };
    processGroup(structure);
    return filters;
  };

  const handleApplyFilters = () => {
    if (validateFilterStructure(filterStructure)) {
      const processedFilters = convertToFilterArray(filterStructure);
      setDatabaseTableColumnFilters(processedFilters);
      handleCloseDatabaseTableColumnFiltersMenu();
    }
  };

  const handleClearAll = () => {
    setFilterStructure({
      combinator: "AND",
      rules: [{ field: "", operator: "", value: "" }],
    });
  };

  const isValid = useMemo(
    () => validateFilterStructure(filterStructure),
    [filterStructure]
  );

  return (
    <Modal
      title={
        <div className="flex flex-col gap-0.5">
          <span className="text-base font-semibold">
            {CONSTANTS.STRINGS.FILTER_MODAL_TITLE}
          </span>
          <span className="text-xs font-normal text-muted-foreground">
            {CONSTANTS.STRINGS.FILTER_MODAL_SUBTITLE}
          </span>
        </div>
      }
      open={isDatabaseTableColumnFiltersMenuOpen}
      onCancel={handleCloseDatabaseTableColumnFiltersMenu}
      width={800}
      footer={[
        <Button
          key="clear"
          onClick={handleClearAll}
          variant="ghost"
          size="sm"
        >
          {CONSTANTS.STRINGS.FILTER_CLEAR_ALL}
        </Button>,
        <Button
          key="cancel"
          onClick={handleCloseDatabaseTableColumnFiltersMenu}
          variant="outline"
          size="sm"
        >
          {CONSTANTS.STRINGS.FILTER_CANCEL}
        </Button>,
        <Button
          key="apply"
          onClick={handleApplyFilters}
          disabled={!isValid}
          variant="primary"
          size="sm"
        >
          {CONSTANTS.STRINGS.FILTER_APPLY}
        </Button>,
      ]}
      styles={{
        body: { overflowY: "auto" },
      }}
      destroyOnClose
    >
      <FilterGroup
        group={filterStructure}
        groupIndex={0}
        onUpdate={handleUpdateGroup}
        onRemove={handleRemoveGroup}
        databaseTableColumns={databaseTableColumns}
        isRoot={true}
      />
    </Modal>
  );
};

DatabaseTableColumnFilter.propTypes = {
  setDatabaseTableColumnFilters: PropTypes.func.isRequired,
  databaseTableColumnFilters: PropTypes.array.isRequired,
  isDatabaseTableColumnFiltersMenuOpen: PropTypes.bool.isRequired,
  handleCloseDatabaseTableColumnFiltersMenu: PropTypes.func.isRequired,
  databaseTableColumns: PropTypes.array.isRequired,
};
