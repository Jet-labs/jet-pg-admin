import { Radio as AntRadio } from "antd";
import PropTypes from "prop-types";
import React from "react";

const RadioGroup = ({ children, className, ...props }) => {
  return (
    <AntRadio.Group className={className} {...props}>
      {children}
    </AntRadio.Group>
  );
};

RadioGroup.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
};

const Radio = ({ children, className, ...props }) => {
  return (
    <AntRadio className={className} {...props}>
      {children}
    </AntRadio>
  );
};

Radio.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  value: PropTypes.any,
  disabled: PropTypes.bool,
};

export { RadioGroup, Radio };
