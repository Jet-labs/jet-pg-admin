import React, { useState } from "react";
import { Button as AntButton } from "antd";

// Bug fix: ButtonWrapper now forwards refs correctly
export const Button = React.forwardRef((props, ref) => {
  return <AntButton htmlType="button" ref={ref} style={{ boxShadow: 'none' }} {...props} />;
});


