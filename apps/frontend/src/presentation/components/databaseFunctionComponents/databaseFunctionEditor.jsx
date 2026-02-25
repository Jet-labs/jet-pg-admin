import React from "react";
import PropTypes from "prop-types";
import { MdAdd, MdDelete } from "react-icons/md";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import Select from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const LANGUAGE_OPTIONS = [
  { label: "PL/pgSQL", value: "plpgsql" },
  { label: "SQL", value: "sql" },
  { label: "PL/Python", value: "plpython3u" },
  { label: "PLV8 (JavaScript)", value: "plv8" },
];

const VOLATILITY_OPTIONS = [
  { label: "VOLATILE", value: "VOLATILE" },
  { label: "STABLE", value: "STABLE" },
  { label: "IMMUTABLE", value: "IMMUTABLE" },
];

const PARAM_MODE_OPTIONS = [
  { label: "IN", value: "IN" },
  { label: "OUT", value: "OUT" },
  { label: "INOUT", value: "INOUT" },
  { label: "VARIADIC", value: "VARIADIC" },
];

export const DatabaseFunctionEditor = ({ functionEditorForm }) => {
  const addParameter = () => {
    functionEditorForm.setFieldValue("parameters", [
      ...functionEditorForm.values.parameters,
      { name: "", type: "text", mode: "IN", default: "" },
    ]);
  };

  const removeParameter = (index) => {
    const updated = [...functionEditorForm.values.parameters];
    updated.splice(index, 1);
    functionEditorForm.setFieldValue("parameters", updated);
  };

  const updateParameter = (index, field, value) => {
    functionEditorForm.setFieldValue(`parameters[${index}].${field}`, value);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Basic Info */}
      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Function Name *</span>
            <Input
              required
              name="functionName"
              placeholder="my_function"
              value={functionEditorForm.values.functionName}
              onChange={functionEditorForm.handleChange}
              onBlur={functionEditorForm.handleBlur}
            />
          </div>
          <div>
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Language</span>
            <Select
              style={{ width: "100%" }}
              options={LANGUAGE_OPTIONS}
              value={functionEditorForm.values.language}
              onChange={(val) => functionEditorForm.setFieldValue("language", val)}
            />
          </div>
          <div>
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Return Type</span>
            <Input
              name="returnType"
              placeholder="void"
              value={functionEditorForm.values.returnType}
              onChange={functionEditorForm.handleChange}
              onBlur={functionEditorForm.handleBlur}
            />
          </div>
          <div>
            <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Volatility</span>
            <Select
              style={{ width: "100%" }}
              options={VOLATILITY_OPTIONS}
              value={functionEditorForm.values.volatility}
              onChange={(val) => functionEditorForm.setFieldValue("volatility", val)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Options */}
      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Options</CardTitle>
        </CardHeader>
        <CardContent className="pt-4 flex flex-wrap gap-4 items-center">
          <Checkbox
            checked={functionEditorForm.values.orReplace}
            onChange={(e) => functionEditorForm.setFieldValue("orReplace", e.target.checked)}
          >
            <span className="text-xs text-muted-foreground">OR REPLACE</span>
          </Checkbox>
          <Checkbox
            checked={functionEditorForm.values.returnsSet}
            onChange={(e) => functionEditorForm.setFieldValue("returnsSet", e.target.checked)}
          >
            <span className="text-xs text-muted-foreground">RETURNS SETOF</span>
          </Checkbox>
          <Checkbox
            checked={functionEditorForm.values.strict}
            onChange={(e) => functionEditorForm.setFieldValue("strict", e.target.checked)}
          >
            <span className="text-xs text-muted-foreground">STRICT</span>
          </Checkbox>
          <Checkbox
            checked={functionEditorForm.values.securityDefiner}
            onChange={(e) => functionEditorForm.setFieldValue("securityDefiner", e.target.checked)}
          >
            <span className="text-xs text-muted-foreground">SECURITY DEFINER</span>
          </Checkbox>
        </CardContent>
      </Card>

      {/* Parameters */}
      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <div className="flex justify-between items-center">
            <CardTitle className="text-sm">Parameters</CardTitle>
            <Button type="button" onClick={addParameter} variant="secondary" size="xs">
              <MdAdd className="h-3 w-3 mr-1" /> Add Parameter
            </Button>
          </div>
        </CardHeader>
        <CardContent className="pt-4 flex flex-col gap-3">
          {(!functionEditorForm.values.parameters || functionEditorForm.values.parameters.length === 0) ? (
            <p className="text-sm text-muted-foreground">No parameters defined</p>
          ) : (
            functionEditorForm.values.parameters.map((param, index) => (
              <div key={`param_${index}`} className="flex flex-col gap-3 p-3 border border-border rounded bg-muted/10 relative">
                <div className="absolute top-2 right-2 z-10">
                  <Button type="button" onClick={() => removeParameter(index)} color="danger" variant="filled" icon={<MdDelete />} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pr-8">
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Mode</span>
                    <Select
                      style={{ width: "100%" }}
                      options={PARAM_MODE_OPTIONS}
                      value={param.mode}
                      onChange={(val) => updateParameter(index, "mode", val)}
                    />
                  </div>
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Name</span>
                    <Input
                      placeholder="param_name"
                      value={param.name}
                      onChange={(e) => updateParameter(index, "name", e.target.value)}
                    />
                  </div>
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Type</span>
                    <Input
                      placeholder="text"
                      value={param.type}
                      onChange={(e) => updateParameter(index, "type", e.target.value)}
                    />
                  </div>
                  <div>
                    <span className="block mb-1 text-[10px] uppercase font-semibold text-muted-foreground">Default</span>
                    <Input
                      placeholder="default value"
                      value={param.default}
                      onChange={(e) => updateParameter(index, "default", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Function Body */}
      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-sm">Function Body *</CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <Textarea
            required
            name="body"
            value={functionEditorForm.values.body}
            onChange={functionEditorForm.handleChange}
            onBlur={functionEditorForm.handleBlur}
            rows={12}
            className="font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground mt-2">
            For PL/pgSQL: include BEGIN...END block. For SQL: just the SQL statements.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

DatabaseFunctionEditor.propTypes = {
  functionEditorForm: PropTypes.object.isRequired,
};
