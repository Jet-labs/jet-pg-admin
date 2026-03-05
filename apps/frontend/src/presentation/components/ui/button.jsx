import React from "react";
import PropTypes from "prop-types";
import { Button as AntButton } from "antd";

// Bug fix: ButtonWrapper now forwards refs correctly
const Button = React.forwardRef(({ style, ...props }, ref) => {
  return (
    <AntButton
      htmlType="button"
      ref={ref}
      style={{ boxShadow: "none", ...style }}
      {...props}
    />
  );
});

Button.displayName = "Button";

Button.propTypes = {
  style: PropTypes.object,
};

export { Button };
