import React, { useState } from "react";
import PropTypes from "prop-types";
import { Input, Button, Tag, Space } from "antd";
import { PlusOutlined, CloseOutlined } from "@ant-design/icons";

const LocalEditableChip = ({ value, onChange, onDelete, type }) => {
  return (
    <Tag closable onClose={onDelete} style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <Input
        type={type}
        placeholder="Add value here"
        size="small"
        variant="borderless"
        style={{ width: 80, padding: 0, fontSize: 11 }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Tag>
  );
};

LocalEditableChip.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
};

const LocalInput = ({ handleAddValue, type }) => {
  const [newValue, setNewValue] = useState(type === "number" ? 0 : "");

  return (
    <Space.Compact size="small">
      <Input
        type={type}
        placeholder="Add value here"
        size="small"
        style={{ width: 100, fontSize: 11 }}
        value={newValue}
        onChange={(e) => setNewValue(e.target.value)}
      />
      <Button
        size="small"
        icon={<PlusOutlined />}
        onClick={() => handleAddValue(newValue)}
      />
    </Space.Compact>
  );
};

LocalInput.propTypes = {
  handleAddValue: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
};

export const ArrayInput = ({ value, onChange, type }) => {
  const handleDelete = (index) => {
    const newValues = [...value];
    newValues.splice(index, 1);
    onChange(newValues);
  };

  const handleAddValue = (v) => {
    const newValue = type === "number" ? parseInt(v) : v;
    onChange([...value, newValue]);
  };

  const handleValueChange = (index, v) => {
    const newValues = [...value];
    newValues[index] = type === "number" ? parseInt(v) : v;
    onChange(newValues);
  };

  return (
    <div className="w-full flex flex-wrap gap-1">
      {value.map((v, index) => (
        <LocalEditableChip
          key={index}
          value={v}
          type={type}
          onChange={(val) => handleValueChange(index, val)}
          onDelete={() => handleDelete(index)}
        />
      ))}
      <LocalInput type={type} handleAddValue={handleAddValue} />
    </div>
  );
};

ArrayInput.propTypes = {
  value: PropTypes.array.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
};
