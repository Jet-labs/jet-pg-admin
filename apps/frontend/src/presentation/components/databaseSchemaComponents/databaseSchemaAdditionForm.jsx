import { Spinner } from "../ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import { CONSTANTS } from "../../../constants";
import { createDatabaseSchemaAPI } from "../../../data/apis/database";
import { displayError, displaySuccess } from "../../../utils/notification";
import { formValidations } from "../../../utils/formValidation";
import PropTypes from "prop-types";
import React from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export const DatabaseSchemaAdditionForm = ({ tenantID }) => {
  DatabaseSchemaAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
  };
  const queryClient = useQueryClient();

  const {
    isPending: isCreatingNewDatabaseSchema,
    mutate: createNewDatabaseSchema,
  } = useMutation({
    mutationFn: ({ databaseSchemaName }) =>
      createDatabaseSchemaAPI({
        tenantID,
        databaseSchemaName,
      }),
    retry: false,
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.ADD_SCHEMA_SUCCESS_TOAST);
      queryClient.invalidateQueries([
        CONSTANTS.REACT_QUERY_KEYS.DATABASE_METADATA(tenantID),
      ]);
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const addSchemaForm = useFormik({
    initialValues: {
      databaseSchemaName: "",
    },
    validationSchema: formValidations.addSchemaFormValidationSchema,
    onSubmit: ({ databaseSchemaName }) => {
      createNewDatabaseSchema({ databaseSchemaName });
    },
  });

  return (
    <section className="max-w-3xl w-full">
      <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl ">
          {CONSTANTS.STRINGS.ADD_SCHEMA_FORM_TITLE}
        </h1>
        <form
          className="space-y-4 md:space-y-6"
          onSubmit={addSchemaForm.handleSubmit}
        >
          <div>
            <label
              htmlFor="databaseSchemaName"
              className="block mb-1 text-sm font-medium text-muted-foreground"
            >
              {CONSTANTS.STRINGS.ADD_SCHEMA_FORM_NAME_FIELD_LABEL}
            </label>
            <Input
              type="text"
              name="databaseSchemaName"
              id="databaseSchemaName"
              placeholder={
                CONSTANTS.STRINGS.ADD_SCHEMA_FORM_NAME_FIELD_PLACEHOLDER
              }
              required={true}
              onChange={addSchemaForm.handleChange}
              onBlur={addSchemaForm.handleBlur}
              value={addSchemaForm.values.databaseSchemaName}
            />
          </div>

          <Button
            htmlType="submit"
            loading={isCreatingNewDatabaseSchema}
            disabled={isCreatingNewDatabaseSchema}
          >
            {CONSTANTS.STRINGS.ADD_SCHEMA_FORM_SUBMIT_BUTTON}
          </Button>
        </form>
      </div>
    </section>
  );
};
