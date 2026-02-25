import React from "react";
import PropTypes from "prop-types";
import { Select as AntSelect } from "antd";

const Select = React.forwardRef(
  ({ className, children, error, options, ...props }, ref) => {
    return (
      <AntSelect
        className={className}
        ref={ref}
        status={error ? "error" : ""}
        size='middle'
        style={{ width: "100%", ...(props.style || {}) }}
        options={options}
        {...props}
      >
        {children}
      </AntSelect>
    );
  }
);

Select.displayName = "Select";

Select.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
  error: PropTypes.bool,
  options: PropTypes.array,
};

export { Select };
export default Select;
