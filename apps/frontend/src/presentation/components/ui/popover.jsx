import React from "react";
import PropTypes from "prop-types";
import { Popover as AntPopover } from "antd";

const Popover = ({
  content,
  title,
  trigger,
  placement,
  open,
  onOpenChange,
  children,
  className,
  ...props
}) => {
  return (
    <AntPopover
      content={content}
      title={title}
      trigger={trigger}
      placement={placement}
      open={open}
      onOpenChange={onOpenChange}
      className={className}
      {...props}
    >
      {children}
    </AntPopover>
  );
};

Popover.propTypes = {
  content: PropTypes.node,
  title: PropTypes.node,
  trigger: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  placement: PropTypes.string,
  open: PropTypes.bool,
  onOpenChange: PropTypes.func,
  children: PropTypes.node,
  className: PropTypes.string,
};

export { Popover };
