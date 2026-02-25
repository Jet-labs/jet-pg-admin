import React from "react";
import PropTypes from "prop-types";
import { Button, Flex } from "antd";
import { CloseOutlined } from "@ant-design/icons";

/**
 * Helper component to wrap the editor input and add a cancel button.
 */
export const EditCellWrapper = React.memo(({ children, params }) => {
  const handleCancel = (event) => {
    event.stopPropagation();
    params.api.stopCellEditMode({
      id: params.id,
      field: params.field,
      ignoreModifications: true,
    });
  };

  return (
    <Flex align="center" style={{ width: "100%", height: "100%" }} gap={4}>
      <div style={{ flexGrow: 1, height: "100%" }}>{children}</div>
      <Button
        type="text"
        size="small"
        icon={<CloseOutlined style={{ fontSize: 10 }} />}
        onClick={handleCancel}
        tabIndex={-1}
        aria-label="cancel editing"
      />
    </Flex>
  );
});

EditCellWrapper.displayName = "EditCellWrapper";

EditCellWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  params: PropTypes.object.isRequired,
};
