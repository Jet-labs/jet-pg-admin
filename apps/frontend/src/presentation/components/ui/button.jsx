import React from "react";
import PropTypes from "prop-types";
import { Button as AntButton } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

/**
 * Maps legacy variant names to Ant Design Button props.
 */
const variantToAntProps = (variant) => {
  switch (variant) {
    case "default":
    case "primary":
      return { type: "primary" };
    case "destructive":
    case "danger":
      return { type: "primary", danger: true };
    case "danger-soft":
      return { danger: true };
    case "outline":
      return { type: "default" };
    case "secondary":
      return { type: "default" };
    case "ghost":
      return { type: "text" };
    case "link":
      return { type: "link" };
    case "soft":
      return { type: "default" };
    case "soft-primary":
      return { type: "primary", ghost: true };
    case "warning":
      return { type: "primary", style: { backgroundColor: "#f59e0b", borderColor: "#f59e0b" } };
    case "success":
      return { type: "primary", style: { backgroundColor: "#10b981", borderColor: "#10b981" } };
    default:
      return { type: "primary" };
  }
};

const sizeMap = {
  default: "middle",
  md: "middle",
  sm: "small",
  lg: "large",
  icon: "small",
};

export const Button = React.forwardRef(
  (
    {
      className,
      variant = "default",
      size = "default",
      loading = false,
      startIcon,
      endIcon,
      children,
      disabled,
      type = "button",
      ...props
    },
    ref
  ) => {
    const antProps = variantToAntProps(variant);
    const antSize = sizeMap[size] || "small";

    return (
      <AntButton
        {...antProps}
        className={className}
        ref={ref}
        disabled={disabled}
        loading={loading}
        size={antSize}
        htmlType={type}
        icon={!loading && startIcon ? startIcon : undefined}
        style={{ ...antProps.style, ...(props.style || {}) }}
        {...props}
      >
        {children}
        {!loading && endIcon && endIcon}
      </AntButton>
    );
  }
);

Button.displayName = "Button";

Button.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf([
    "default",
    "destructive",
    "outline",
    "secondary",
    "ghost",
    "link",
    "soft",
    "danger-soft",
    "warning",
    "success",
    "primary",
    "danger",
    "soft-primary",
  ]),
  size: PropTypes.oneOf(["default", "sm", "lg", "icon", "md"]),
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  startIcon: PropTypes.node,
  endIcon: PropTypes.node,
  children: PropTypes.node,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};

// Backward compatibility wrapper
const ButtonWrapper = (props) => {
  let variant = props.variant;
  if (variant === "primary") variant = "default";
  if (variant === "danger") variant = "destructive";

  let size = props.size;
  if (size === "md") size = "default";

  return <Button {...props} variant={variant} size={size} />;
};

export default ButtonWrapper;
