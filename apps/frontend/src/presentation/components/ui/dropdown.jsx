import React from "react";
import PropTypes from "prop-types";
import { Dropdown as AntDropdown } from "antd";

const Dropdown = ({
  menu,
  trigger,
  placement,
  disabled,
  children,
  className,
  ...props
}) => {
  return (
    <AntDropdown
      menu={menu}
      trigger={trigger}
      placement={placement}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </AntDropdown>
  );
};

Dropdown.propTypes = {
  menu: PropTypes.object,
  trigger: PropTypes.array,
  placement: PropTypes.string,
  disabled: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
};

export { Dropdown };
