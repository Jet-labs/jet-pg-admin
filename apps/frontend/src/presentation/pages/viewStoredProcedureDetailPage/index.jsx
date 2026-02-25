import React from "react";
import { useParams } from "react-router-dom";
import { StoredProcedureView } from "../../components/storedProcedureComponents/storedProcedureView";

const ViewStoredProcedureDetailPage = () => {
  const { tenantID, databaseSchemaName, procedureName } = useParams();

  return (
    <div className="flex w-full h-full flex-col justify-start items-center overflow-y-auto">
      {procedureName && (
        <StoredProcedureView
          key={`proc_${tenantID}.${databaseSchemaName}.${procedureName}`}
          tenantID={tenantID}
          databaseSchemaName={databaseSchemaName}
          procedureName={procedureName}
        />
      )}
    </div>
  );
};

export default ViewStoredProcedureDetailPage;
