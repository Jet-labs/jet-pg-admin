import React from "react";
import PropTypes from "prop-types";
import { Card as AntCard, Typography } from "antd";

const { Title, Text, Paragraph } = Typography;

const Card = React.forwardRef(({ className, children, ...props }, ref) => (
  <AntCard className={className} ref={ref} size="small" {...props}>
    {children}
  </AntCard>
));
Card.displayName = "Card";

const CardHeader = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={`flex flex-col space-y-1.5 ${className || ""}`} {...props}>
    {children}
  </div>
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef(({ className, children, ...props }, ref) => (
  <Title level={5} ref={ref} className={className} style={{ margin: 0 }} {...props}>
    {children}
  </Title>
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef(({ className, children, ...props }, ref) => (
  <Text type="secondary" ref={ref} className={className} style={{ fontSize: 12 }} {...props}>
    {children}
  </Text>
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={className} {...props}>
    {children}
  </div>
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef(({ className, children, ...props }, ref) => (
  <div ref={ref} className={`flex items-center pt-2 ${className || ""}`} {...props}>
    {children}
  </div>
));
CardFooter.displayName = "CardFooter";

Card.propTypes = { className: PropTypes.string };
CardHeader.propTypes = { className: PropTypes.string };
CardTitle.propTypes = { className: PropTypes.string };
CardDescription.propTypes = { className: PropTypes.string };
CardContent.propTypes = { className: PropTypes.string };
CardFooter.propTypes = { className: PropTypes.string };

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
