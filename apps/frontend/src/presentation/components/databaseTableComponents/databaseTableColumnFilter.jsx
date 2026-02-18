import React, { useMemo, useState, useCallback, useEffect } from "react";
import {
  FaTimes, // Still used for close button in header
} from "react-icons/fa";
import {
  PlusOutlined,
  DeleteOutlined,
  GroupOutlined,
  SortAscendingOutlined
} from '@ant-design/icons';
import { CONSTANTS } from "../../../constants";
import { PostgreSQLUtils } from "../../../utils/postgre";
import PropTypes from "prop-types";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { InputNumber } from "../ui/inputNumber";
import { DatePicker } from "../ui/datePicker";
import { Space } from "../ui/space";
import { Text, Heading } from "../ui/typography";
import { Badge } from "../ui/badge";
import { Modal } from "../ui/modal";
import { Drawer } from "../ui/drawer";
import { Divider } from "../ui/divider";
import dayjs from "dayjs";



// Operator definitions based on field types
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

// Filter Rule Component
const FilterRule = ({
  rule,
  index,
  onUpdate,
  onRemove,
  databaseTableColumns,
}) => {
  const fieldType = useMemo(() => {
    if (databaseTableColumns && rule.field) {
      return databaseTableColumns.find(
        (col) => col.databaseTableColumnName === rule.field
      )?.databaseTableColumnType;
    }
    return null;
  }, [databaseTableColumns, rule.field]);

  const normalizedFieldType = useMemo(() => {
    return (
      CONSTANTS.POSTGRE_SQL_DATA_TYPES[fieldType]?.normalizedType || "string"
    );
  }, [fieldType]);

  const availableOperators = useMemo(() => {
    return OPERATORS_BY_TYPE[normalizedFieldType] || OPERATORS_BY_TYPE.string;
  }, [normalizedFieldType]);

  const selectedOperator = useMemo(() => {
    return availableOperators.find((op) => op.value === rule.operator);
  }, [availableOperators, rule.operator]);

  const handleFieldChange = (value) => {
    onUpdate(index, {
      ...rule,
      field: value,
      operator: "", // Reset operator
      value: "",     // Reset value
    });
  };

  const handleOperatorChange = (value) => {
    const operatorDef = availableOperators.find(
      (op) => op.value === value
    );

    onUpdate(index, {
      ...rule,
      operator: value,
      value: operatorDef?.requiresValue ? rule.value : null,
    });
  };

  const handleValueChange = (value) => {
    onUpdate(index, { ...rule, value });
  };

  const renderValueInput = () => {
    if (!selectedOperator?.requiresValue) return null;

    const commonStyle = { width: '100%' };

    // Multi-value input (for IN, NOT IN)
    if (selectedOperator.multiValue) {
      // Use Antd Select with mode="tags" for multi-value input
      return (
        <Select
          mode="tags"
          style={commonStyle}
          placeholder="Enter values"
          value={Array.isArray(rule.value) ? rule.value : (rule.value ? [rule.value] : [])}
          onChange={(values) => handleValueChange(values)}
          tokenSeparators={[',']}
        />
      );
    }

    // Range input (for BETWEEN)
    if (selectedOperator.rangeValue) {
      const [min = "", max = ""] = Array.isArray(rule.value)
        ? rule.value
        : ["", ""];

      const isDate = normalizedFieldType === CONSTANTS.DATA_TYPES.DATETIME;
      const isNumber = normalizedFieldType === CONSTANTS.DATA_TYPES.NUMBER;

      if (isDate) {
        return (
          <Space.Compact style={commonStyle}>
            <DatePicker
              showTime
              value={min ? dayjs(min) : null}
              onChange={(date) => handleValueChange([date ? date.toISOString() : "", max])}
              placeholder="Start Date"
              style={{ width: '50%' }}
            />
            <DatePicker
              showTime
              value={max ? dayjs(max) : null}
              onChange={(date) => handleValueChange([min, date ? date.toISOString() : ""])}
              placeholder="End Date"
              style={{ width: '50%' }}
            />
          </Space.Compact>
        );
      }

      if (isNumber) {
        return (
          <Space.Compact style={commonStyle}>
            <InputNumber 
              value={min} 
              onChange={(val) => handleValueChange([val, max])}
              placeholder="Min"
              style={{ width: '50%' }}
            />
            <InputNumber
              value={max}
              onChange={(val) => handleValueChange([min, val])}
              placeholder="Max"
              style={{ width: '50%' }}
            />
          </Space.Compact>
        );
      }

      return (
        <Space.Compact style={commonStyle}>
          <Input
            value={min}
            onChange={(e) => handleValueChange([e.target.value, max])}
            placeholder="Min"
            style={{ width: '50%' }}
          />
          <Input
            value={max}
            onChange={(e) => handleValueChange([min, e.target.value])}
            placeholder="Max"
            style={{ width: '50%' }}
          />
        </Space.Compact>
      );
    }

    // Boolean input
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.BOOLEAN) {
      return (
        <Select
          style={commonStyle}
          value={rule.value === "" ? undefined : String(rule.value)}
          onChange={(val) => handleValueChange(val === "true")}
          placeholder="Select..."
        >
          <Option value="true">True</Option>
          <Option value="false">False</Option>
        </Select>
      );
    }

    // Number input
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.NUMBER) {
      return (
        <InputNumber
          style={commonStyle}
          value={rule.value}
          onChange={(val) => handleValueChange(val)}
          placeholder="Enter number"
        />
      );
    }

    // DateTime input
    if (normalizedFieldType === CONSTANTS.DATA_TYPES.DATETIME) {
      return (
        <DatePicker
          showTime
          style={commonStyle}
          value={rule.value ? dayjs(rule.value) : null}
          onChange={(date) => handleValueChange(date ? date.toISOString() : "")}
        />
      );
    }

    // Default text input
    return (
      <Input
        style={commonStyle}
        value={rule.value}
        onChange={(e) => handleValueChange(e.target.value)}
        placeholder="Enter value"
      />
    );
  };

  return (
    <div className="flex flex-col gap-2 p-3 bg-gray-50 rounded border border-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
        {/* Field Select */}
        <div className="md:col-span-4">
          <Select
            showSearch
            style={{ width: "100%" }}
            placeholder="Select Field"
            optionFilterProp="children"
            value={rule.field || undefined}
            onChange={handleFieldChange}
            filterOption={(input, option) =>
              (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
            }
          >
            {databaseTableColumns?.map((column) => (
              <Option
                key={column.databaseTableColumnName}
                value={column.databaseTableColumnName}
              >
                {column.databaseTableColumnName}
              </Option>
            ))}
          </Select>
        </div>

        {/* Operator Select */}
        <div className="md:col-span-4">
          <Select
            style={{ width: "100%" }}
            placeholder="Operator"
            value={rule.operator || undefined}
            onChange={handleOperatorChange}
            disabled={!rule.field}
          >
            {availableOperators.map((op) => (
              <Option key={op.value} value={op.value}>
                {op.label}
              </Option>
            ))}
          </Select>
        </div>

        {/* Value Input (Takes remaining space or new row if needed) */}
        <div className="md:col-span-3">
          {/* We handle value input separately below if big, but for simple matches we can put here? 
                 Actually, layout is tricky. Let's make "Remove" taking small space and Value taking its own row if needed.
                 Or let's stick to the 3-column layout if value is small.
              */}
          {/* Placeholder for alignment if no value needed */}
          {!selectedOperator?.requiresValue && <span className="text-gray-400 text-sm italic">No value required</span>}
        </div>

        {/* Remove Button */}
        <div className="md:col-span-1 flex justify-end">
          <Button
            danger
            type="text"
            icon={<DeleteOutlined />}
            onClick={() => onRemove(index)}
            title="Remove Rule"
          />
        </div>
      </div>

      {/* Value Input Row - Rendered fully if needed */}
      {rule.field && rule.operator && selectedOperator?.requiresValue && (
        <div className="w-full mt-1">
          {renderValueInput()}
        </div>
      )}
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

// Filter Group Component (supports nesting)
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
      className={`space-y-3 ${!isRoot ? "p-3 bg-blue-50 rounded border border-blue-200 ml-4" : ""}`}
    >
      {/* Group Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {!isRoot && <GroupOutlined className="text-blue-500" />}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              {isRoot ? "Match" : ""}
            </span>
            <Select
              value={group.combinator}
              onChange={handleCombinatorChange}
              style={{ width: 80 }}
              size="small"
              variant="filled"
            >
              <Option value="AND">ALL</Option>
              <Option value="OR">ANY</Option>
            </Select>
            <span className="text-sm text-gray-600">
              of the following:
            </span>
          </div>
        </div>
        {!isRoot && (
          <Button
            danger
            type="text"
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => onRemove(groupIndex)}
          />
        )}
      </div>

      {/* Rules and Nested Groups */}
      <div className="space-y-2">
        {(group.rules || []).map((rule, index) => {
          // Check if it's a nested group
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
          // It's a regular rule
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

      {/* Add Rule/Group Buttons */}
      <div className="flex gap-2 mt-2">
        <Button
          type="dashed"
          onClick={handleAddRule}
          icon={<PlusOutlined />}
          size="small"
        >
          Add Rule
        </Button>
        <Button
          type="dashed"
          onClick={handleAddGroup}
          icon={<GroupOutlined />}
          size="small"
        >
          Add Group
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

// Main Filter Component
export const DatabaseTableColumnFilter = ({
  setDatabaseTableColumnFilters,
  databaseTableColumnFilters,
  isDatabaseTableColumnFiltersMenuOpen,
  handleCloseDatabaseTableColumnFiltersMenu,
  databaseTableColumns,
}) => {
  // Convert flat filter array to nested structure

  const convertFlatToNested = useCallback((flatFilters, defaultCombinator) => {
    if (!flatFilters || flatFilters.length === 0) {
      return {
        combinator: defaultCombinator || "AND",
        rules: [{ field: "", operator: "", value: "" }],
      };
    }
    const stack = [
      {
        combinator: defaultCombinator || "AND",
        rules: [],
      },
    ];
    let currentLevel = stack[0];
    flatFilters.forEach((filter) => {
      if (filter.groupStart) {
        // Start new nested group
        const newGroup = {
          combinator: "AND",
          rules: [],
        };
        currentLevel.rules.push(newGroup);
        stack.push(newGroup);
        currentLevel = newGroup;
      } else if (filter.groupEnd) {
        // Close current group
        if (stack.length > 1) {
          stack.pop();
          currentLevel = stack[stack.length - 1];
        }
      } else if (filter.combinator) {
        // Set combinator for current level
        currentLevel.combinator = filter.combinator;
      } else if (filter.field) {
        // Add regular filter rule
        currentLevel.rules.push({
          field: filter.field,
          operator: filter.operator,
          value: filter.value,
          fieldType: filter.fieldType,
        });
      }
    });
    // If root has no rules, add an empty one
    if (stack[0].rules.length === 0) {
      stack[0].rules.push({ field: "", operator: "", value: "" });
    }
    return stack[0];
  }, []);
  // Initialize filter structure with nested support
  const [filterStructure, setFilterStructure] = useState(() =>
    convertFlatToNested(
      databaseTableColumnFilters
    )
  );
  // Update filter structure when props change
  useEffect(() => {
    if (isDatabaseTableColumnFiltersMenuOpen) {
      setFilterStructure(
        convertFlatToNested(
          databaseTableColumnFilters
        )
      );
    }
  }, [
    isDatabaseTableColumnFiltersMenuOpen,
    databaseTableColumnFilters,
    convertFlatToNested,
  ]);

  const handleUpdateGroup = useCallback((groupIndex, updatedGroup) => {
    setFilterStructure(updatedGroup);
  }, []);

  const handleRemoveGroup = useCallback(() => {
    // Root group cannot be removed, only reset
    setFilterStructure({
      combinator: "AND",
      rules: [{ field: "", operator: "", value: "" }],
    });
  }, []);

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
        // It's a nested group
        return validateFilterStructure(rule);
      }
      // It's a rule
      return validateRule(rule);
    });
  };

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

  const convertToFilterArray = (structure) => {
    const filters = [];

    const processGroup = (group, parentCombinator = null) => {
      //   console.log("processGroup", group, parentCombinator);
      group.rules.forEach((rule, index) => {
        if (rule.combinator !== undefined && rule.rules !== undefined) {
          // Nested group
          if (index > 0 || parentCombinator) {
            filters.push({ combinator: group.combinator });
          }
          filters.push({ groupStart: true });
          processGroup(rule, group.combinator);
          filters.push({ groupEnd: true });
        } else {
          // Regular rule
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

  //   if (!isDatabaseTableColumnFiltersMenuOpen) return null; // Modal controls visibility

  // Using Ant Design Modal for the popup
  return (
    <Modal
      title={
        <div className="flex flex-col">
          <Heading level={4} style={{ margin: 0 }}>Advanced Filters</Heading>
          <Text type="secondary" style={{ fontSize: '13px', fontWeight: 'normal' }}>Create complex filter conditions with groups and nested logic</Text>
        </div>
        }
      open={isDatabaseTableColumnFiltersMenuOpen}
      onCancel={handleCloseDatabaseTableColumnFiltersMenu}
      width={800}
      footer={[
        <Button key="clear" onClick={handleClearAll}>
          Clear All
        </Button>,
        <Button key="cancel" onClick={handleCloseDatabaseTableColumnFiltersMenu}>
          Cancel
        </Button>,
        <Button
          key="apply"
          type="primary"
          onClick={handleApplyFilters}
          disabled={!isValid}
        >
          Apply Filters
        </Button>
      ]}
      styles={{ body: { padding: '24px', maxHeight: '70vh', overflowY: 'auto' } }}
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
