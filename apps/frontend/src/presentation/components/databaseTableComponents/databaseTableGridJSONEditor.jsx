import React, { useState, useEffect } from "react";
import { Modal } from "../ui/modal";
import { Text } from "../ui/typography";
import { CodeEditorField } from "../ui/codeEditorField";
import PropTypes from "prop-types";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";



export const DatabaseTableGridJSONEditor = ({
  title,
  open,
  value,
  onSave,
  onCancel,
  isViewMode = false,
}) => {
  DatabaseTableGridJSONEditor.propTypes = {
    title: PropTypes.string,
    open: PropTypes.bool.isRequired,
    value: PropTypes.object.isRequired,
    onSave: PropTypes.func.isRequired,
    onCancel: PropTypes.func,
    isViewMode: PropTypes.bool,
  };
  const [jsonValue, setJsonValue] = useState(value);

  const handleClose = (e) => {
    e?.preventDefault?.();
    if (onCancel) onCancel();
  };

  const handleSave = (e) => {
    e.preventDefault();
    try {
      onSave(jsonValue);
    } catch (error) {
      console.error("Error saving JSON:", error);
    }
  };

  // If value changes externally, update internal state
  useEffect(() => {
    setJsonValue(value);
  }, [value]);

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      title={title ? title : "Edit JSON"}
      width={720}
      destroyOnClose
      footer={[
        <Button
          key="cancel"
          onClick={handleClose}
          type="button"
          variant="secondary"
          size="sm"
        >
          {CONSTANTS.STRINGS.DATAGRID_JSON_POPUP_CANCEL_BUTTON}
        </Button>,
        !isViewMode && (
          <Button
            key="save"
            onClick={handleSave}
            type="button"
            size="sm"
          >
            {CONSTANTS.STRINGS.DATAGRID_JSON_POPUP_SAVE_BUTTON}
          </Button>
        ),
      ].filter(Boolean)}
    >
      <CodeEditorField
        code={JSON.stringify(jsonValue, null, 2)}
        setCode={(newValue) => {
          try {
            const parsedValue = JSON.parse(newValue);
            setJsonValue(parsedValue);
          } catch (error) {
            console.error("Invalid JSON:", error);
            // Continue editing even if JSON is invalid
          }
        }}
        language="json"
        height="400px"
      />
    </Modal>
  );
};
