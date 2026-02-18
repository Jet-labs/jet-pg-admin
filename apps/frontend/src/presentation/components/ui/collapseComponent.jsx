import React, { useState } from "react";
import PropTypes from "prop-types";
import { Collapse as AntCollapse } from "antd";
import { CONSTANTS } from "../../../constants";

export const CollapseComponent = ({
  showButtonText,
  hideButtonText,
  containerClass,
  content,
}) => {
  const items = [
    {
      key: "1",
      label: (
        showButtonText || CONSTANTS.STRINGS.SHOW_QUERY_META_CONTENT_BUTTON_TEXT
      ),
      children: content(),
    },
  ];

  return (
    <div className={`flex flex-col justify-start items-stretch ${containerClass || ""}`}>
      <AntCollapse
        items={items}
        ghost
        size="small"
        expandIconPosition="start"
      />
    </div>
  );
};

CollapseComponent.propTypes = {
  showButtonText: PropTypes.string,
  hideButtonText: PropTypes.string,
  containerClass: PropTypes.string,
  content: PropTypes.func.isRequired,
};
