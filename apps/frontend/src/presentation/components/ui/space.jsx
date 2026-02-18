import React from "react";
import PropTypes from "prop-types";
import { Space as AntSpace } from "antd";

const Space = ({
  align,
  direction,
  size,
  wrap,
  children,
  className,
  style,
  ...props
}) => {
  return (
    <AntSpace
      align={align}
      direction={direction}
      size={size}
      wrap={wrap}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </AntSpace>
  );
};

Space.propTypes = {
  align: PropTypes.oneOf(["start", "end", "center", "baseline"]),
  direction: PropTypes.oneOf(["horizontal", "vertical"]),
  size: PropTypes.oneOfType([
    PropTypes.oneOf(["small", "middle", "large"]),
    PropTypes.number,
  ]),
  wrap: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  style: PropTypes.object,
};

// Re-export Space.Compact for convenience
Space.Compact = AntSpace.Compact;

export { Space };
