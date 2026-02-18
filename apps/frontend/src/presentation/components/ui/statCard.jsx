import React from "react";
import PropTypes from "prop-types";
import { Card, Statistic, Typography } from "antd";

const { Text } = Typography;

export const StatCard = ({ title, count, icon, iconBgClass, subtext, onClick }) => (
  <Card
    size="small"
    hoverable
    onClick={onClick}
    style={{ cursor: onClick ? "pointer" : "default" }}
  >
    <div className="flex justify-between items-center mb-2">
      <div
        className={`w-10 h-10 rounded flex items-center justify-center ${iconBgClass}`}
      >
        {icon}
      </div>
      <Statistic
        value={count}
        valueStyle={{ fontSize: 22, fontWeight: 700 }}
      />
    </div>
    <div>
      <Text strong style={{ fontSize: 13 }}>
        {title}
      </Text>
      {subtext && (
        <Text
          type="secondary"
          style={{ fontSize: 11, display: "block", marginTop: 2 }}
        >
          {subtext}
        </Text>
      )}
    </div>
  </Card>
);

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  count: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.node.isRequired,
  iconBgClass: PropTypes.string.isRequired,
  subtext: PropTypes.string,
  onClick: PropTypes.func,
};
