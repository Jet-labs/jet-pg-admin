import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { useRoleManagementState } from "../../../logic/contexts/roleManagementContext";
import { NoEntityUI } from "../ui/noEntityUI";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { DataTable } from "../ui/dataTable";

export const TenantRolesList = () => {
  const { tenantRoles, isLoadingTenantRoles, isFetchingTenantRoles } =
    useRoleManagementState();
  const navigate = useNavigate();
  const { tenantID } = useParams();
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 20,
  });
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(() => [
    {
      accessorKey: "roleTitle",
      header: "Role Name",
      size: 200,
    },
    {
      accessorKey: "roleDescription",
      header: "Role Description",
      size: 300,
    },
    {
      accessorKey: "tenantID",
      header: "Role type",
      size: 150,
      cell: (info) => {
        return info.getValue() ? (
          <span className="p-1 border-orange-300 border bg-orange-100 rounded text-orange-700 text-xs font-semibold">
            Custom role
          </span>
        ) : (
            <span className="p-1 border-primary/70 border bg-primary/5 rounded text-primary/70 text-xs font-semibold">
            Global role
          </span>
        );
      },
    },
  ], []);

  const _handleRowClick = (role) => {
    navigate(
      CONSTANTS.ROUTES.UPDATE_TENANT_ROLE_BY_ID.path(tenantID, role.roleID)
    );
  };

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingTenantRoles}
      isFetching={isFetchingTenantRoles}
    >
      {tenantRoles?.roles ? (
        <div className="w-2/3 sm:w-full md:w-full lg:w-2/3 flex flex-col border border-slate-200 mt-4 rounded flex-grow min-h-0 overflow-hidden justify-between items-stretch text-sm font-medium text-slate-700">
          <DataTable
            data={tenantRoles.roles || []}
            columns={columns}
            isLoading={isLoadingTenantRoles}
            pagination={pagination}
            onPaginationChange={setPagination}
            rowCount={tenantRoles.roles?.length || 0}
            sorting={sorting}
            onSortingChange={setSorting}
            onRowClick={_handleRowClick}
            className="flex-grow min-h-0 border-0"
          />
        </div>
      ) : (
        <div className="!w-full !p-2">
          <NoEntityUI message={CONSTANTS.ERROR_CODES.SERVER_ERROR.message} />
        </div>
      )}
    </ReactQueryLoadingErrorWrapper>
  );
};

