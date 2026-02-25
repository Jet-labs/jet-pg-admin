import { Link, useLocation, useParams } from "react-router-dom";
import React, { useMemo } from "react";
import { FaDatabase } from "react-icons/fa";
import { VscGithubAction } from "react-icons/vsc";
import { MdTableView, MdFunctions } from "react-icons/md";
import { TbMathFunction } from "react-icons/tb";
import { CONSTANTS } from "../../../../constants";
import { Text } from "../../ui/typography";

export const DatabaseSchemaDrawerList = () => {
  const location = useLocation();
  const { databaseSchemaName, tenantID } = useParams();

  const drawerList = useMemo(() => {
    return [
      {
        text: "Tables",
        icon: <FaDatabase size={18} />,
        to: CONSTANTS.ROUTES.VIEW_DATABASE_TABLES.path(tenantID, databaseSchemaName),
      },
      {
        text: "Views",
        icon: <MdTableView size={18} />,
        to: CONSTANTS.ROUTES.VIEW_DATABASE_VIEWS.path(tenantID, databaseSchemaName),
      },
      {
        text: "Functions",
        icon: <TbMathFunction size={18} />,
        to: CONSTANTS.ROUTES.VIEW_FUNCTIONS.path(tenantID, databaseSchemaName),
      },
      {
        text: "Procedures",
        icon: <MdFunctions size={18} />,
        to: CONSTANTS.ROUTES.VIEW_STORED_PROCEDURES.path(tenantID, databaseSchemaName),
      },
      {
        text: "Triggers",
        icon: <VscGithubAction size={18} />,
        to: CONSTANTS.ROUTES.VIEW_DATABASE_TRIGGERS.path(tenantID, databaseSchemaName),
      },
    ];
  }, [tenantID, databaseSchemaName]);

  return (
    <aside
      id="logo-sidebar"
      className="h-[calc(100vh-50px)] w-24 flex-shrink-0 overflow-y-auto bg-surface-50 border-r border-border/50 transition-all custom-scrollbar"
      aria-label="Sidebar"
    >
      <div className="flex flex-col gap-1 p-2 w-full h-full">
        {drawerList?.map((item) => {
          const isCurrentPage = location.pathname.includes(item.to);

          return (
            <Link to={item.to} key={item.text} className="focus:outline-none block w-full">
              <div
                className={`group flex flex-col items-center justify-center w-full rounded-md py-3 transition-colors duration-200 ${
                  isCurrentPage
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-surface-100/80 hover:text-foreground"
                }`}
              >
                <div
                  className={`flex flex-col items-center justify-center mb-1 max-h-min max-w-min mx-auto transition-transform duration-200 ${!isCurrentPage ? "group-hover:scale-110" : "scale-105"
                  }`}
                >
                  {item.icon}
                </div>
                <Text
                  size="sm"
                  className={`text-[10px] font-medium tracking-wide text-center leading-tight ${isCurrentPage ? "text-primary" : "text-inherit"
                    }`}
                >
                  {item.text}
                </Text>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
};
