import React from "react";
import PropTypes from "prop-types";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const DatabaseViewEditor = ({ viewEditorForm, isUpdate = false }) => {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">View Name *</span>
            <Input
              required
              name="viewName"
              placeholder="my_view"
              value={viewEditorForm.values.viewName}
              onChange={viewEditorForm.handleChange}
              onBlur={viewEditorForm.handleBlur}
            />
            {viewEditorForm.errors.viewName && <span className="text-xs text-destructive">{viewEditorForm.errors.viewName}</span>}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Options</CardTitle>
        </CardHeader>
        <CardContent className="pt-4 grid grid-cols-2 md:grid-cols-2 gap-4 items-center">
          {!isUpdate && (
            <Checkbox
                className="col-span-1"
              checked={viewEditorForm.values.orReplace}
              onChange={(e) => viewEditorForm.setFieldValue("orReplace", e.target.checked)}
            >
              <span className="text-xs text-muted-foreground">OR REPLACE</span>
            </Checkbox>
          )}
          <Checkbox
            className="col-span-1"
            checked={viewEditorForm.values.materialized}
            onChange={(e) => viewEditorForm.setFieldValue("materialized", e.target.checked)}
            disabled={isUpdate}
          >
            <span className="text-xs text-muted-foreground">
              {isUpdate ? "MATERIALIZED (Cannot be changed here)" : "MATERIALIZED"}
            </span>
          </Checkbox>
          <div className="flex flex-col col-span-2 gap-1 min-w-[200px]">
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Check Option</span>
            <Select
              style={{ width: "100%" }}
              value={viewEditorForm.values.checkOption}
              onChange={(val) => viewEditorForm.setFieldValue("checkOption", val)}
              disabled={viewEditorForm.values.materialized}
              options={[
                { label: "None", value: "" },
                { label: "LOCAL", value: "LOCAL" },
                { label: "CASCADED", value: "CASCADED" },
              ]}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">SELECT Query *</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <Textarea
            required
            name="selectQuery"
            value={viewEditorForm.values.selectQuery}
            onChange={viewEditorForm.handleChange}
            onBlur={viewEditorForm.handleBlur}
            placeholder="SELECT column1, column2 FROM table_name WHERE condition"
            rows={10}
            className="font-mono text-sm"
          />
          {viewEditorForm.errors.selectQuery && <span className="text-xs text-destructive mt-1 block">{viewEditorForm.errors.selectQuery}</span>}
          <p className="text-xs text-muted-foreground mt-2">
            {isUpdate 
              ? "Edit the SELECT statement that defines the view. Updates will run CREATE OR REPLACE VIEW."
              : "Enter the SELECT statement that defines the view (without CREATE VIEW)."
            }
          </p>
        </CardContent>
      </Card>

      {!isUpdate && (
        <div className="bg-surface-50 p-4 rounded border border-border">
          <h3 className="font-medium text-sm text-slate-600 mb-2">SQL Preview</h3>
          <pre className="text-xs font-mono text-foreground whitespace-pre-wrap">
            {viewEditorForm.values.materialized ? "CREATE" : (viewEditorForm.values.orReplace ? "CREATE OR REPLACE" : "CREATE")}
            {viewEditorForm.values.materialized ? " MATERIALIZED VIEW" : " VIEW"} "{viewEditorForm.values.databaseSchemaName || "schema"}"."{viewEditorForm.values.viewName || "view_name"}"{"\n"}
            AS {viewEditorForm.values.selectQuery}
            {!viewEditorForm.values.materialized && viewEditorForm.values.checkOption ? `\nWITH ${viewEditorForm.values.checkOption} CHECK OPTION` : ""}
          </pre>
        </div>
      )}
    </div>
  );
};

DatabaseViewEditor.propTypes = {
  viewEditorForm: PropTypes.object.isRequired,
  isUpdate: PropTypes.bool,
};
