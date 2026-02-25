import React from "react";
import { useParams } from "react-router-dom";
import { MdSettings } from "react-icons/md";
import { StoredProcedureGrid } from "../../components/storedProcedureComponents/storedProcedureGrid";

const ViewStoredProceduresPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
            <MdSettings className="text-amber-600" />
            Procedures
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage procedures in {databaseSchemaName} schema
          </p>
        </div>
      </div>
      <StoredProcedureGrid
        tenantID={tenantID}
        databaseSchemaName={databaseSchemaName}
      />
    </div>
  );
};

export default ViewStoredProceduresPage;
