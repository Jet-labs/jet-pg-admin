import React from "react";
import PropTypes from "prop-types";
import { DatePicker as AntDatePicker } from "antd";

const DatePicker = ({
  value,
  onChange,
  showTime,
  placeholder,
  style,
  className,
  disabled,
  format,
  ...props
}) => {
  return (
    <AntDatePicker
      value={value}
      onChange={onChange}
      showTime={showTime}
      placeholder={placeholder}
      style={style}
      className={className}
      disabled={disabled}
      format={format}
      {...props}
    />
  );
};

DatePicker.propTypes = {
  value: PropTypes.object,
  onChange: PropTypes.func,
  showTime: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  placeholder: PropTypes.string,
  style: PropTypes.object,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  format: PropTypes.string,
};

export { DatePicker };
