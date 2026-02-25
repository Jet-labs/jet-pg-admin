import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MdTableView } from "react-icons/md";
import { getDatabaseViewByNameAPI, updateDatabaseViewAPI } from "../../../data/apis/databaseView";
import { useDatabaseViewsActions } from "../../../logic/contexts/databaseViewsContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../ui/pageHeader";
import { Button } from "../ui/button";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { DatabaseViewDeletionForm } from "./databaseViewDeletionForm";
import { DatabaseViewEditor } from "./databaseViewEditor";
import { useFormik } from "formik";
import PropTypes from "prop-types";

export const DatabaseViewUpdationForm = ({ tenantID, databaseSchemaName, databaseViewName }) => {
  DatabaseViewUpdationForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    databaseViewName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refetchDatabaseViews } = useDatabaseViewsActions();

  const {
    isLoading: isLoadingView,
    isFetching: isFetchingView,
    isRefetching: isRefetchingView,
    data: viewDetails,
    error: viewError,
    refetch: refetchView,
  } = useQuery({
    queryKey: ["DATABASE_VIEW_DETAIL", tenantID, databaseSchemaName, databaseViewName],
    queryFn: () => getDatabaseViewByNameAPI({ tenantID, databaseSchemaName, databaseViewName }),
    refetchOnWindowFocus: false,
  });

  const { mutate: updateView, isPending } = useMutation({
    mutationFn: (data) => updateDatabaseViewAPI({
      tenantID,
      databaseSchemaName,
      viewName: databaseViewName,
      newViewName: data.viewName,
      selectQuery: data.selectQuery,
      materialized: data.materialized,
      checkOption: data.checkOption || null,
    }),
    onSuccess: (_, variables) => {
      displaySuccess("View updated successfully");
      refetchDatabaseViews();
      queryClient.invalidateQueries({
        queryKey: ["DATABASE_VIEW_DETAIL", tenantID, databaseSchemaName, variables.viewName],
      });
      navigate(CONSTANTS.ROUTES.VIEW_DATABASE_VIEW_BY_NAME.path(tenantID, databaseSchemaName, variables.viewName));
    },
    onError: (err) => {
      displayError(`Failed to update view: ${extractError(err)}`);
    },
  });

  const viewUpdationForm = useFormik({
    initialValues: {
      databaseSchemaName,
      viewName: databaseViewName || "",
      selectQuery: "",
      materialized: false,
      checkOption: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.viewName?.trim()) {
        errors.viewName = "Required";
      }
      if (!values.selectQuery?.trim()) {
        errors.selectQuery = "Required";
      }
      if (Object.keys(errors).length > 0 && !errors.viewName && !errors.selectQuery) {
        displayError("Please fill the required fields to map a valid view.");
      }
      return errors;
    },
    onSubmit: (values) => {
      updateView(values);
    },
  });

  useEffect(() => {
    if (viewDetails) {
      let queryDef = viewDetails.view_definition || "";
      const selectIndex = queryDef.toUpperCase().indexOf("SELECT ");
      if (selectIndex !== -1) {
          queryDef = queryDef.substring(selectIndex);
      }
      viewUpdationForm.setValues({
        databaseSchemaName,
        viewName: viewDetails.view_name || databaseViewName,
        selectQuery: queryDef,
        materialized: viewDetails.is_updatable === "NO" && queryDef.includes("MATERIALIZED"),
        checkOption: "", // Not easily parsed
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewDetails, databaseViewName, databaseSchemaName]);

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <PageHeader
            title="Update View"
            subtitle={`Update database view ${databaseViewName} in ${databaseSchemaName}`}
            icon={MdTableView}
          />
          <div className="flex items-center gap-2">
            <DatabaseViewDeletionForm
              tenantID={tenantID}
              databaseSchemaName={databaseSchemaName}
              databaseViewName={databaseViewName}
            />
          </div>
        </div>

        <ReactQueryLoadingErrorWrapper
          isLoading={isLoadingView}
          isFetching={isFetchingView}
          isRefetching={isRefetchingView}
          refetch={refetchView}
          error={viewError}
        >
          {viewDetails && (
            <form onSubmit={viewUpdationForm.handleSubmit}>
              <DatabaseViewEditor viewEditorForm={viewUpdationForm} isUpdate={true} />

              <div className="flex gap-3 mt-6">
                <Button htmlType="submit" disabled={isPending} loading={isPending}>
                  Update View
                </Button>
                <Button onClick={() => navigate(-1)} variant="outline" type="button">
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </ReactQueryLoadingErrorWrapper>
      </div>
    </div>
  );
};
