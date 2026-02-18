import React from "react";
import PropTypes from "prop-types";
import { Spinner } from "./spinner";
import { ErrorDisplay } from "./errorDisplay";

export const ReactQueryLoadingErrorWrapper = ({
  isLoading,
  error,
  loadingContainerClass,
  children,
}) => {
  return isLoading ? (
    <div
      className={`h-full w-full flex justify-center items-center ${loadingContainerClass || ""}`}
    >
      <Spinner size="small" />
    </div>
  ) : error ? (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <ErrorDisplay error={error || "Something went wrong"} />
    </div>
  ) : (
    children
  );
};

ReactQueryLoadingErrorWrapper.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  error: PropTypes.object,
  children: PropTypes.node.isRequired,
  loadingContainerClass: PropTypes.string,
};
