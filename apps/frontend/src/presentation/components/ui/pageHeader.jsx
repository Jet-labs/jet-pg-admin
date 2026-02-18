import React from "react";
import PropTypes from "prop-types";
import { Typography, Space } from "antd";

const { Title, Text } = Typography;

export const PageHeader = ({ title, subtitle, icon: Icon, iconSize = 24 }) => (
  <Space align="center" size="middle" style={{ marginBottom: 16 }}>
    {Icon && (
      <div className="p-2 bg-primary/10 rounded flex items-center justify-center">
        <Icon size={iconSize} className="text-primary" />
      </div>
    )}
    <div>
      <Title level={4} style={{ margin: 0, fontSize: 18 }}>
        {title}
      </Title>
      {subtitle && (
        <Text type="secondary" style={{ fontSize: 12 }}>
          {subtitle}
        </Text>
      )}
    </div>
  </Space>
);

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  icon: PropTypes.elementType,
  iconSize: PropTypes.number,
};
