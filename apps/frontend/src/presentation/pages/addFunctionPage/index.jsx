import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { MdAdd, MdDelete } from "react-icons/md";
import { TbMathFunction } from "react-icons/tb";
import { createFunctionAPI } from "../../../data/apis/databaseFunction";
import { useFunctionsActions } from "../../../logic/contexts/functionsContext";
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

const AddFunctionPage = () => {
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const { refetchFunctions } = useFunctionsActions();

  const [functionName, setFunctionName] = useState("");
  const [returnType, setReturnType] = useState("void");
  const [returnsSet, setReturnsSet] = useState(false);
  const [language, setLanguage] = useState("plpgsql");
  const [volatility, setVolatility] = useState("VOLATILE");
  const [securityDefiner, setSecurityDefiner] = useState(false);
  const [strict, setStrict] = useState(false);
  const [orReplace, setOrReplace] = useState(false);
  const [parameters, setParameters] = useState([]);
  const [body, setBody] = useState("BEGIN\n  -- Your code here\n  RETURN;\nEND;");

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

  const { mutate: createFunction, isPending } = useMutation({
    mutationFn: () => createFunctionAPI({
      tenantID,
      databaseSchemaName,
      functionName,
      parameters,
      returnType,
      language,
      body,
      volatility,
      securityDefiner,
      strict,
      orReplace,
      returnsSet,
    }),
    onSuccess: () => {
      displaySuccess("Function created successfully");
      refetchFunctions();
      navigate(CONSTANTS.ROUTES.VIEW_FUNCTION_BY_NAME.path(tenantID, databaseSchemaName, functionName));
    },
    onError: (err) => {
      displayError(`Failed to create function: ${extractError(err)}`);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!functionName.trim()) {
      displayError("Function name is required");
      return;
    }
    if (!body.trim()) {
      displayError("Function body is required");
      return;
    }
    createFunction();
  };

  return (
    <div className="p-4 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">


        // ... (imports remain)

        {/* Header */}
        <PageHeader
          title="Create Function"
          subtitle={`Create a new function in ${databaseSchemaName}`}
          icon={TbMathFunction}
        />

        <form onSubmit={handleSubmit}>
          {/* Basic Info */}
          <FormSection title="Basic Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <FormInput
                  label="Function Name"
                  required
                  value={functionName}
                  onChange={(e) => setFunctionName(e.target.value)}
                  placeholder="my_function"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Language</label>
                <Select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="plpgsql">PL/pgSQL</option>
                  <option value="sql">SQL</option>
                  <option value="plpython3u">PL/Python</option>
                  <option value="plv8">PLV8 (JavaScript)</option>
                </Select>
              </div>
              <div>
                <FormInput
                  label="Return Type"
                  value={returnType}
                  onChange={(e) => setReturnType(e.target.value)}
                  placeholder="void"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Volatility</label>
                <Select
                  value={volatility}
                  onChange={(e) => setVolatility(e.target.value)}
                >
                  <option value="VOLATILE">VOLATILE</option>
                  <option value="STABLE">STABLE</option>
                  <option value="IMMUTABLE">IMMUTABLE</option>
                </Select>
              </div>
            </div>
          </FormSection>

          {/* Options */}
          <FormSection title="Options">
            <div className="flex flex-wrap gap-4">
              <Checkbox checked={orReplace} onChange={(e) => setOrReplace(e.target.checked)}>
                <span className="text-sm text-slate-600">OR REPLACE</span>
              </Checkbox>
              <Checkbox checked={returnsSet} onChange={(e) => setReturnsSet(e.target.checked)}>
                <span className="text-sm text-slate-600">RETURNS SETOF</span>
              </Checkbox>
              <Checkbox checked={strict} onChange={(e) => setStrict(e.target.checked)}>
                <span className="text-sm text-slate-600">STRICT</span>
              </Checkbox>
              <Checkbox checked={securityDefiner} onChange={(e) => setSecurityDefiner(e.target.checked)}>
                <span className="text-sm text-slate-600">SECURITY DEFINER</span>
              </Checkbox>
            </div>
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
                      onChange={(e) => updateParameter(i, "mode", e.target.value)}
                      className="w-24"
                    >
                      <option value="IN">IN</option>
                      <option value="OUT">OUT</option>
                      <option value="INOUT">INOUT</option>
                      <option value="VARIADIC">VARIADIC</option>
                    </Select>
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

          {/* Function Body */}
          <FormSection>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Function Body <span className="text-red-500">*</span>
            </label>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={12}
              className="font-mono"
            />
            <p className="text-xs text-slate-400 mt-2">
              For PL/pgSQL: include BEGIN...END block. For SQL: just the SQL statements.
            </p>
          </FormSection>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="submit"
              disabled={isPending}
              loading={isPending}
            >
              Create Function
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

export default AddFunctionPage;
