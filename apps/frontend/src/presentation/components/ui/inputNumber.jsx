import React from "react";
import PropTypes from "prop-types";
import { InputNumber as AntInputNumber } from "antd";

const InputNumber = ({
  value,
  onChange,
  placeholder,
  min,
  max,
  step,
  style,
  className,
  disabled,
  size,
  ...props
}) => {
  return (
    <AntInputNumber
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      min={min}
      max={max}
      step={step}
      style={style}
      className={className}
      disabled={disabled}
      size={size}
      {...props}
    />
  );
};

InputNumber.propTypes = {
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onChange: PropTypes.func,
  placeholder: PropTypes.string,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  style: PropTypes.object,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(["small", "middle", "large"]),
};

export { InputNumber };
