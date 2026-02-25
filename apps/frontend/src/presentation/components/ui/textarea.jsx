import React from "react";
import PropTypes from "prop-types";
import { Input } from "antd";

const { TextArea: AntTextArea } = Input;

const Textarea = React.forwardRef(({ className, error, ...props }, ref) => {
  return (
    <AntTextArea
      className={className}
      ref={ref}
      status={error ? "error" : ""}
      size="middle"
      autoSize={{ minRows: 3 }}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

Textarea.propTypes = {
  className: PropTypes.string,
  error: PropTypes.bool,
};

export { Textarea };
