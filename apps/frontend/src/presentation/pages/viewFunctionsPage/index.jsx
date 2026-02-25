import React from "react";
import { useParams } from "react-router-dom";
import { TbMathFunction } from "react-icons/tb";
import { DatabaseFunctionGrid } from "../../components/databaseFunctionComponents/databaseFunctionGrid";

const ViewFunctionsPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <TbMathFunction className="text-primary" /> Functions
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage functions in {databaseSchemaName}
          </p>
        </div>
      </div>
      <DatabaseFunctionGrid
        tenantID={tenantID}
        databaseSchemaName={databaseSchemaName}
      />
    </div>
  );
};

export default ViewFunctionsPage;
