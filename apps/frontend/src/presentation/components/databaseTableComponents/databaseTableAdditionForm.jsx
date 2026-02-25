import { Spinner } from "../ui/spinner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import React from "react";
import { CONSTANTS } from "../../../constants";

import { createDatabaseTableAPI } from "../../../data/apis/databaseTable";

import { formValidations } from "../../../utils/formValidation";
import { displayError, displaySuccess } from "../../../utils/notification";
import { DatabaseTableEditor } from "./databaseTableEditor";
import PropTypes from "prop-types";
import { Button } from "../ui/button";

export const DatabaseTableAdditionForm = ({ tenantID, databaseSchemaName }) => {
  DatabaseTableAdditionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
  };
  const queryClient = useQueryClient();

  const { isPending: isAddingDatabaseTable, mutate: addTable } = useMutation({
    mutationFn: (data) => {
      return createDatabaseTableAPI({
        tenantID,
        databaseSchemaName,
        databaseTableData: data,
      });
    },
    retry: false,
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.ADD_TABLE_SUCCESS_TOAST);
      queryClient.invalidateQueries([
        CONSTANTS.REACT_QUERY_KEYS.DATABASE_TABLES(
          tenantID,
          databaseSchemaName
        ),
      ]);
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const tableAdditionForm = useFormik({
    initialValues: {
      // Basic table properties
      databaseTableName: CONSTANTS.STRINGS.UNTITLED,
      ifNotExists: false,

      // Columns
      databaseTableColumns: [
        {
          databaseTableColumnName: CONSTANTS.STRINGS.UNTITLED,
          databaseTableColumnType: CONSTANTS.POSTGRE_SQL_DATA_TYPES.serial.name,
          storage: "DEFAULT", // Can be 'PLAIN', 'EXTERNAL', 'EXTENDED', 'MAIN', or 'DEFAULT'
          collation: "", // Collation for the column
          defaultValue: "", // Default value
          notNull: true, // NOT NULL constraint
          unique: false, // UNIQUE constraint
          primaryKey: false, // PRIMARY KEY constraint
          check: "", // Check expression
        },
      ],

      // Table Constraints
      databaseTableConstraints: {
        primaryKey: [], // Array of column names for primary key
        unique: [], // Array of column names for unique constraint
        check: "", // Check constraint expression
        foreignKeys: [
          // {
          //   constraintName: "",
          //   constraintSchema: "",
          //   databaseTableColumns: [], // Array of databaseTableColumns involved in foreign key
          //   referencedTable: "", // Referenced table
          //   referencedColumns: [], // Referenced databaseTableColumns
          //   onDelete: "", // ON DELETE action
          //   onUpdate: "", // ON UPDATE action
          // },
        ],
        exclude: "", // Exclude constraint expression
      },
    },
    validationSchema: formValidations.tableAdditionFormValidationSchema,
    onSubmit: (values) => {
      addTable(values);
    },
  });

  return (
    <div className="flex flex-col gap-4 w-full max-w-4xl py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold leading-tight tracking-tight text-foreground md:text-2xl">
          {CONSTANTS.STRINGS.ADD_TABLE_FORM_TITLE}
        </h1>
        <p className="text-sm text-muted-foreground">
          Create a new table in the database schema.
        </p>
      </div>

      <form
        className="flex flex-col gap-4 w-full"
        onSubmit={tableAdditionForm.handleSubmit}
      >
        {tableAdditionForm && (
          <DatabaseTableEditor
            tableEditorForm={tableAdditionForm}
            tenantID={tenantID}
          />
        )}
        <div className="w-full flex flex-row justify-end mt-4">
          <Button
            htmlType="submit"
            type="primary"
            size="middle"
            loading={isAddingDatabaseTable}
            disabled={isAddingDatabaseTable}
          >
            {CONSTANTS.STRINGS.ADD_TABLE_FORM_SUBMIT_BUTTON}
          </Button>
        </div>
      </form>
    </div>
  );
};
