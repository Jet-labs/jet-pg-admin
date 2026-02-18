import React from "react";
import PropTypes from "prop-types";
import { Modal as AntModal } from "antd";

const Modal = ({
  open,
  onCancel,
  title,
  footer,
  width,
  destroyOnClose,
  styles,
  children,
  className,
  maskClosable,
  ...props
}) => {
  return (
    <AntModal
      open={open}
      onCancel={onCancel}
      title={title}
      footer={footer}
      width={width}
      destroyOnClose={destroyOnClose}
      styles={styles}
      className={className}
      maskClosable={maskClosable}
      {...props}
    >
      {children}
    </AntModal>
  );
};

Modal.propTypes = {
  open: PropTypes.bool,
  onCancel: PropTypes.func,
  title: PropTypes.node,
  footer: PropTypes.node,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  destroyOnClose: PropTypes.bool,
  styles: PropTypes.object,
  children: PropTypes.node,
  className: PropTypes.string,
  maskClosable: PropTypes.bool,
};

export { Modal };
