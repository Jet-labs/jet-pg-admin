import { FaPlus, FaTable } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { useDatabaseTablesState } from "../../../../logic/contexts/databaseTablesContext";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import { Text } from "../../ui/typography";
import React from "react";
import { PlusOutlined } from "@ant-design/icons";

export const DatabaseTableDrawerList = () => {
  const { isLoadingDatabaseTables, isFetchingDatabaseTables, databaseTables } =
    useDatabaseTablesState();
  const routeParam = useParams();
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();

  const _navigateToAddMoreTable = () => {
    navigate(
      CONSTANTS.ROUTES.ADD_DATABASE_TABLE.path(tenantID, databaseSchemaName)
    );
  };

  return (
    <div className="bg-surface-50 h-[calc(100vh-48px)] overflow-hidden flex flex-col p-3 w-full">
      <Button
        onClick={_navigateToAddMoreTable}
        variant="outlined"
        size="middle"
        className="mb-4"
        icon={<PlusOutlined />}
      >

        {CONSTANTS.STRINGS.ADD_TABLE_BUTTON_TEXT}
      </Button>

      {isLoadingDatabaseTables || isFetchingDatabaseTables ? (
        <div role="status" className="animate-pulse w-full flex-1 overflow-y-auto pr-1 space-y-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-9 bg-surface-100 rounded-md w-full"></div>
          ))}
        </div>
      ) : databaseTables && databaseTables.length > 0 ? (
          <div className="flex-1 w-full overflow-y-auto pr-1 pb-10 space-y-1">
          {databaseTables.map((databaseTable) => {
            const key = `databaseTable_${databaseTable.databaseTableName}`;
            const isActive =
              routeParam?.databaseTableName === databaseTable.databaseTableName;

            return (
              <Link
                to={CONSTANTS.ROUTES.VIEW_DATABASE_TABLE_BY_NAME.path(
                  tenantID,
                  databaseSchemaName,
                  databaseTable.databaseTableName
                )}
                key={key}
                className="block focus:outline-none"
              >
                <div
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${isActive
                    ? "bg-primary/10"
                    : "hover:bg-surface-100/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <FaTable
                    size={14}
                    className={`shrink-0 ${isActive ? "text-primary" : "opacity-60"
                      }`}
                  />
                  <Text
                    className={`truncate ${isActive ? "text-primary font-medium" : "text-inherit"}`}
                    size="sm"
                  >
                    {databaseTable.databaseTableName}
                  </Text>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/60 p-4 text-center">
          <NoEntityUI message={CONSTANTS.STRINGS.TABLE_DRAWER_LIST_NO_TABLE} />
        </div>
      )}
    </div>
  );
};
