import React from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdTableView } from "react-icons/md";
import { createDatabaseViewAPI } from "../../../data/apis/databaseView";
import { useDatabaseViewsActions } from "../../../logic/contexts/databaseViewsContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../ui/pageHeader";
import { Button } from "../ui/button";
import { useFormik } from "formik";
import { DatabaseViewEditor } from "./databaseViewEditor";
import PropTypes from "prop-types";

export const DatabaseViewAdditionForm = ({ tenantID, databaseSchemaName }) => {
  DatabaseViewAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refetchDatabaseViews } = useDatabaseViewsActions();

  const { mutate: createView, isPending } = useMutation({
    mutationFn: (data) => createDatabaseViewAPI({
      tenantID,
      databaseSchemaName,
      viewName: data.viewName,
      selectQuery: data.selectQuery,
      orReplace: data.orReplace,
      materialized: data.materialized,
      checkOption: data.checkOption || null,
    }),
    onSuccess: (_, variables) => {
      displaySuccess("View created successfully");
      refetchDatabaseViews();
      navigate(CONSTANTS.ROUTES.VIEW_DATABASE_VIEW_BY_NAME.path(tenantID, databaseSchemaName, variables.viewName));
    },
    onError: (err) => {
      displayError(`Failed to create view: ${extractError(err)}`);
    },
  });

  const viewAdditionForm = useFormik({
    initialValues: {
      databaseSchemaName, // To pass into preview
      viewName: "",
      selectQuery: "SELECT ",
      orReplace: false,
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
      if (Object.keys(errors).length > 0) {
        displayError("Please fill the required fields to map a valid view.");
      }
      return errors;
    },
    onSubmit: (values) => {
      createView(values);
    },
  });

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <PageHeader
          title="Create View"
          subtitle={`Create a new database view in ${databaseSchemaName}`}
          icon={MdTableView}
        />

        <form onSubmit={viewAdditionForm.handleSubmit}>
          <DatabaseViewEditor viewEditorForm={viewAdditionForm} isUpdate={false} />

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button
              htmlType="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create View
            </Button>
            <Button
              onClick={() => navigate(-1)}
              variant="outline"
              type="button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
