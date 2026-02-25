import { FaPlus } from "react-icons/fa";
import { LuDatabaseZap } from "react-icons/lu";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { useDatabaseTriggersState } from "../../../../logic/contexts/databaseTriggersContext";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export const DatabaseTriggerDrawerList = () => {
  const {
    isLoadingDatabaseTriggers,
    databaseTriggers,
    isFetchingDatabaseTriggers,
  } = useDatabaseTriggersState();
  const routeParam = useParams();
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const _navigateToAddMoreTrigger = () => {
    navigate(
      CONSTANTS.ROUTES.ADD_DATABASE_TRIGGER.path(tenantID, databaseSchemaName)
    );
  };
  return (
    <div className="bg-surface-50 h-[calc(100vh-48px)] overflow-hidden flex flex-col p-3 w-full">
      <Button
        onClick={_navigateToAddMoreTrigger}
        variant="outlined"
        size="middle"
        className="mb-4"
        icon={<PlusOutlined />}
      >
        {CONSTANTS.STRINGS.ADD_TRIGGER_BUTTON_TEXT}
      </Button>

      {/* Trigger List */}

      {isLoadingDatabaseTriggers || isFetchingDatabaseTriggers ? (
        <div role="status" className=" animate-pulse w-full">
          <div className="h-6 bg-surface-200 rounded   mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded   mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded   mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded   mb-2 w-full"></div>
        </div>
      ) : databaseTriggers && databaseTriggers.length > 0 ? (
          <div className="h-full w-full overflow-y-auto pb-10">
          {databaseTriggers.map((databaseTrigger) => {
            const key = `databaseTrigger_${databaseTrigger.databaseTriggerName}_${databaseTrigger.databaseTableName}`;
            const isActive =
              routeParam?.databaseTriggerName ==
                databaseTrigger.databaseTriggerName &&
              routeParam?.databaseTableName ==
                databaseTrigger.databaseTableName;

            return (
              <Link
                to={CONSTANTS.ROUTES.VIEW_DATABASE_TRIGGER_BY_NAME.path(
                  tenantID,
                  databaseSchemaName,
                  databaseTrigger.databaseTableName,
                  databaseTrigger.databaseTriggerName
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
                    <LuDatabaseZap className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <span className={`text-sm truncate ${isActive ? "font-medium" : ""}`}>
                    {`${databaseTrigger.databaseTableName}.${databaseTrigger.databaseTriggerName}`}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
            <div className=" text-muted-foreground dark:text-gray-400">
          <NoEntityUI
            message={CONSTANTS.STRINGS.TRIGGER_DRAWER_LIST_NO_TRIGGER}
          />
        </div>
      )}
    </div>
  );
};
