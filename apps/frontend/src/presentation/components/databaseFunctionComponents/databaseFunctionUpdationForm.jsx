import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { TbMathFunction } from "react-icons/tb";
import { useFormik } from "formik";
import {
  getFunctionByNameAPI,
  updateFunctionAPI,
} from "../../../data/apis/databaseFunction";
import { useFunctionsActions } from "../../../logic/contexts/functionsContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { Spinner } from "../ui/spinner";
import { PageHeader } from "../ui/pageHeader";
import { FormSection } from "../ui/formSection";
import { FormInput } from "../ui/formInput";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { DatabaseFunctionDeletionForm } from "./databaseFunctionDeletionForm";
import { DatabaseFunctionEditor } from "./databaseFunctionEditor";
import PropTypes from "prop-types";

export const DatabaseFunctionUpdationForm = ({ tenantID, databaseSchemaName, functionName }) => {
  DatabaseFunctionUpdationForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    functionName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refetchFunctions } = useFunctionsActions();

  const {
    isLoading,
    data: funcDetails,
    error: loadError,
  } = useQuery({
    queryKey: [CONSTANTS.QUERY_KEYS.FUNCTION_DETAIL, tenantID, databaseSchemaName, functionName],
    queryFn: () => getFunctionByNameAPI({ tenantID, databaseSchemaName, functionName }),
    refetchOnWindowFocus: false,
  });

  const { mutate: updateFunction, isPending } = useMutation({
    mutationFn: (data) =>
      updateFunctionAPI({
        tenantID,
        databaseSchemaName,
        functionName,
        parameters: data.parameters,
        returnType: data.returnType,
        language: data.language,
        body: data.body,
        volatility: data.volatility,
        securityDefiner: data.securityDefiner,
        strict: data.strict,
        returnsSet: data.returnsSet,
      }),
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.FUNCTION_UPDATED_SUCCESS);
      refetchFunctions();
      queryClient.invalidateQueries({
        queryKey: [CONSTANTS.QUERY_KEYS.FUNCTION_DETAIL, tenantID, databaseSchemaName, functionName],
      });
      navigate(CONSTANTS.ROUTES.VIEW_FUNCTION_BY_NAME.path(tenantID, databaseSchemaName, functionName));
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.FUNCTION_UPDATE_ERROR}: ${extractError(err)}`);
    },
  });

  const functionUpdationForm = useFormik({
    initialValues: {
      functionName: functionName || "",
      returnType: "void",
      returnsSet: false,
      language: "plpgsql",
      volatility: "VOLATILE",
      securityDefiner: false,
      strict: false,
      orReplace: true, // Typically true when updating, or we don't need it.
      parameters: [],
      body: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.body?.trim()) {
        errors.body = "Required";
      }
      if (Object.keys(errors).length > 0 && !errors.functionName) {
        displayError("Please fill the required fields.")
      }
      return errors;
    },
    onSubmit: (values) => {
      updateFunction(values);
    },
  });

  useEffect(() => {
    if (funcDetails) {
      functionUpdationForm.setValues({
        functionName: functionName,
        returnType: funcDetails.return_type || "void",
        returnsSet: funcDetails.returns_set || false,
        language: funcDetails.language || "plpgsql",
        volatility: funcDetails.volatility || "VOLATILE",
        securityDefiner: funcDetails.security_definer || false,
        strict: funcDetails.strict || false,
        orReplace: true,
        body: funcDetails.source_code || "",
        parameters: (funcDetails.parameters || []).map((p) => ({
          name: p.name || "",
          type: p.type || "text",
          mode: p.mode || "IN",
          default: p.default || "",
        })),
      });
    }
  }, [funcDetails]);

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
        <h3 className="font-semibold mb-1">Error loading function</h3>
        <p className="text-sm">{extractError(loadError)}</p>
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <PageHeader
            title={`Edit Function: ${functionName}`}
            subtitle={`Modify function in ${databaseSchemaName}`}
            icon={TbMathFunction}
          />
          <div className="flex items-center gap-2">
            <DatabaseFunctionDeletionForm
              tenantID={tenantID}
              databaseSchemaName={databaseSchemaName}
              functionName={functionName}
            />
          </div>
        </div>

        <form onSubmit={functionUpdationForm.handleSubmit}>
          <DatabaseFunctionEditor functionEditorForm={functionUpdationForm} />

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button
              htmlType="submit"
              disabled={isPending}
              loading={isPending}
            >
              Update Function
            </Button>
            <Button
              type="button"
              onClick={() => navigate(CONSTANTS.ROUTES.VIEW_FUNCTION_BY_NAME.path(tenantID, databaseSchemaName, functionName))}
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
