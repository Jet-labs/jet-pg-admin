import { FaPlus } from "react-icons/fa";
import { MdTableView } from "react-icons/md";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { useDatabaseViewsState } from "../../../../logic/contexts/databaseViewsContext";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export const DatabaseViewDrawerList = () => {
  const {
    isLoadingDatabaseViews,
    databaseViews,
    isFetchingDatabaseViews,
  } = useDatabaseViewsState();
  const routeParam = useParams();
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();

  const _navigateToAddView = () => {
    navigate(
      CONSTANTS.ROUTES.ADD_DATABASE_VIEW.path(tenantID, databaseSchemaName)
    );
  };

  return (
    <div className="bg-surface-50 h-[calc(100vh-48px)] overflow-hidden flex flex-col p-3 w-full">
      <Button
        onClick={_navigateToAddView}
        variant="outlined"
        size="middle"
        className="mb-4"
        icon={<PlusOutlined />}
      >
        {CONSTANTS.STRINGS.ADD_VIEW_BUTTON_TEXT}
      </Button>

      {isLoadingDatabaseViews || isFetchingDatabaseViews ? (
        <div role="status" className="animate-pulse w-full">
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
          <div className="h-6 bg-surface-200 rounded mb-2 w-full"></div>
        </div>
      ) : databaseViews && databaseViews.length > 0 ? (
        <div className="h-full w-full overflow-y-auto pb-10">
          {databaseViews.map((view) => {
            const key = `databaseView_${view.view_name}`;
            const isActive = routeParam?.databaseViewName === view.view_name;

            return (
              <Link
                to={CONSTANTS.ROUTES.VIEW_DATABASE_VIEW_BY_NAME.path(
                  tenantID,
                  databaseSchemaName,
                  view.view_name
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
                    <MdTableView className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <span className={`text-sm truncate ${isActive ? "font-medium" : ""}`}>
                    {view.view_name}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
            <div className="text-muted-foreground dark:text-gray-400">
          <NoEntityUI message="No views found in this schema" />
        </div>
      )}
    </div>
  );
};
