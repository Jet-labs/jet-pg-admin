import React from "react";
import PropTypes from "prop-types";
import { Card, Typography } from "antd";

const { Title } = Typography;

export const FormSection = ({ title, children, className = "" }) => (
  <Card size="small" className={className} style={{ marginBottom: 16 }}>
    {title && (
      <Title level={5} style={{ margin: 0, marginBottom: 12, fontSize: 14 }}>
        {title}
      </Title>
    )}
    {children}
  </Card>
);

FormSection.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};
