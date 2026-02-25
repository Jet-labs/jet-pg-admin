import { useFormik } from "formik";
import { useParams } from "react-router-dom";
import { CONSTANTS } from "../../../constants";

import { Spinner } from "../ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useCallback } from "react";
import { addTenantRoleAPI } from "../../../data/apis/tenantRole";
import { displayError, displaySuccess } from "../../../utils/notification";
import { TenantPermissionSelectionInput } from "./tenantPermissionSelectionInput";
import { formValidations } from "../../../utils/formValidation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export const TenantRoleAdditionForm = () => {
  const { tenantID } = useParams();
  const queryClient = useQueryClient();
  const { isPending: isAddingTenantRole, mutate: addTenantRole } = useMutation({
    mutationFn: ({ roleTitle, roleDescription, permissionIDs }) =>
      addTenantRoleAPI({
        tenantID,
        data: { roleTitle, roleDescription, permissionIDs },
      }),
    retry: false,
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.TENANT_ROLE_ADDITION_SUCCESS_TOAST);
      queryClient.invalidateQueries([
        CONSTANTS.REACT_QUERY_KEYS.TENANT_ROLES(tenantID),
      ]);
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const addTenantRoleForm = useFormik({
    initialValues: {
      roleTitle: "",
      roleDescription: "",
      permissionIDs: [],
    },
    validationSchema: formValidations.addTenantRoleFormValidationSchema,
    onSubmit: ({ roleTitle, roleDescription, permissionIDs }) => {
      addTenantRole({ roleTitle, roleDescription, permissionIDs });
    },
  });

  const _handleOnRolePermissionsSelectionChange = useCallback(
    (event) => {
      const {
        target: { value },
      } = event;
      console.log({ value });
      addTenantRoleForm.setFieldValue(
        "permissionIDs",
        typeof value === "string" ? value.split(",") : value
      );
    },
    [addTenantRoleForm]
  );

  return (
    <section className="max-w-3xl w-full h-full">
      <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl ">
          {CONSTANTS.STRINGS.TENANT_ROLE_ADDITION_TITLE}
        </h1>
        {addTenantRoleForm && (
          <form
            className="space-y-4 md:space-y-6"
            onSubmit={addTenantRoleForm.handleSubmit}
          >
            <div>
              <label
                htmlFor="roleTitle"
                className="block mb-1 text-sm font-medium text-muted-foreground"
              >
                {
                  CONSTANTS.STRINGS
                    .TENANT_ROLE_ADDITION_FORM_ROLE_NAME_FIELD_LABEL
                }
              </label>
              <Input
                type="text"
                name="roleTitle"
                id="roleTitle"
                placeholder={
                  CONSTANTS.STRINGS
                    .TENANT_ROLE_ADDITION_FORM_ROLE_NAME_FIELD_PLACEHOLDER
                }
                required={true}
                onChange={addTenantRoleForm.handleChange}
                onBlur={addTenantRoleForm.handleBlur}
                value={addTenantRoleForm.values.roleTitle}
              />
            </div>

            <div>
              <label
                htmlFor="roleDescription"
                className="block mb-1 text-sm font-medium text-muted-foreground"
              >
                {
                  CONSTANTS.STRINGS
                    .TENANT_ROLE_ADDITION_FORM_ROLE_DESCRIPTION_FIELD_LABEL
                }
              </label>
              <Input
                type="text"
                name="roleDescription"
                id="roleDescription"
                placeholder={
                  CONSTANTS.STRINGS
                    .TENANT_ROLE_ADDITION_FORM_ROLE_DESCRIPTION_FIELD_PLACEHOLDER
                }
                required={true}
                onChange={addTenantRoleForm.handleChange}
                onBlur={addTenantRoleForm.handleBlur}
                value={addTenantRoleForm.values.roleDescription}
              />
            </div>

            <TenantPermissionSelectionInput
              value={addTenantRoleForm.values.permissionIDs}
              onChange={_handleOnRolePermissionsSelectionChange}
            />

            <div className="flex flex-row justify-end items-center w-full">
              <Button
                htmlType="submit"
                loading={isAddingTenantRole}
                disabled={isAddingTenantRole}
              >
                {CONSTANTS.STRINGS.TENANT_ROLE_ADDITION_FORM_SUBMIT_BUTTON}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
