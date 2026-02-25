import React, { useRef } from "react";
import { CONSTANTS } from "../../../constants";
import { UploadOutlined } from "@ant-design/icons";
import PropTypes from "prop-types";
import { Typography, Upload } from "antd";
import { Button } from "./button";

const { Text } = Typography;

export const FileUpload = ({
  title,
  isUploadingLogo,
  uploadError,
  onLogoUpload,
}) => {
  const handleFileChange = (info) => {
    // Ant Upload provides file info differently; 
    // create a synthetic event for backward compatibility
    if (info.file) {
      const event = {
        target: {
          files: [info.file],
        },
      };
      onLogoUpload(event);
    }
  };

  return (
    <div className="space-y-2">
      <Text strong style={{ display: "block", fontSize: 12, marginBottom: 4 }}>
        {title}
      </Text>

      <Upload
        beforeUpload={() => false}
        onChange={handleFileChange}
        showUploadList={false}
        accept="image/*"
        disabled={isUploadingLogo}
      >
        <Button
          icon={<UploadOutlined />}
          loading={isUploadingLogo}
          size="sm"
          variant={uploadError ? "destructive" : "default"}
        >
          {isUploadingLogo ? "Uploading..." : "Choose File"}
        </Button>
      </Upload>

      {uploadError && (
        <Text type="danger" style={{ fontSize: 12, display: "block", marginTop: 4 }}>
          {CONSTANTS.STRINGS.ADD_TENANT_LOGO_UPLOAD_ERROR_MESSAGE}
        </Text>
      )}
    </div>
  );
};

FileUpload.propTypes = {
  title: PropTypes.string.isRequired,
  isUploadingLogo: PropTypes.bool.isRequired,
  uploadError: PropTypes.bool.isRequired,
  onLogoUpload: PropTypes.func.isRequired,
};
