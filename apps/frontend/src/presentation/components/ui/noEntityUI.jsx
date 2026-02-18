import React from "react";
import PropTypes from "prop-types";
import { Empty } from "antd";

export const NoEntityUI = ({ message }) => {
  return (
    <div className="bg-transparent p-5 py-2 w-full flex flex-col items-center rounded justify-center opacity-50">
      <Empty description={message} imageStyle={{ height: 48 }} />
    </div>
  );
};

NoEntityUI.propTypes = {
  message: PropTypes.string.isRequired,
};
