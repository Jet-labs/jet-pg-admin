import { Spinner } from "../ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import { CONSTANTS } from "../../../constants";
import { createNewTenantAPI } from "../../../data/apis/tenant";
import { Button } from "../ui/button";
import { displayError, displaySuccess } from "../../../utils/notification";

import { useTenantActions } from "../../../logic/contexts/tenantContext";
import { TenantEditor } from "./tenantEditor";
import { formValidations } from "../../../utils/formValidation";
import React from "react";
export const TenantAdditionForm = () => {
  const queryClient = useQueryClient();
  const { saveTenantLocallyAndReload } = useTenantActions();

  const { isPending: isCreatingNewTenant, mutate: createNewTenant } =
    useMutation({
      mutationFn: ({ tenantTitle, tenantLogoURL, tenantDBURL }) =>
        createNewTenantAPI({ tenantTitle, tenantLogoURL, tenantDBURL }),
      retry: false,
      onSuccess: (tenant) => {
        saveTenantLocallyAndReload(tenant);
        displaySuccess(CONSTANTS.STRINGS.ADD_TENANT_SUCCESS_TOAST);
        queryClient.invalidateQueries([CONSTANTS.REACT_QUERY_KEYS.TENANTS]);
      },
      onError: (error) => {
        displayError(error);
      },
    });

  const addTenantForm = useFormik({
    initialValues: {
      tenantTitle: "",
      tenantLogoURL: "",
      tenantDBURL: "",
    },
    validationSchema: formValidations.addTenantFormValidationSchema,
    onSubmit: ({ tenantTitle, tenantLogoURL, tenantDBURL }) => {
      createNewTenant({
        tenantTitle,
        tenantLogoURL,
        tenantDBURL,
      });
    },
  });

  return (
    <div className="flex w-full h-full flex-col justify-start items-center overflow-hidden">
      <section className="max-w-3xl w-full">
        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl ">
            {CONSTANTS.STRINGS.ADD_TENANT_FORM_TITLE}
          </h1>
          <form
            className="space-y-4 md:space-y-6"
            onSubmit={addTenantForm.handleSubmit}
          >
            <TenantEditor tenantEditorForm={addTenantForm} />

            <Button
              htmlType="submit"
              loading={isCreatingNewTenant}
              disabled={isCreatingNewTenant}
            >
              {CONSTANTS.STRINGS.ADD_TENANT_FORM_SUBMIT_BUTTON}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};
