import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseViewGrid } from "../../components/databaseViewComponents/databaseViewGrid";

const ViewDatabaseViewsPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <div className="p-4 h-full overflow-auto">
      <DatabaseViewGrid
        tenantID={tenantID}
        databaseSchemaName={databaseSchemaName}
      />
    </div>
  );
};

export default ViewDatabaseViewsPage;
