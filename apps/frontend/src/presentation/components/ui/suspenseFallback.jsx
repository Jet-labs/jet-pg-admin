import React from "react";
import { Spinner } from "./spinner";

export const SuspenseFallback = () => {
  return (
    <div className="h-screen w-screen bg-white flex flex-col justify-center items-center">
      <Spinner size="large" />
    </div>
  );
};
