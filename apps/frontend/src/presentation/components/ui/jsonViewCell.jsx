import PropTypes from "prop-types";
import React, { useState, useCallback } from "react";
import { Typography, Flex } from "antd";
import { DatabaseTableGridJSONEditor } from "../databaseTableComponents/databaseTableGridJSONEditor";

const { Text } = Typography;

export const JSONViewCell = ({ params }) => {
  const [isPopupOpen, setIsPopupOpen] = useState(true);

  const handleCancel = useCallback(() => {
    params.api.stopCellEditMode({
      id: params.id,
      field: params.field,
      ignoreModifications: true,
    });
    setIsPopupOpen(false);
  }, [params.api, params.id, params.field]);

  return (
    <>
      <Flex
        align="center"
        style={{
          width: "100%",
          height: "100%",
          paddingLeft: 8,
          fontStyle: "italic",
          color: "grey",
        }}
      >
        <Text type="secondary" italic style={{ fontSize: 12 }}>
          Viewing JSON...
        </Text>
      </Flex>
      <DatabaseTableGridJSONEditor
        title={`View "${params.field}"`}
        isViewMode={true}
        open={isPopupOpen}
        value={params.value}
        onSave={handleCancel}
        onCancel={handleCancel}
      />
    </>
  );
};

JSONViewCell.propTypes = {
  params: PropTypes.object.isRequired,
};
