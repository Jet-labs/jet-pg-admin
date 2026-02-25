import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseViewUpdationForm } from "../../components/databaseViewComponents/databaseViewUpdationForm";

const UpdateDatabaseViewPage = () => {
  const { tenantID, databaseSchemaName, databaseViewName } = useParams();

  return (
    <DatabaseViewUpdationForm
      tenantID={tenantID}
      databaseSchemaName={databaseSchemaName}
      databaseViewName={databaseViewName}
    />
  );
};

export default UpdateDatabaseViewPage;
