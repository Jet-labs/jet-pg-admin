import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { MdFunctions, MdAdd, MdDelete } from "react-icons/md";
import { createStoredProcedureAPI } from "../../../data/apis/storedProcedure";
import { useStoredProceduresActions } from "../../../logic/contexts/storedProceduresContext";
import { displaySuccess, displayError } from "../../../utils/notification";
import { extractError } from "../../../utils/error";
import { CONSTANTS } from "../../../constants";
import { PageHeader } from "../../components/ui/pageHeader";
import { FormSection } from "../../components/ui/formSection";
import { FormInput } from "../../components/ui/formInput";
import Button from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import Select from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { Checkbox } from "../../components/ui/checkbox";

const AddStoredProcedurePage = () => {
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const { refetchStoredProcedures } = useStoredProceduresActions();

  const [procedureName, setProcedureName] = useState("");
  const [language, setLanguage] = useState("plpgsql");
  const [securityDefiner, setSecurityDefiner] = useState(false);
  const [orReplace, setOrReplace] = useState(false);
  const [parameters, setParameters] = useState([]);
  const [body, setBody] = useState("BEGIN\n  -- Your code here\n  -- Procedures can COMMIT/ROLLBACK\nEND;");

  const addParameter = () => {
    setParameters([...parameters, { name: "", type: "text", mode: "IN", default: "" }]);
  };

  const removeParameter = (index) => {
    setParameters(parameters.filter((_, i) => i !== index));
  };

  const updateParameter = (index, field, value) => {
    const updated = [...parameters];
    updated[index][field] = value;
    setParameters(updated);
  };

  const { mutate: createProcedure, isPending } = useMutation({
    mutationFn: () => createStoredProcedureAPI({
      tenantID,
      databaseSchemaName,
      procedureName,
      parameters,
      language,
      body,
      securityDefiner,
      orReplace,
    }),
    onSuccess: () => {
      displaySuccess("Procedure created successfully");
      refetchStoredProcedures();
      navigate(CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(tenantID, databaseSchemaName, procedureName));
    },
    onError: (err) => {
      displayError(`Failed to create procedure: ${extractError(err)}`);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!procedureName.trim()) {
      displayError("Procedure name is required");
      return;
    }
    if (!body.trim()) {
      displayError("Procedure body is required");
      return;
    }
    createProcedure();
  };

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">


        // ... (imports remain)

        {/* Header */}
        <PageHeader
          title="Create Procedure"
          subtitle={`Create a new procedure in ${databaseSchemaName}`}
          icon={MdFunctions}
        />

        <form onSubmit={handleSubmit}>
          {/* Basic Info */}
          <FormSection title="Basic Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <FormInput
                  label="Procedure Name"
                  required
                  value={procedureName}
                  onChange={(e) => setProcedureName(e.target.value)}
                  placeholder="my_procedure"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Language</label>
                <Select
                  value={language}
                  onChange={(value) => setLanguage(value)}
                  options={[
                    { label: "PL/pgSQL", value: "plpgsql" },
                    { label: "SQL", value: "sql" },
                  ]}
                />
              </div>
            </div>
          </FormSection>

          {/* Options */}
          <FormSection title="Options">
            <div className="flex flex-wrap gap-4">
              <Checkbox checked={orReplace} onChange={(e) => setOrReplace(e.target.checked)}>
                <span className="text-sm text-slate-600">OR REPLACE</span>
              </Checkbox>
              <Checkbox checked={securityDefiner} onChange={(e) => setSecurityDefiner(e.target.checked)}>
                <span className="text-sm text-slate-600">SECURITY DEFINER</span>
              </Checkbox>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Note: Procedures don&apos;t have return types or volatility settings (unlike functions)
            </p>
          </FormSection>

          {/* Parameters */}
          <FormSection>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-700">Parameters</h3>
              <Button
                type="button"
                onClick={addParameter}
                variant="ghost"
                size="sm"
                className="text-primary hover:bg-primary/10 hover:text-primary"
              >
                <MdAdd size={16} className="mr-1" /> Add Parameter
              </Button>
            </div>
            {parameters.length === 0 ? (
              <p className="text-sm text-muted-foreground">No parameters defined</p>
            ) : (
              <div className="space-y-2">
                {parameters.map((param, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Select
                      value={param.mode}
                      onChange={(value) => updateParameter(i, "mode", value)}
                      className="w-24"
                      options={[
                        { label: "IN", value: "IN" },
                        { label: "OUT", value: "OUT" },
                        { label: "INOUT", value: "INOUT" },
                      ]}
                    />
                    <Input
                      type="text"
                      value={param.name}
                      onChange={(e) => updateParameter(i, "name", e.target.value)}
                      placeholder="param_name"
                      className="flex-1"
                    />
                    <Input
                      type="text"
                      value={param.type}
                      onChange={(e) => updateParameter(i, "type", e.target.value)}
                      placeholder="type"
                      className="w-32"
                    />
                    <Input
                      type="text"
                      value={param.default}
                      onChange={(e) => updateParameter(i, "default", e.target.value)}
                      placeholder="default"
                      className="w-24"
                    />
                    <Button
                      type="button"
                      onClick={() => removeParameter(i)}
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <MdDelete size={18} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </FormSection>

          {/* Procedure Body */}
          <FormSection>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Procedure Body <span className="text-red-500">*</span>
            </label>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={12}
              className="font-mono"
            />
            <p className="text-xs text-slate-400 mt-2">
              Procedures can use COMMIT and ROLLBACK for transaction control (unlike functions)
            </p>
          </FormSection>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create Procedure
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

export default AddStoredProcedurePage;
