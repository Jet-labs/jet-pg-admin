import React from "react";
import { useParams } from "react-router-dom";
import { StoredProcedureUpdationForm } from "../../components/storedProcedureComponents/storedProcedureUpdationForm";

const UpdateStoredProcedurePage = () => {
  const { tenantID, databaseSchemaName, procedureName } = useParams();

  return (
    <StoredProcedureUpdationForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
      procedureName={procedureName}
    />
  );
};

export default UpdateStoredProcedurePage;
