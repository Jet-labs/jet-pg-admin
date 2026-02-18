import React from "react";
import PropTypes from "prop-types";
import { Drawer as AntDrawer } from "antd";

const Drawer = ({
  open,
  onClose,
  title,
  placement = "right",
  width,
  maskClosable,
  destroyOnClose,
  styles,
  children,
  className,
  ...props
}) => {
  return (
    <AntDrawer
      open={open}
      onClose={onClose}
      title={title}
      placement={placement}
      width={width}
      maskClosable={maskClosable}
      destroyOnClose={destroyOnClose}
      styles={styles}
      className={className}
      {...props}
    >
      {children}
    </AntDrawer>
  );
};

Drawer.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  title: PropTypes.node,
  placement: PropTypes.oneOf(["top", "right", "bottom", "left"]),
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  maskClosable: PropTypes.bool,
  destroyOnClose: PropTypes.bool,
  styles: PropTypes.object,
  children: PropTypes.node,
  className: PropTypes.string,
};

export { Drawer };
