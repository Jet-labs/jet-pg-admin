import React from "react";
import PropTypes from "prop-types";
import { Tabs as AntTabs } from "antd";

const Tabs = ({
  activeKey,
  onChange,
  items,
  size = "small",
  type,
  style,
  className,
  ...props
}) => {
  return (
    <AntTabs
      activeKey={activeKey}
      onChange={onChange}
      items={items}
      size={size}
      type={type}
      style={style}
      className={className}
      {...props}
    />
  );
};

Tabs.propTypes = {
  activeKey: PropTypes.string,
  onChange: PropTypes.func,
  items: PropTypes.array,
  size: PropTypes.oneOf(["small", "middle", "large"]),
  type: PropTypes.string,
  style: PropTypes.object,
  className: PropTypes.string,
};

export { Tabs };
