import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseFunctionView } from "../../components/databaseFunctionComponents/databaseFunctionView";

const ViewFunctionDetailPage = () => {
  const { tenantID, databaseSchemaName, functionName } = useParams();

  return (
    <div className="flex w-full h-full flex-col justify-start items-center overflow-y-auto">
      {functionName && (
        <DatabaseFunctionView
          key={`func_${tenantID}.${databaseSchemaName}.${functionName}`}
          tenantID={tenantID}
          databaseSchemaName={databaseSchemaName}
          functionName={functionName}
        />
      )}
    </div>
  );
};

export default ViewFunctionDetailPage;
