import React from "react";
import PropTypes from "prop-types";
import { Card, Typography } from "antd";

const { Text } = Typography;

export const QuickActionCard = ({
  title,
  description,
  icon,
  onClick,
  iconBgClass,
}) => (
  <Card
    size="small"
    hoverable
    onClick={onClick}
    style={{ cursor: onClick ? "pointer" : "default", textAlign: "center" }}
  >
    <div className="flex flex-col items-center">
      <div
        className={`w-12 h-12 rounded flex items-center justify-center mb-3 ${iconBgClass}`}
      >
        {icon}
      </div>
      <Text strong style={{ fontSize: 12, marginBottom: 4 }}>
        {title}
      </Text>
      <Text type="secondary" style={{ fontSize: 11 }}>
        {description}
      </Text>
    </div>
  </Card>
);

QuickActionCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  iconBgClass: PropTypes.string.isRequired,
};
