import React from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { TbMathFunction } from "react-icons/tb";
import { useFormik } from "formik";
import { createFunctionAPI } from "../../../data/apis/databaseFunction";
import { useFunctionsActions } from "../../../logic/contexts/functionsContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../ui/pageHeader";
import { Button } from "../ui/button";
import { DatabaseFunctionEditor } from "./databaseFunctionEditor";
import PropTypes from "prop-types";

export const DatabaseFunctionAdditionForm = ({ tenantID, databaseSchemaName }) => {
  DatabaseFunctionAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
  };
  const navigate = useNavigate();
  const { refetchFunctions } = useFunctionsActions();

  const { mutate: createFunction, isPending } = useMutation({
    mutationFn: (data) => createFunctionAPI({
      tenantID,
      databaseSchemaName,
      functionName: data.functionName,
      parameters: data.parameters,
      returnType: data.returnType,
      language: data.language,
      body: data.body,
      volatility: data.volatility,
      securityDefiner: data.securityDefiner,
      strict: data.strict,
      orReplace: data.orReplace,
      returnsSet: data.returnsSet,
    }),
    onSuccess: (_, variables) => {
      displaySuccess(CONSTANTS.STRINGS.FUNCTION_CREATED_SUCCESS);
      refetchFunctions();
      navigate(CONSTANTS.ROUTES.VIEW_FUNCTION_BY_NAME.path(tenantID, databaseSchemaName, variables.functionName));
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.FUNCTION_CREATE_ERROR}: ${extractError(err)}`);
    },
  });

  const functionAdditionForm = useFormik({
    initialValues: {
      functionName: "",
      returnType: "void",
      returnsSet: false,
      language: "plpgsql",
      volatility: "VOLATILE",
      securityDefiner: false,
      strict: false,
      orReplace: false,
      parameters: [],
      body: "BEGIN\n  -- Your code here\n  RETURN;\nEND;",
    },
    validate: (values) => {
      const errors = {};
      if (!values.functionName?.trim()) {
        errors.functionName = "Required";
      }
      if (!values.body?.trim()) {
        errors.body = "Required";
      }
      if (Object.keys(errors).length > 0) {
        displayError("Please fill the required fields to map a valid function.")
      }
      return errors;
    },
    onSubmit: (values) => {
      createFunction(values);
    },
  });

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <PageHeader
          title="Create Function"
          subtitle={`Create a new function in ${databaseSchemaName}`}
          icon={TbMathFunction}
        />

        <form onSubmit={functionAdditionForm.handleSubmit}>
          <DatabaseFunctionEditor functionEditorForm={functionAdditionForm} />

          {/* Actions */}
          <div className="flex gap-3 mt-6">
            <Button
              htmlType="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create Function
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
