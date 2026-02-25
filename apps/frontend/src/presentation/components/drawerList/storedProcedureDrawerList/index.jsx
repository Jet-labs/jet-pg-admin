import { FaPlus } from "react-icons/fa";
import { MdSettings } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { useStoredProceduresState } from "../../../../logic/contexts/storedProceduresContext";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export const StoredProcedureDrawerList = () => {
  const {
    isLoadingStoredProcedures,
    storedProcedures,
    isFetchingStoredProcedures,
  } = useStoredProceduresState();
  const routeParam = useParams();
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();

  const _navigateToAddProcedure = () => {
    navigate(
      CONSTANTS.ROUTES.ADD_STORED_PROCEDURE.path(tenantID, databaseSchemaName)
    );
  };

  return (
    <div className="bg-surface-50 h-[calc(100vh-48px)] overflow-hidden flex flex-col p-3 w-full">
      <Button
        onClick={_navigateToAddProcedure}
        variant="outlined"
        size="middle"
        className="mb-4"
        icon={<PlusOutlined />}
      >
        {CONSTANTS.STRINGS.ADD_PROCEDURE_BUTTON_TEXT}
      </Button>

      {isLoadingStoredProcedures || isFetchingStoredProcedures ? (
        <div role="status" className="animate-pulse w-full">
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
        </div>
      ) : storedProcedures && storedProcedures.length > 0 ? (
        <div className="h-full w-full overflow-y-auto pb-10">
          {storedProcedures.map((proc) => {
            const key = `storedProcedure_${proc.procedure_name}`;
            const isActive = routeParam?.procedureName === proc.procedure_name;

            return (
              <Link
                to={CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(
                  tenantID,
                  databaseSchemaName,
                  proc.procedure_name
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
                    <MdSettings className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className={`text-sm truncate ${isActive ? "font-medium" : ""}`}>
                      {proc.procedure_name}
                    </span>
                    <span className="text-xs text-muted-foreground truncate opacity-80">
                      procedure • {proc.language}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
            <div className="text-muted-foreground dark:text-gray-400">
          <NoEntityUI message="No procedures found" />
        </div>
      )}
    </div>
  );
};
