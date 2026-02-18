import React from "react";
import { Link } from "react-router-dom";
import { Avatar } from "antd";
import { CONSTANTS } from "../../../constants";
import { useAuthState } from "../../../logic/contexts/authContext";

export const UserAvatar = () => {
  const { user } = useAuthState();

  const initials = user
    ? String(user.email).charAt(0).toUpperCase() +
    String(user.email).charAt(1).toUpperCase()
    : "US";

  return (
    <Link to={CONSTANTS.ROUTES.ACCOUNT.path()}>
      <Avatar
        size="small"
        style={{
          backgroundColor: "#f1f5f9",
          color: "#475569",
          fontWeight: 600,
          border: "2px solid #475569",
          cursor: "pointer",
        }}
      >
        {initials}
      </Avatar>
    </Link>
  );
};
