import React from "react";
import PropTypes from "prop-types";
import { Typography } from "antd";

const { Text } = Typography;

const Label = React.forwardRef(({ className, children, ...props }, ref) => (
  <Text strong className={className} ref={ref} style={{ fontSize: 12 }} {...props}>
    {children}
  </Text>
));

Label.displayName = "Label";

Label.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

export { Label };
