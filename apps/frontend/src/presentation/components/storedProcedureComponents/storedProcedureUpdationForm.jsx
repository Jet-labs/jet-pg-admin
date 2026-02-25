import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MdFunctions } from "react-icons/md";
import { useFormik } from "formik";
import {
  getStoredProcedureByNameAPI,
  updateStoredProcedureAPI,
} from "../../../data/apis/storedProcedure";
import { useStoredProceduresActions } from "../../../logic/contexts/storedProceduresContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { Spinner } from "../ui/spinner";
import { PageHeader } from "../ui/pageHeader";
import { Button } from "../ui/button";
import { StoredProcedureDeletionForm } from "./storedProcedureDeletionForm";
import { StoredProcedureEditor } from "./storedProcedureEditor";
import PropTypes from "prop-types";

export const StoredProcedureUpdationForm = ({ tenantID, databaseSchemaName, procedureName }) => {
  StoredProcedureUpdationForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    procedureName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refetchStoredProcedures } = useStoredProceduresActions();

  const {
    isLoading,
    data: procDetails,
    error: loadError,
  } = useQuery({
    queryKey: [CONSTANTS.QUERY_KEYS.STORED_PROCEDURE_DETAIL, tenantID, databaseSchemaName, procedureName],
    queryFn: () => getStoredProcedureByNameAPI({ tenantID, databaseSchemaName, procedureName }),
    refetchOnWindowFocus: false,
  });

  const { mutate: updateProcedure, isPending } = useMutation({
    mutationFn: (data) =>
      updateStoredProcedureAPI({
        tenantID,
        databaseSchemaName,
        procedureName,
        parameters: data.parameters,
        language: data.language,
        body: data.body,
        securityDefiner: data.securityDefiner,
      }),
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.PROCEDURE_UPDATED_SUCCESS || "Stored Procedure updated successfully");
      refetchStoredProcedures();
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.QUERY_KEYS.STORED_PROCEDURE_DETAIL, tenantID, databaseSchemaName, procedureName],
      });
      navigate(CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(tenantID, databaseSchemaName, procedureName));
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.PROCEDURE_UPDATE_ERROR || "Failed to update"}: ${extractError(err)}`);
    },
  });

  const procedureUpdationForm = useFormik({
    initialValues: {
      procedureName: procedureName || "",
      language: "plpgsql",
      securityDefiner: false,
      orReplace: true,
      parameters: [],
      body: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.body?.trim()) {
        errors.body = "Required";
      }
      if (Object.keys(errors).length > 0 && !errors.procedureName) {
        displayError("Please fill the required fields.")
      }
      return errors;
    },
    onSubmit: (values) => {
      updateProcedure(values);
    },
  });

  useEffect(() => {
    if (procDetails) {
      procedureUpdationForm.setValues({
        procedureName: procedureName,
        language: procDetails.language || "plpgsql",
        securityDefiner: procDetails.security_definer || false,
        orReplace: true,
        body: procDetails.source_code || "",
        parameters: (procDetails.parameters || []).map((p) => ({
          name: p.name || "",
          type: p.type || "text",
          mode: p.mode || "IN",
          default: p.default || "",
        })),
      });
    }
  }, [procDetails]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Spinner size="small" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="p-4 bg-destructive/10 border border-red-200 text-destructive rounded m-4">
        <h3 className="font-semibold mb-1">Error loading procedure</h3>
        <p className="text-sm">{extractError(loadError)}</p>
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <PageHeader
            title={`Edit Procedure: ${procedureName}`}
            subtitle={`Modify procedure in ${databaseSchemaName}`}
            icon={MdFunctions}
          />
          <div className="flex items-center gap-2">
            <StoredProcedureDeletionForm
              tenantID={tenantID}
              databaseSchemaName={databaseSchemaName}
              procedureName={procedureName}
            />
          </div>
        </div>

        <form onSubmit={procedureUpdationForm.handleSubmit}>
          <StoredProcedureEditor procedureEditorForm={procedureUpdationForm} />

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button
              htmlType="submit"
              disabled={isPending}
              loading={isPending}
            >
              Update Procedure
            </Button>
            <Button
              type="button"
              onClick={() => navigate(CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(tenantID, databaseSchemaName, procedureName))}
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
