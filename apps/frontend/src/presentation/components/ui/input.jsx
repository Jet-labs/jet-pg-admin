import React from "react";
import PropTypes from "prop-types";
import { Input as AntInput } from "antd";

const Input = React.forwardRef(({ className, type, error, ...props }, ref) => {
  return (
    <AntInput
      type={type}
      className={className}
      ref={ref}
      status={error ? "error" : ""}
      size="middle"
      {...props}
    />
  );
});

Input.displayName = "Input";

Input.propTypes = {
  className: PropTypes.string,
  type: PropTypes.string,
  error: PropTypes.bool,
};

export { Input };
