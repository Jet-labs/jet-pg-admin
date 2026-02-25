import React from "react";
import { Outlet } from "react-router-dom";

export const RootLayout = () => {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Outlet />
    </div>
  );
};
