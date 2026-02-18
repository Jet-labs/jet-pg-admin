import { Modal } from "../ui/modal";
import { Text } from "../ui/typography";
import { useFormik } from "formik";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { CONSTANTS } from "../../../constants";
import { addUserToTenantAPI } from "../../../data/apis/userManagement";
import { formValidations } from "../../../utils/formValidation";
import { displayError, displaySuccess } from "../../../utils/notification";
import React from "react";

import { Button } from "../ui/button";
import { Input } from "../ui/input";



export const TenantUserAdditionForm = ({ tenantID, open, onClose }) => {
  TenantUserAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
  };
  const queryClient = useQueryClient();
  const { isPending: isAddingMemberToTenant, mutate: addUserToTenant } =
    useMutation({
      mutationFn: ({ tenantID, tenantUserEmail }) =>
        addUserToTenantAPI({ tenantID, tenantUserEmail }),
      retry: false,
      onSuccess: () => {
        displaySuccess(CONSTANTS.STRINGS.ADD_MEMBER_TO_TENANT_SUCCESS_TOAST);
        queryClient.invalidateQueries([CONSTANTS.REACT_QUERY_KEYS.TENANTS]);
        onClose();
      },
      onError: (error) => {
        console.log({ error });
        displayError(error);
      },
    });
  const addUserToTenantForm = useFormik({
    initialValues: {
      tenantID: tenantID,
      tenantUserEmail: "",
    },
    validationSchema: formValidations.addUserToTenantFormValidationSchema,
    onSubmit: ({ tenantID, tenantUserEmail }) => {
      addUserToTenant({ tenantID, tenantUserEmail });
    },
  });

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={CONSTANTS.STRINGS.ADD_MEMBER_TO_TENANT_DIALOG_TITLE}
      footer={[
        <Button
          key="cancel"
          onClick={onClose}
          type="button"
          variant="secondary"
          size="sm"
        >
          {CONSTANTS.STRINGS.ADD_MEMBER_TO_TENANT_DIALOG_FORM_CANCEL_BUTTON}
        </Button>,
        <Button
          key="submit"
          onClick={addUserToTenantForm.handleSubmit}
          disabled={isAddingMemberToTenant}
          loading={isAddingMemberToTenant}
          size="sm"
        >
          {CONSTANTS.STRINGS.ADD_MEMBER_TO_TENANT_DIALOG_FORM_SUBMIT_BUTTON}
        </Button>,
      ]}
      destroyOnClose
    >
      <Text type="secondary" style={{ fontSize: 13, display: "block", marginBottom: 12 }}>
        {CONSTANTS.STRINGS.ADD_MEMBER_TO_TENANT_DIALOG_DESCRIPTION}
      </Text>
      <form className="space-y-4 md:space-y-6">
        <div>
          <label
            htmlFor="tenantUserEmail"
            className="block text-xs text-slate-500 mb-1"
          >
            {
              CONSTANTS.STRINGS
                .ADD_MEMBER_TO_TENANT_DIALOG_FORM_MEMBER_EMAIL_LABEL
            }
          </label>
          <Input
            type="text"
            name="tenantUserEmail"
            id="tenantUserEmail"
            placeholder={
              CONSTANTS.STRINGS
                .ADD_MEMBER_TO_TENANT_DIALOG_FORM_MEMBER_EMAIL_PLACEHOLDER
            }
            required={true}
            onChange={addUserToTenantForm.handleChange}
            onBlur={addUserToTenantForm.handleBlur}
            value={addUserToTenantForm.values.tenantUserEmail}
          />
        </div>
      </form>
    </Modal>
  );
};
