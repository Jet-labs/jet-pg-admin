import { Checkbox } from "../ui/checkbox";
import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { CONSTANTS } from "../../../constants";
import { TenantRoleSelectionInput } from "./tenantRoleSelectionInput";
import PropTypes from "prop-types";
import { Button } from "../ui/button";

export const TenantRoleSelectionDialog = ({
  tenantID,
  isUserTenantAdmin,
  initialSelectedTenantRoles = [],
  isTenantRoleSelectDialogOpen,
  handleCloseTenantRoleSelectDialog,
  handleSubmitTenantRoleSelectDialog,
  isAdminSelectionEnabled = true,
}) => {
  TenantRoleSelectionDialog.propTypes = {
    tenantID: PropTypes.number.isRequired,
    isUserTenantAdmin: PropTypes.bool.isRequired,
    initialSelectedTenantRoles: PropTypes.array,
    isTenantRoleSelectDialogOpen: PropTypes.bool.isRequired,
    handleCloseTenantRoleSelectDialog: PropTypes.func.isRequired,
    handleSubmitTenantRoleSelectDialog: PropTypes.func.isRequired,
    isAdminSelectionEnabled: PropTypes.bool,
  };
  const [selectedTenantRoleIDs, setSelectedTenantRoleIDs] = useState(
    initialSelectedTenantRoles
  );

  const [userTenantRelationship, setUserTenantRelationship] = useState(
    isUserTenantAdmin
      ? CONSTANTS.ROLES.PRIMARY.ADMIN.value
      : CONSTANTS.ROLES.PRIMARY.MEMBER.value
  );

  // Render nothing if the menu is not open
  if (!isTenantRoleSelectDialogOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded bg-card shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b p-2 pl-4">
          <h2 className="text-lg font-medium text-foreground">
            {CONSTANTS.STRINGS.TENANT_ROLE_SELECTION_TITLE}
          </h2>
          <Button
            onClick={handleCloseTenantRoleSelectDialog}
            variant="ghost"
            size="icon"
            className="rounded p-1 font-thin text-foreground hover:text-primary bg-card outline-none focus:outline-none border-0"
          >
            <FaTimes className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 gap-2">
            {isAdminSelectionEnabled && (
              <div className="w-full flex flex-col bg-surface-200 justify-start items-start gap-2 p-2 border-border rounded">
                <div className="w-full flex flex-row justify-start items-center gap-2">
                  <Checkbox
                    checked={
                      userTenantRelationship ==
                      CONSTANTS.ROLES.PRIMARY.ADMIN.value
                    }
                    onChange={(e) => {
                      setUserTenantRelationship(
                        e.target.checked
                          ? CONSTANTS.ROLES.PRIMARY.ADMIN.value
                          : CONSTANTS.ROLES.PRIMARY.MEMBER.value
                      );
                    }}
                  />
                  <span className="text-sm font-medium mr-2 text-foreground">
                    {CONSTANTS.STRINGS.TENANT_ROLE_SELECTION_MEMBERSHIP_LABEL}
                  </span>
                </div>
                <span className="text-xs font-normal text-foreground">
                  {CONSTANTS.STRINGS.TENANT_ROLE_SELECTION_MEMBERSHIP_INFO}
                </span>
              </div>
            )}
            {userTenantRelationship == CONSTANTS.ROLES.PRIMARY.MEMBER.value && (
              <TenantRoleSelectionInput
                tenantID={tenantID}
                selectedTenantRoleIDs={selectedTenantRoleIDs}
                setSelectedTenantRoleIDs={setSelectedTenantRoleIDs}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 pt-0 flex flex-row justify-stretch items-center w-full">
          <Button
            onClick={() => {
              handleSubmitTenantRoleSelectDialog({
                roleIDs: selectedTenantRoleIDs,
                userTenantRelationship,
              });
            }}
            variant="outline-primary"
            fullWidth={true}
          >
            {CONSTANTS.STRINGS.TENANT_ROLE_SELECTION_SUBMIT}
          </Button>
        </div>
      </div>
    </div>
  );
};

