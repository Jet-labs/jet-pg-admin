import React from "react";
import { useParams } from "react-router-dom";
import { DatabaseViewView } from "../../components/databaseViewComponents/databaseViewView";

const ViewDatabaseViewDetailPage = () => {
  const { tenantID, databaseSchemaName, databaseViewName } = useParams();

  return (
    <div className="flex w-full h-full flex-col justify-start items-center overflow-y-auto">
      {databaseViewName && (
        <DatabaseViewView
          key={`view_${tenantID}.${databaseSchemaName}.${databaseViewName}`}
          tenantID={tenantID}
          databaseSchemaName={databaseSchemaName}
          databaseViewName={databaseViewName}
        />
      )}
    </div>
  );
};

export default ViewDatabaseViewDetailPage;
