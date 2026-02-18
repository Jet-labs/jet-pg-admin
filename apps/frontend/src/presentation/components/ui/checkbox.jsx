import React from "react";
import PropTypes from "prop-types";
import { Checkbox as AntCheckbox } from "antd";

const Checkbox = ({
  checked,
  onChange,
  disabled,
  children,
  className,
  ...props
}) => {
  return (
    <AntCheckbox
      checked={checked}
      onChange={onChange}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </AntCheckbox>
  );
};

Checkbox.propTypes = {
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
};

export { Checkbox };
