import React from "react";
import { CONSTANTS } from "../../../constants";
import { UploadOutlined } from "@ant-design/icons";
import PropTypes from "prop-types";
import { Typography, Upload, Spin } from "antd";
import { Button } from "./button";

const { Text } = Typography;

export const LogoUpload = ({ isUploadingLogo, uploadError, onLogoUpload }) => {
  const handleFileChange = (info) => {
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
      <div className="flex flex-row justify-start items-center gap-2">
        <Upload
          beforeUpload={() => false}
          onChange={handleFileChange}
          showUploadList={false}
          accept="image/*"
          disabled={isUploadingLogo}
        >
          <Button
            icon={isUploadingLogo ? undefined : <UploadOutlined size={30} />}
            loading={isUploadingLogo}
            size="sm"
            variant={uploadError ? "destructive" : "default"}
            style={{ width: 48, height: 48 }}
          />
        </Upload>
      </div>

      {uploadError && (
        <Text type="danger" style={{ fontSize: 12, display: "block", marginTop: 4 }}>
          {String(uploadError) ||
            CONSTANTS.STRINGS.ADD_TENANT_LOGO_UPLOAD_ERROR_MESSAGE}
        </Text>
      )}
    </div>
  );
};

LogoUpload.propTypes = {
  isUploadingLogo: PropTypes.bool.isRequired,
  uploadError: PropTypes.bool.isRequired,
  onLogoUpload: PropTypes.func.isRequired,
};
