import React from "react";
import { useParams } from "react-router-dom";
import { StoredProcedureAdditionForm } from "../../components/storedProcedureComponents/storedProcedureAdditionForm";

const AddStoredProcedurePage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <StoredProcedureAdditionForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
    />
  );
};

export default AddStoredProcedurePage;
