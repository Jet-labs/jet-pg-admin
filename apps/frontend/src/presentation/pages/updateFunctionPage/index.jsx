import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseFunctionUpdationForm } from "../../components/databaseFunctionComponents/databaseFunctionUpdationForm";

const UpdateFunctionPage = () => {
  const { tenantID, databaseSchemaName, functionName } = useParams();

  return (
    <DatabaseFunctionUpdationForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
      functionName={functionName}
    />
  );
};

export default UpdateFunctionPage;
