import React from "react";
import PropTypes from "prop-types";
import { Modal, Spin, Typography } from "antd";
import { Button } from "./button";
import { Spinner } from "./spinner";

const { Text } = Typography;

export const ConfirmationDialog = ({
  onDecline,
  onAccepted,
  title,
  message,
  open,
  isLoading,
  loadingText,
  confirmText,
}) => {
  return (
    <Modal
      open={open}
      title={
        !isLoading && (
          <Text strong style={{ fontSize: 13 }}>
            {title}
          </Text>
        )
      }
      onCancel={onDecline}
      footer={
        isLoading
          ? null
          : [
            <Button key="confirm" size="sm" onClick={onAccepted}>
              {confirmText || "Confirm"}
            </Button>,
          ]
      }
      width={400}
      destroyOnClose
    >
      {isLoading ? (
        <div className="flex flex-row justify-start items-center p-2 gap-3">
          {loadingText && (
            <Text strong style={{ fontSize: 12 }}>
              {loadingText}
            </Text>
          )}
          <Spinner size="small" />
        </div>
      ) : (
          <Text style={{ fontSize: 13 }}>{message}</Text>
      )}
    </Modal>
  );
};

ConfirmationDialog.propTypes = {
  onDecline: PropTypes.func.isRequired,
  onAccepted: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  isLoading: PropTypes.bool.isRequired,
  loadingText: PropTypes.string,
  confirmText: PropTypes.string,
};
