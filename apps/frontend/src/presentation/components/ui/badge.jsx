import React from "react";
import PropTypes from "prop-types";
import { Tag } from "antd";

const variantToColor = {
  default: "processing",
  secondary: "default",
  destructive: "error",
  outline: undefined,
  success: "success",
  warning: "warning",
};

function Badge({ className, variant = "default", children, ...props }) {
  return (
    <Tag
      color={variantToColor[variant]}
      bordered={variant === "outline"}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}

Badge.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf([
    "default",
    "secondary",
    "destructive",
    "outline",
    "success",
    "warning",
  ]),
};

export { Badge };
