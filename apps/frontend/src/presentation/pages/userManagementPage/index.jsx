import React, { useState } from "react";
import { TenantUserAdditionForm } from "../../components/tenantUsersComponents/tenantUserAdditionForm";
import { TenantUsersList } from "../../components/tenantUsersComponents/tenantUsersList";
import { CONSTANTS } from "../../../constants";
import { MdOutlinePersonAddAlt } from "react-icons/md";
import { useParams } from "react-router-dom";
import { Button } from "../../components/ui/button";
const UserManagementPage = () => {
  const { tenantID } = useParams();
  const [isAddTenantUserDialogOpen, setIsAddTenantUserDialogOpen] =
    useState(false);
  const _handleOpenAddTenantUserDialog = () => {
    setIsAddTenantUserDialogOpen(true);
  };
  const _handleCloseAddTenantUserDialog = () => {
    setIsAddTenantUserDialogOpen(false);
  };
  return (
    <div className="flex flex-col justify-start items-center w-full h-full ">
      <div className="flex flex-row items-center justify-between py-3 w-2/3 sm:w-full md:w-full lg:w-2/3">
        <h1 className="text-xl font-bold text-foreground">
          {CONSTANTS.STRINGS.TENANT_USER_MANAGEMENT_TITLE}
        </h1>
        <Button
          onClick={_handleOpenAddTenantUserDialog}
          variant="soft"
          size="sm"
        >
          <MdOutlinePersonAddAlt className="!text-base !me-2" />
          {CONSTANTS.STRINGS.TENANT_USER_MANAGEMENT_ADD_MEMBER_BUTTON}
        </Button>
      </div>
      <TenantUserAdditionForm
        tenantID={tenantID}
        onClose={_handleCloseAddTenantUserDialog}
        open={isAddTenantUserDialogOpen}
      />
      <div className="w-full flex flex-col justify-center items-center">
        <TenantUsersList />
      </div>
    </div>
  );
};

export default UserManagementPage;
