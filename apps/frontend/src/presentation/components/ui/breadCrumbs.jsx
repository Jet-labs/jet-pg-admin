import React from "react";
import { Breadcrumb, Typography } from "antd";
import { Link, useLocation } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";

const { Text } = Typography;

export const Breadcrumbs = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const segments = pathname.split("/").filter(Boolean);

  const items = [
    {
      href: '',
      title: 'Home',
    },
    ...segments.map((segment, index) => {
      const url = `/${segments.slice(0, index + 1).join("/")}`;
      const isLast = index === segments.length - 1;
      const displayText =
        segment.length > 8 ? segment.slice(0, 8) + "..." : segment;

      return {
        title: isLast ?
          segment
          : (
            <Link
              to={url}

            >
              {displayText}
            </Link>
        ),
      };
    }),
  ];

  return (
    <Breadcrumb items={items} />
  );
};
