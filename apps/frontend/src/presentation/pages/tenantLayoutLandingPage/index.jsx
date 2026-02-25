import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import moment from "moment";
import { useState } from "react";
import { FaDatabase, FaStoreAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { getUserTenantByIDAPI } from "../../../data/apis/tenant";
import { TenantLogo } from "../../components/tenantComponents/tenantLogo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";

import { NoEntityUI } from "../../components/ui/noEntityUI";

import rolesLogo from "../../../assets/roles_logo.png";
import schemaLogo from "../../../assets/schema_logo.png";
import tableLogo from "../../../assets/table_logo.png";
import usersLogo from "../../../assets/users_logo.png";
import { ReactQueryLoadingErrorWrapper } from "../../components/ui/reactQueryLoadingErrorWrapper";

const TenantLayoutLandingPage = () => {
  const { tenantID } = useParams();
  const navigate = useNavigate();
  const [isUrlVisible, setIsUrlVisible] = useState(false);

  const {
    isLoading: isLoadingTenant,
    data: tenant,
    error: tenantError,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.TENANTS, tenantID],
    queryFn: () => getUserTenantByIDAPI({ tenantID }),
    retry: 0,
  });

  const tenantCards = [
    {
      title: "Users",
      // icon: <img src={usersLogo} alt="Users" className="w-8 h-8" />,
      count: tenant?.relationships?.length || 0,
      description: "Manage tenant users and permissions",
      action: () => navigate(CONSTANTS.ROUTES.VIEW_TENANT_USERS.path(tenantID)),
    },
    {
      title: "Database Schemas",
      // icon: <img src={schemaLogo} alt="Database Schemas" className="w-8 h-8" />,
      count: tenant?.tenantDatabaseSchemasCount || 0,
      description: "View and manage database schemas",
      action: () =>
        navigate(CONSTANTS.ROUTES.VIEW_SCHEMA.path(tenantID, "public")),
    },
    {
      title: "Database Tables",
      // icon: <img src={tableLogo} alt="Database Tables" className="w-8 h-8" />,
      count: tenant?.tenantDatabaseTablesCount || 0,
      description: "View and manage database tables",
      action: () =>
        navigate(
          CONSTANTS.ROUTES.VIEW_DATABASE_TABLES.path(tenantID, "public")
        ),
    },
    {
      title: "Roles",
      // icon: <img src={rolesLogo} alt="Roles" className="w-8 h-8" />,
      count: tenant?.tenantRolesCount || 0,
      description: "Configure user roles and permissions",
      action: () => navigate(CONSTANTS.ROUTES.VIEW_TENANT_ROLES.path(tenantID)),
    },
  ];

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingTenant}
      error={tenantError}
    >
      {tenant ? (
        <div className="bg-surface-50 h-full w-full overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Header Section */}
            <div className="flex items-center justify-between  pt-2">
              <div className="flex items-center">
                {tenant.tenantLogoURL ? (
                  <TenantLogo
                    src={tenant.tenantLogoURL}
                    alt="Tenant Logo"
                    className="w-16 h-16 rounded shadow-sm"
                  />
                ) : (
                  <div className="w-16 h-16 rounded bg-surface-100 border border-border flex items-center justify-center text-muted-foreground shadow-sm">
                    <FaStoreAlt className="w-8 h-8" />
                  </div>
                )}
                <div className="ml-5">
                  <h1 className="text-2xl font-bold text-foreground tracking-tight">
                    {tenant.tenantTitle}
                  </h1>
                  <p className="text-muted-foreground text-sm mt-1">
                    Created {moment(tenant.createdAt).format("MMMM D, YYYY")}
                  </p>
                </div>
              </div>
            </div>

            {/* DB Connection */}
            <Card bordered={true}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold flex items-center">
                  <FaDatabase className="mr-2 text-primary" />
                  Database Connection
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                {tenant.tenantDBURL ? (
                  <>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-muted-foreground mr-2">Database URL</span>
                      <span
                        className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsUrlVisible(prev => !prev);
                        }}
                      >
                        {isUrlVisible ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                        {isUrlVisible ? "Hide" : "Show"}
                      </span>
                    </div>
                    <div className="bg-surface-50 p-2 rounded border border-border text-[10px] font-mono whitespace-nowrap overflow-hidden text-ellipsis">
                      {isUrlVisible ? tenant.tenantDBURL : "••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••"}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center py-2">
                    <span className="text-muted-foreground text-sm">
                      {CONSTANTS.STRINGS.NO_DATABASE_URL}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tenantCards.map((card, index) => (
                <Card
                  key={index}
                  bordered={true}
                  className="cursor-pointer hover:border-primary hover:shadow-md transition-all group"
                  onClick={card.action}
                >

                  <CardContent className="flex flex-row justify-between items-center">
                    <div className="flex flex-col">
                      <CardTitle className="text-base mb-1">{card.title}</CardTitle>
                      <CardDescription>{card.description}</CardDescription>
                    </div>
                    <span className="text-2xl font-bold text-foreground">
                      {card.count}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <NoEntityUI />
      )}
    </ReactQueryLoadingErrorWrapper>
  );
};

export default TenantLayoutLandingPage;
