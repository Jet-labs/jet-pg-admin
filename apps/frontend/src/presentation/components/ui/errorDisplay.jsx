import React from "react";
import PropTypes from "prop-types";
import { Alert } from "antd";
import { extractError } from "../../../utils/error";

export const ErrorDisplay = ({ error }) => {
  return (
    <Alert
      type="error"
      showIcon
      message={extractError(error || "Something went wrong")}
      style={{ fontSize: 12 }}
    />
  );
};

ErrorDisplay.propTypes = {
  error: PropTypes.object.isRequired,
};
