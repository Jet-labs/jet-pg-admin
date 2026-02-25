import { useParams } from "react-router-dom";

const TriggerLayoutLandingPage = () => {
  const { tenantID, databaseSchemaName } = useParams();

  return (
    <div className="text-muted-foreground">TriggerLayoutLandingPage</div>
  );
};

export default TriggerLayoutLandingPage;
