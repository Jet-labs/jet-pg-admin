// GlobalUIContext.jsx
import { Modal, Spin, Button, Typography } from "antd";
import React, { createContext, useCallback, useContext, useState } from "react";
import PropTypes from "prop-types";

const { Text, Paragraph } = Typography;

const GlobalUIContext = createContext();

export const GlobalUIProvider = ({ children }) => {
  GlobalUIProvider.propTypes = {
    children: PropTypes.node.isRequired,
  };
  const [dialogState, setDialogState] = useState({
    open: false,
    type: null,
    title: "",
    message: "",
    isLoading: false,
    resolve: null,
    reject: null,
    confirmText: "Confirm",
    cancelText: "Cancel",
    confirmButtonClass: "",
    cancelButtonClass: "",
  });

  const showConfirmation = useCallback(
    ({
      title = "Confirmation Required",
      message,
      confirmText,
      cancelText,
      confirmButtonClass,
      cancelButtonClass,
    }) => {
      return new Promise((resolve, reject) => {
        setDialogState({
          open: true,
          type: "confirmation",
          title,
          message,
          isLoading: false,
          resolve,
          reject,
          confirmText: confirmText || "Confirm",
          confirmButtonClass: confirmButtonClass || "",
          cancelText: cancelText || "Cancel",
          cancelButtonClass: cancelButtonClass || "",
        });
      });
    },
    []
  );

  const closeDialog = useCallback(() => {
    setDialogState((prev) => ({
      ...prev,
      open: false,
      resolve: null,
      reject: null,
    }));
  }, []);

  const handleConfirm = useCallback(async () => {
    try {
      setDialogState((prev) => ({ ...prev, isLoading: true }));
      dialogState.resolve?.();
    } finally {
      closeDialog();
    }
  }, [dialogState.resolve, closeDialog]);

  const handleReject = useCallback(() => {
    dialogState.reject?.();
    closeDialog();
  }, [dialogState.reject, closeDialog]);

  return (
    <GlobalUIContext.Provider value={{ showConfirmation }}>
      {children}

      {/* Confirmation Dialog */}
      <Modal
        open={dialogState.open && dialogState.type === "confirmation"}
        onCancel={handleReject}
        title={
          <Text strong style={{ fontSize: 16 }}>
            {dialogState.title}
          </Text>
        }
        footer={[
          <Button
            key="cancel"
            onClick={handleReject}
            disabled={dialogState.isLoading}
            className={dialogState.cancelButtonClass}
            size="small"
          >
            {dialogState.cancelText}
          </Button>,
          <Button
            key="confirm"
            type="primary"
            danger
            onClick={handleConfirm}
            disabled={dialogState.isLoading}
            loading={dialogState.isLoading}
            className={dialogState.confirmButtonClass}
            size="small"
          >
            {dialogState.confirmText}
          </Button>,
        ]}
        width={400}
        destroyOnClose
      >
        <Text type="secondary" style={{ fontSize: 13 }}>
          {dialogState.message}
        </Text>
      </Modal>
    </GlobalUIContext.Provider>
  );
};

export const useGlobalUI = () => {
  const context = useContext(GlobalUIContext);
  if (!context) {
    throw new Error("useGlobalUI must be used within a GlobalUIProvider");
  }
  return context;
};
