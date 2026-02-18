import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { useUserManagementState } from "../../../logic/contexts/userManagementContext";
import { NoEntityUI } from "../ui/noEntityUI";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { DataTable } from "../ui/dataTable";

export const TenantUsersList = () => {
  const { tenantUsers, isLoadingTenantUsers, isFetchingTenantUsers } =
    useUserManagementState();
  const navigate = useNavigate();
  const { tenantID } = useParams();
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 20,
  });
  const [sorting, setSorting] = useState([]);

  const columns = useMemo(() => [
    {
      accessorKey: "email",
      header: "Email",
      size: 200, 
    },
    {
      accessorKey: "firebaseID",
      header: "Firebase ID",
      size: 200,
    },
    {
      accessorKey: "firstName",
      header: "First Name",
      size: 150,
    },
    {
      accessorKey: "isTenantAdmin",
      header: "Membership",
      size: 150,
      cell: (info) => (
        <>
          {info.getValue() ? (
            <span className="p-1 border-green-300 bg-green-100 border rounded text-green-700 text-xs font-semibold">
              Admin
            </span>
          ) : (
            <span className="p-1 border-orange-300 border bg-orange-100 rounded text-orange-700 text-xs font-semibold">
              Member
            </span>
          )}
        </>
      ),
    },
    {
      accessorKey: "roles",
      header: "Roles",
      size: 300,
      cell: (info) => {
        const roles = info.getValue();
        if (Array.isArray(roles)) {
          return roles.map((role) => role.roleTitle).join(", ");
        }
        return "";
      },
    },
  ], []);

  const _handleRowClick = (user) => {
    navigate(
      CONSTANTS.ROUTES.UPDATE_TENANT_USER_BY_ID.path(tenantID, user.userID)
    );
  };

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingTenantUsers}
      isFetching={isFetchingTenantUsers}
    >
      {tenantUsers?.users ? (
        <div className="border border-slate-200 rounded mt-4 flex flex-col w-2/3 sm:w-full md:w-full lg:w-2/3 flex-grow min-h-0 overflow-hidden justify-between items-stretch text-sm font-medium">
          <DataTable
            data={tenantUsers.users || []}
            columns={columns}
            isLoading={isLoadingTenantUsers}
            pagination={pagination}
            onPaginationChange={setPagination}
            rowCount={tenantUsers.users?.length || 0}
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

