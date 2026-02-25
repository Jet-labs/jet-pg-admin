import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseFunctionAdditionForm } from "../../components/databaseFunctionComponents/databaseFunctionAdditionForm";

const AddFunctionPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <DatabaseFunctionAdditionForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
    />
  );
};

export default AddFunctionPage;
