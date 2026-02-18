import React from "react";
import PropTypes from "prop-types";
import { Spin } from "antd";

const Spinner = ({ size = "small", className, tip, spinning, ...props }) => {
  return (
    <Spin
      size={size}
      className={className}
      tip={tip}
      spinning={spinning}
      {...props}
    />
  );
};

Spinner.propTypes = {
  size: PropTypes.oneOf(["small", "default", "large"]),
  className: PropTypes.string,
  tip: PropTypes.string,
  spinning: PropTypes.bool,
};

export { Spinner };
