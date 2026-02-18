import React from "react";
import PropTypes from "prop-types";
import { Divider as AntDivider } from "antd";

const Divider = ({
  type = "horizontal",
  orientation,
  dashed,
  plain,
  className,
  style,
  children,
  ...props
}) => {
  return (
    <AntDivider
      type={type}
      orientation={orientation}
      dashed={dashed}
      plain={plain}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </AntDivider>
  );
};

Divider.propTypes = {
  type: PropTypes.oneOf(["horizontal", "vertical"]),
  orientation: PropTypes.oneOf(["left", "right", "center"]),
  dashed: PropTypes.bool,
  plain: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
  children: PropTypes.node,
};

export { Divider };
