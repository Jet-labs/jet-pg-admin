import { Spinner } from "../ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdDeleteOutline } from "react-icons/md";
import { CONSTANTS } from "../../../constants";
import {
    deleteTenantRoleByIDAPI
} from "../../../data/apis/tenantRole";
import { useGlobalUI } from "../../../logic/contexts/globalUIContext";
import { displayError, displaySuccess } from "../../../utils/notification";
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import React from "react";
import { Button } from "../ui/button";
export const TenantRoleDeletionForm = ({ tenantID, tenantRoleID }) => {
  TenantRoleDeletionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    tenantRoleID: PropTypes.number.isRequired,
  };
  const navigate = useNavigate();
  const { showConfirmation } = useGlobalUI();
  const queryClient = useQueryClient();
  const { isPending: isDeletingTenantRole, mutate: deleteTenantRole } =
    useMutation({
      mutationFn: () => {
        return deleteTenantRoleByIDAPI({
          tenantID,
          tenantRoleID,
        });
      },
      retry: false,
      onSuccess: () => {
        displaySuccess(CONSTANTS.STRINGS.TENANT_ROLE_DELETION_SUCCESS);
        queryClient.invalidateQueries([
          CONSTANTS.REACT_QUERY_KEYS.TENANT_ROLES(tenantID),
          tenantRoleID,
        ]);
        navigate(-1);
      },
      onError: (error) => {
        displayError(error);
      },
    });

  const _handleDeleteTenantRole = async () => {
    await showConfirmation({
      title: CONSTANTS.STRINGS.TENANT_ROLE_DELETION_DIALOG_TITLE,
      message: CONSTANTS.STRINGS.TENANT_ROLE_DELETION_DIALOG_MESSAGE,
      confirmText: "Delete",
      cancelText: "Cancel",
    });
    deleteTenantRole();
  };

  return (
    <>
      <Button
        onClick={_handleDeleteTenantRole}
        disabled={isDeletingTenantRole}
        type="button"
        variant="danger-soft"
        loading={isDeletingTenantRole}
        className="mr-2"
        size="sm"
      >
        <MdDeleteOutline className="text-xl text-red-600 hover:text-red-700" />
      </Button>
    </>
  );
};
