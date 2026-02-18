import React from "react";
import PropTypes from "prop-types";
import { Tooltip as AntTooltip } from "antd";

const Tooltip = ({
  title,
  placement,
  arrow,
  children,
  className,
  ...props
}) => {
  return (
    <AntTooltip
      title={title}
      placement={placement}
      arrow={arrow}
      className={className}
      {...props}
    >
      {children}
    </AntTooltip>
  );
};

Tooltip.propTypes = {
  title: PropTypes.node,
  placement: PropTypes.string,
  arrow: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
};

export { Tooltip };
