import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseViewAdditionForm } from "../../components/databaseViewComponents/databaseViewAdditionForm";

const AddDatabaseViewPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <DatabaseViewAdditionForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
    />
  );
};

export default AddDatabaseViewPage;
