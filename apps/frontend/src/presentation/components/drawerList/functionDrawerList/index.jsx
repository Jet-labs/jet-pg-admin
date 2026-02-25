import { FaPlus } from "react-icons/fa";
import { TbMathFunction } from "react-icons/tb";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { useFunctionsState } from "../../../../logic/contexts/functionsContext";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export const FunctionDrawerList = () => {
  const {
    isLoadingFunctions,
    functions,
    isFetchingFunctions,
  } = useFunctionsState();
  const routeParam = useParams();
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();

  const _navigateToAddFunction = () => {
    navigate(
      CONSTANTS.ROUTES.ADD_FUNCTION.path(tenantID, databaseSchemaName)
    );
  };

  return (
    <div className="bg-surface-50 h-[calc(100vh-48px)] overflow-hidden flex flex-col p-3 w-full">
      <Button
        onClick={_navigateToAddFunction}
        variant="outlined"
        size="middle"
        className="mb-4"
        icon={<PlusOutlined />}
      >
        {CONSTANTS.STRINGS.ADD_FUNCTION_BUTTON_TEXT}
      </Button>

      {isLoadingFunctions || isFetchingFunctions ? (
        <div role="status" className="animate-pulse w-full">
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
        </div>
      ) : functions && functions.length > 0 ? (
        <div className="h-full w-full overflow-y-auto pb-10">
          {functions.map((func) => {
            const key = `function_${func.function_name}`;
            const isActive = routeParam?.functionName === func.function_name;

            return (
              <Link
                to={CONSTANTS.ROUTES.VIEW_FUNCTION_BY_NAME.path(
                  tenantID,
                  databaseSchemaName,
                  func.function_name
                )}
                key={key}
                className="focus:outline-none block w-full mb-1"
              >
                <div
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors duration-200 ${isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-surface-100 hover:text-foreground"
                  }`}
                >
                  <div className="flex items-center justify-center">
                    <TbMathFunction className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className={`text-sm truncate ${isActive ? "font-medium" : ""}`}>
                      {func.function_name}
                    </span>
                    <span className="text-xs text-muted-foreground truncate opacity-80">
                      → {func.return_type}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
            <div className="text-muted-foreground dark:text-gray-400">
          <NoEntityUI message="No functions found" />
        </div>
      )}
    </div>
  );
};
