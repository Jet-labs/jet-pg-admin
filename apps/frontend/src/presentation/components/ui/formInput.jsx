import React from "react";
import PropTypes from "prop-types";
import { Input } from "antd";
import { Typography } from "antd";

const { Text } = Typography;

export const FormInput = ({
  label,
  required,
  error,
  className = "",
  ...props
}) => (
  <div className={className}>
    {label && (
      <Text strong style={{ display: "block", marginBottom: 4, fontSize: 12 }}>
        {label}{" "}
        {required && (
          <Text type="danger" style={{ fontSize: 12 }}>
            *
          </Text>
        )}
      </Text>
    )}
    <Input status={error ? "error" : ""} size="small" {...props} />
    {error && (
      <Text type="danger" style={{ fontSize: 11, marginTop: 2, display: "block" }}>
        {error}
      </Text>
    )}
  </div>
);

FormInput.propTypes = {
  label: PropTypes.string,
  required: PropTypes.bool,
  error: PropTypes.string,
  className: PropTypes.string,
};
