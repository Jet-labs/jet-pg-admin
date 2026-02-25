import { Avatar } from "antd";
import { Divider } from "../ui/divider";
import { Spinner } from "../ui/spinner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { CONSTANTS } from "../../../constants";
import {
  getUserTenantByIDAPI,
  updateTenantAPI,
} from "../../../data/apis/tenant";

import { FiUserPlus } from "react-icons/fi";
import moment from "moment";
import { useTenantActions } from "../../../logic/contexts/tenantContext";
import { formValidations } from "../../../utils/formValidation";
import { displayError, displaySuccess } from "../../../utils/notification";
import { TenantUserAdditionForm } from "../tenantUsersComponents/tenantUserAdditionForm";
import { TenantEditor } from "./tenantEditor";
import PropTypes from "prop-types";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { TenantDeletionForm } from "./tenantDeletionForm";
import { Link, useNavigate } from "react-router-dom";
import { MdOutlineLockPerson } from "react-icons/md";
import { Button } from "../ui/button";
import { Text } from "../ui/typography";

export const TenantUpdationForm = ({ tenantID }) => {
  TenantUpdationForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { saveTenantLocally } = useTenantActions();
  const [isAddTenantUserDialogOpen, setIsAddTenantUserDialogOpen] =
    useState(false);

  const {
    isLoading: isLoadingTenant,
    isFetching: isFetchingTenant,
    data: tenant,
    error: tenantError,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.TENANTS, tenantID],
    queryFn: () => getUserTenantByIDAPI({ tenantID }),
    retry: 0,
  });

  const { isPending: isUpdatingTenant, mutate: updateTenant } = useMutation({
    mutationFn: ({
      tenantID,
      tenantTitle,
      tenantLogoURL,
      tenantDBURL,
    }) =>
      updateTenantAPI({
        tenantID,
        tenantTitle,
        tenantLogoURL,
        tenantDBURL,
      }),
    retry: false,
    onSuccess: (tenant) => {
      saveTenantLocally(tenant);
      displaySuccess(CONSTANTS.STRINGS.UPDATE_TENANT_SUCCESS_TOAST);
      queryClient.invalidateQueries([CONSTANTS.REACT_QUERY_KEYS.TENANTS]);
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const updateTenantForm = useFormik({
    initialValues: {
      tenantID: tenant ? tenant.tenantID : "",
      tenantTitle: tenant ? tenant.tenantTitle : "",
      tenantLogoURL: tenant ? tenant.tenantLogoURL : "",
    },
    validationSchema: formValidations.updateTenantFormValidationSchema,
    onSubmit: ({
      tenantID,
      tenantTitle,
      tenantLogoURL,
      tenantDBURL,
    }) => {
      updateTenant({
        tenantID,
        tenantTitle,
        tenantLogoURL,
        tenantDBURL,
      });
    },
  });

  useEffect(() => {
    if (tenant) {
      updateTenantForm.setFieldValue("tenantID", tenant.tenantID);
      updateTenantForm.setFieldValue("tenantTitle", tenant.tenantTitle);
      updateTenantForm.setFieldValue("tenantLogoURL", tenant.tenantLogoURL);
      updateTenantForm.setFieldValue("tenantDBURL", tenant.tenantDBURL);
    }
  }, [tenant]);

  const _handleOpenAddTenantUserDialog = () => {
    setIsAddTenantUserDialogOpen(true);
  };
  const _handleCloseAddTenantUserDialog = () => {
    setIsAddTenantUserDialogOpen(false);
  };
  return (
    <div className="flex w-full h-full  flex-col justify-start items-center overflow-y-auto">

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingTenant}
        isFetching={isFetchingTenant}
        error={tenantError}
      >
        {tenant && (
          <section className="w-2/3 sm:w-full md:w-full lg:w-2/3">
            <TenantUserAdditionForm
              tenantID={tenant.tenantID}
              onClose={_handleCloseAddTenantUserDialog}
              open={isAddTenantUserDialogOpen}
            />
            <div className="p-3">
              <div className="flex flex-row justify-between items-center w-full">
                <div className="flex flex-col justify-start items-start">
                  <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl ">
                    {CONSTANTS.STRINGS.UPDATE_TENANT_FORM_TITLE}
                  </h1>
                  <span className="text-sm font-normal  text-foreground">
                    {`Tenant id: ${tenant.tenantID}`}
                  </span>
                </div>
                <Button
                  type="link"
                  size="middle"
                  icon={<MdOutlineLockPerson className="text-base" />}
                  className="w-fit mt-8"
                  onClick={() => navigate(CONSTANTS.ROUTES.VIEW_AUDIT_LOGS.path(tenantID))}
                >
                  {CONSTANTS.STRINGS.MAIN_DRAWER_AUDIT_LOGS_TITLE}
                </Button>

                {/* <Link
                  to={CONSTANTS.ROUTES.VIEW_AUDIT_LOGS.path(tenantID)}
                  key={CONSTANTS.ROUTES.VIEW_AUDIT_LOGS.path(tenantID)}
                  className={`flex items-center rounded mb-2 w-full p-2 hover:underline transition duration-75 group flex-row !justify-end text-sm font-normal`}
                >
                  <MdOutlineLockPerson className={`!text-sm`} />
                  <span className={`ml-1`}>
                    {CONSTANTS.STRINGS.MAIN_DRAWER_AUDIT_LOGS_TITLE}
                  </span>
                </Link> */}
              </div>

              <div className="flex flex-row justify-between items-center mt-4 w-full">
                <div className="flex flex-row justify-start items-center">
                  <div className="flex flex-col justify-start items-start">
                    <Text
                    >
                      Created by{" "}
                      {tenant.creator ? tenant.creator.email : "Deleted User"}
                    </Text>
                    <Text
                      type="secondary"
                    >
                      {`Tenant created: ${moment(tenant.createdAt).format(
                        "MMM Do YY"
                      )}`}
                    </Text>

                  </div>
                </div>
              </div>
              <form
                className="space-y-2 md:space-y-2 mt-4"
                onSubmit={(e) => {
                  e.preventDefault(), updateTenantForm.handleSubmit();
                }}
              >
                <TenantEditor tenantEditorForm={updateTenantForm} />
                <div className="flex flex-row justify-start items-center w-full !mt-4">
                  <Button
                    type='primary'
                    size='middle'
                    loading={isUpdatingTenant}
                    disabled={isUpdatingTenant}
                    className="mr-2"
                  >
                    {CONSTANTS.STRINGS.UPDATE_TENANT_FORM_SUBMIT_BUTTON}
                  </Button>
                  <TenantDeletionForm tenantID={tenantID} />
                </div>

                {/* {JSON.stringify(tenant.relationships)} */}
              </form>
              <div className="mt-4 flex flex-col justify-start items-stretch w-full">
                <span className="!text-foreground text-lg font-bold w-full mb-3">
                  {CONSTANTS.STRINGS.UPDATE_TENANT_MEMBERS_TITLE}
                </span>
                {tenant.relationships?.map((relationship, index) => {
                  return (
                    <>
                      <div className="flex flex-row justify-between items-center mb-3 w-full">
                        <div className="flex flex-row justify-start items-center">
                          <Avatar
                            size={32}

                          >
                            {relationship.tblUsers.email.charAt(0).toUpperCase()}
                          </Avatar>
                          <div className="flex flex-col justify-start items-start ml-2">
                            <Text


                            >
                              {relationship.tblUsers.email}
                            </Text>
                            <Text
                              type="secondary"

                            >{relationship.role ===
                              CONSTANTS.ROLES.PRIMARY.ADMIN.value
                                ? `Admin from: ${moment(
                                  relationship.createdAt
                                ).format("MMM Do YY")}`
                                : `Member from: ${moment(
                                  relationship.createdAt
                                ).format("MMM Do YY")}`}</Text>

                          </div>
                        </div>
                      </div>
                      {tenant.relationships.length - 1 > index && (
                        <Divider className="w-full mb-2" />
                      )}
                    </>
                  );
                })}
                <Button
                  color="default"
                  variant="filled"
                  size="middle"
                  onClick={_handleOpenAddTenantUserDialog}

                  icon={<FiUserPlus className="text-base" />}
                  className="w-fit mt-8"
                >
                  {CONSTANTS.STRINGS.UPDATE_TENANT_ADD_MEMBERS_BUTTON}
                </Button>
              </div>
            </div>
          </section>
        )}
      </ReactQueryLoadingErrorWrapper>

    </div>
  );
};

