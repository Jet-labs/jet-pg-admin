import React from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { MdFunctions } from "react-icons/md";
import { useFormik } from "formik";
import { createStoredProcedureAPI } from "../../../data/apis/storedProcedure";
import { useStoredProceduresActions } from "../../../logic/contexts/storedProceduresContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../ui/pageHeader";
import { Button } from "../ui/button";
import { StoredProcedureEditor } from "./storedProcedureEditor";
import PropTypes from "prop-types";

export const StoredProcedureAdditionForm = ({ tenantID, databaseSchemaName }) => {
  StoredProcedureAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const { refetchStoredProcedures } = useStoredProceduresActions();

  const { mutate: createProcedure, isPending } = useMutation({
    mutationFn: (data) => createStoredProcedureAPI({
      tenantID,
      databaseSchemaName,
      procedureName: data.procedureName,
      parameters: data.parameters,
      language: data.language,
      body: data.body,
      securityDefiner: data.securityDefiner,
      orReplace: data.orReplace,
    }),
    onSuccess: (_, variables) => {
      displaySuccess(CONSTANTS.STRINGS.PROCEDURE_CREATED_SUCCESS || "Stored Procedure created successfully");
      refetchStoredProcedures();
      navigate(CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(tenantID, databaseSchemaName, variables.procedureName));
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.PROCEDURE_CREATE_ERROR || "Failed to create"}: ${extractError(err)}`);
    },
  });

  const procedureAdditionForm = useFormik({
    initialValues: {
      procedureName: "",
      language: "plpgsql",
      securityDefiner: false,
      orReplace: false,
      parameters: [],
      body: "BEGIN\n  -- Your code here\n  -- Procedures can COMMIT/ROLLBACK\nEND;",
    },
    validate: (values) => {
      const errors = {};
      if (!values.procedureName?.trim()) {
        errors.procedureName = "Procedure name is required";
      }
      if (!values.body?.trim()) {
        errors.body = "Procedure body is required";
      }
      if (Object.keys(errors).length > 0) {
        displayError("Please fill the required fields.")
      }
      return errors;
    },
    onSubmit: (values) => {
      createProcedure(values);
    },
  });

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <PageHeader
          title="Create Procedure"
          subtitle={`Create a new procedure in ${databaseSchemaName}`}
          icon={MdFunctions}
        />

        <form onSubmit={procedureAdditionForm.handleSubmit}>
          <StoredProcedureEditor procedureEditorForm={procedureAdditionForm} />

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button
              htmlType="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create Procedure
            </Button>
            <Button
              type="button"
              onClick={() => navigate(-1)}
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
