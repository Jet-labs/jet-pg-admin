import React from "react";
import PropTypes from "prop-types";
import { Typography } from "antd";

const { Title, Text: AntText, Paragraph } = Typography;

const levelMap = {
  h1: 1,
  h2: 2,
  h3: 3,
  h4: 4,
};

const Heading = ({ size = "h2", className, children, ...props }) => {
  const level = levelMap[size] || 2;
  return (
    <Title level={level} className={className} style={{ margin: 0 }} {...props}>
      {children}
    </Title>
  );
};

Heading.propTypes = {
  size: PropTypes.oneOf(["h1", "h2", "h3", "h4"]),
  className: PropTypes.string,
  children: PropTypes.node,
};

const Text = ({ className, size, weight, muted, children, ...props }) => {
  return (
    <Paragraph
      className={className}
      type={muted ? "secondary" : undefined}
      strong={weight === "bold" || weight === "medium"}
      style={{
        fontSize: size === "sm" ? 12 : size === "lg" ? 16 : 14,
        margin: 0,
      }}
      {...props}
    >
      {children}
    </Paragraph>
  );
};

Text.propTypes = {
  className: PropTypes.string,
  size: PropTypes.oneOf(["sm", "default", "lg"]),
  weight: PropTypes.oneOf(["normal", "medium", "bold"]),
  muted: PropTypes.bool,
  children: PropTypes.node,
};

const Code = ({ className, children, ...props }) => (
  <AntText code className={className} {...props}>
    {children}
  </AntText>
);

Code.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
};

export { Heading, Text, Code };
