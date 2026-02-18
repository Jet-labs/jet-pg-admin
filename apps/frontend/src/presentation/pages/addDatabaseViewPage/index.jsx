import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdTableView } from "react-icons/md";
import { createDatabaseViewAPI } from "../../../data/apis/databaseView";
import { useDatabaseViewsActions } from "../../../logic/contexts/databaseViewsContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../../components/ui/pageHeader";
import { FormSection } from "../../components/ui/formSection";
import { FormInput } from "../../components/ui/formInput";
import Button from "../../components/ui/button";
import Select from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Checkbox } from "../../components/ui/checkbox";

const AddDatabaseViewPage = () => {
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refetchDatabaseViews } = useDatabaseViewsActions();

  const [viewName, setViewName] = useState("");
  const [selectQuery, setSelectQuery] = useState("SELECT ");
  const [orReplace, setOrReplace] = useState(false);
  const [materialized, setMaterialized] = useState(false);
  const [checkOption, setCheckOption] = useState("");

  const { mutate: createView, isPending } = useMutation({
    mutationFn: () => createDatabaseViewAPI({
      tenantID,
      databaseSchemaName,
      viewName,
      selectQuery,
      orReplace,
      materialized,
      checkOption: checkOption || null,
    }),
    onSuccess: () => {
      displaySuccess("View created successfully");
      refetchDatabaseViews();
      navigate(CONSTANTS.ROUTES.VIEW_DATABASE_VIEW_BY_NAME.path(tenantID, databaseSchemaName, viewName));
    },
    onError: (err) => {
      displayError(`Failed to create view: ${extractError(err)}`);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!viewName.trim()) {
      displayError("View name is required");
      return;
    }
    if (!selectQuery.trim()) {
      displayError("SELECT query is required");
      return;
    }
    createView();
  };

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">


        // ... (imports remain)

        {/* Header */}
        <PageHeader
          title="Create View"
          subtitle={`Create a new database view in ${databaseSchemaName}`}
          icon={MdTableView}
        />

        <form onSubmit={handleSubmit}>
          {/* View Name */}
          <FormSection>
            <FormInput
              label="View Name"
              required
              value={viewName}
              onChange={(e) => setViewName(e.target.value)}
              placeholder="my_view"
            />
          </FormSection>

          {/* Options */}
          <FormSection title="Options">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Checkbox
                checked={orReplace}
                onChange={(e) => setOrReplace(e.target.checked)}
              >
                <span className="text-sm text-slate-600">OR REPLACE</span>
              </Checkbox>
              <Checkbox
                checked={materialized}
                onChange={(e) => setMaterialized(e.target.checked)}
              >
                <span className="text-sm text-slate-600">MATERIALIZED</span>
              </Checkbox>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Check Option</label>
                <Select
                  value={checkOption}
                  onChange={(value) => setCheckOption(value)}
                  disabled={materialized}
                  options={[
                    { label: "None", value: "" },
                    { label: "LOCAL", value: "LOCAL" },
                    { label: "CASCADED", value: "CASCADED" },
                  ]}
                />
              </div>
            </div>
          </FormSection>

          {/* SELECT Query */}
          <FormSection>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              SELECT Query <span className="text-red-500">*</span>
            </label>
            <Textarea
              value={selectQuery}
              onChange={(e) => setSelectQuery(e.target.value)}
              placeholder="SELECT column1, column2 FROM table_name WHERE condition"
              rows={10}
              className="font-mono"
            />
            <p className="text-xs text-slate-400 mt-2">
              Enter the SELECT statement that defines the view (without CREATE VIEW).
            </p>
          </FormSection>

          {/* Preview */}
          <div className="bg-slate-50 p-4 rounded border border-slate-200 mb-4">
            <h3 className="font-medium text-slate-600 mb-2">SQL Preview</h3>
            <pre className="text-sm font-mono text-slate-700 whitespace-pre-wrap">
              {materialized ? "CREATE" : (orReplace ? "CREATE OR REPLACE" : "CREATE")}
              {materialized ? " MATERIALIZED VIEW" : " VIEW"} "{databaseSchemaName}"."{viewName || "view_name"}"{"\n"}
              AS {selectQuery}
              {!materialized && checkOption ? `\nWITH ${checkOption} CHECK OPTION` : ""}
            </pre>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create View
            </Button>
            <Button
              type="button"
              onClick={() => navigate(-1)}
              variant="outline"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDatabaseViewPage;
