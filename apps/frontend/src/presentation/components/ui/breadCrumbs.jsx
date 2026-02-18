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
      title: (
        <Link to="/">
          <HomeOutlined style={{ fontSize: 11 }} />
        </Link>
      ),
    },
    ...segments.map((segment, index) => {
      const url = `/${segments.slice(0, index + 1).join("/")}`;
      const isLast = index === segments.length - 1;
      const displayText =
        segment.length > 8 ? segment.slice(0, 8) + "..." : segment;

      return {
        title: isLast ? (
          <Text style={{ fontSize: 11 }}>{segment}</Text>
        ) : (
            <Link
              to={url}
              style={{ fontSize: 11 }}
            >
              {displayText}
            </Link>
        ),
      };
    }),
  ];

  return (
    <div className="bg-slate-100 p-1 rounded mx-3">
      <Breadcrumb items={items} style={{ fontSize: 11 }} />
    </div>
  );
};
