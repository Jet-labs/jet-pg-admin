import React from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { TbMathFunction } from "react-icons/tb";
import { MdPlayArrow, MdEdit, MdCode } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import {
  getFunctionByNameAPI,
  executeFunctionAPI,
} from "../../../data/apis/databaseFunction";
import { extractError } from "../../../utils/error";
import { displaySuccess, displayError } from "../../../utils/notification";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { DatabaseFunctionDeletionForm } from "./databaseFunctionDeletionForm";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { EditOutlined } from "@ant-design/icons";

export const DatabaseFunctionView = ({ tenantID, databaseSchemaName, functionName }) => {
  const navigate = useNavigate();
  const [args, setArgs] = React.useState([]);
  const [result, setResult] = React.useState(null);

  const {
    isLoading: isLoadingFunc,
    isFetching: isFetchingFunc,
    isRefetching: isRefetchingFunc,
    data: funcDetails,
    error: funcError,
    refetch: refetchFunc,
  } = useQuery({
    queryKey: [CONSTANTS.QUERY_KEYS.FUNCTION_DETAIL, tenantID, databaseSchemaName, functionName],
    queryFn: () => getFunctionByNameAPI({ tenantID, databaseSchemaName, functionName }),
    refetchOnWindowFocus: false,
  });

  const { mutate: executeFunction, isPending: isExecuting } = useMutation({
    mutationFn: () => executeFunctionAPI({ tenantID, databaseSchemaName, functionName, args }),
    onSuccess: (data) => {
      setResult(data);
      displaySuccess(CONSTANTS.STRINGS.FUNCTION_EXECUTED_SUCCESS || "Function executed successfully");
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.FUNCTION_EXECUTE_ERROR || "Execution failed"}: ${extractError(err)}`);
    },
  });

  React.useEffect(() => {
    if (funcDetails?.parameters) {
      setArgs(funcDetails.parameters.filter(p => p.mode === "IN" || p.mode === "INOUT").map(() => ""));
    }
  }, [funcDetails]);

  const inputParams = funcDetails?.parameters?.filter(p => p.mode === "IN" || p.mode === "INOUT") || [];

  return (
    <section className="max-w-4xl w-full h-max p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded">
            <TbMathFunction size={24} className="text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{functionName}</h1>
            <p className="text-sm text-muted-foreground">
              Function • {funcDetails?.language || "Unknown"} • → {funcDetails?.return_type || "void"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => navigate(CONSTANTS.ROUTES.UPDATE_FUNCTION.path(tenantID, databaseSchemaName, functionName))}
            variant="outline"
            size="middle"
            icon={<EditOutlined />}
          >
            {CONSTANTS.STRINGS.UPDATE_FUNCTION_BUTTON_TEXT}
          </Button>
          <DatabaseFunctionDeletionForm
            tenantID={tenantID}
            databaseSchemaName={databaseSchemaName}
            functionName={functionName}
          />
        </div>
      </div>

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingFunc}
        isFetching={isFetchingFunc}
        isRefetching={isRefetchingFunc}
        refetch={refetchFunc}
        error={funcError}
      >
        {funcDetails && (
          <>
            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-card p-4 rounded border border-border">
                <h3 className="text-base font-medium text-foreground mb-3">Properties</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Language:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{funcDetails.language}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Volatility:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{funcDetails.volatility}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Returns Set:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{funcDetails.returns_set ? "Yes" : "No"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Strict:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{funcDetails.strict ? "Yes" : "No"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Security Definer:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{funcDetails.security_definer ? "Yes" : "No"}</span>
                  </div>
                </div>
              </div>

              <div className="bg-card p-4 rounded border border-border flex flex-col">
                <h3 className="text-base font-medium text-foreground mb-3">Parameters ({funcDetails.parameters?.length || 0})</h3>
                <div className="flex-1 overflow-auto max-h-48 pr-2">
                  {funcDetails.parameters && funcDetails.parameters.length > 0 ? (
                    <div className="space-y-1">
                      {funcDetails.parameters.map((param, i) => (
                        <div key={i} className="flex justify-between items-center text-sm py-1 border-b border-slate-50 last:border-0">
                          <span className="font-mono text-slate-700 font-medium">{param.name || `param_${i+1}`}</span>
                          <span className="text-xs text-slate-500 bg-slate-100/50 px-1.5 py-0.5 rounded">
                            {param.mode} {param.type} {param.default ? `(def: ${param.default})` : ""}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-sm text-muted-foreground">
                      No parameters defined
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Execute Section */}
            <div className="bg-card p-4 rounded border border-border mb-4">
              <h3 className="text-base font-medium text-foreground mb-3 flex items-center gap-2">
                <MdPlayArrow className="text-primary" /> Execute Function
              </h3>
              
              <div className="bg-surface-50 rounded p-4 border border-border/50">
                {inputParams.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    {inputParams.map((param, i) => (
                      <div key={i}>
                        <Label className="mb-1.5 block text-xs">
                          {param.name || `param_${i+1}`} <span className="text-slate-400 font-normal ml-1">({param.type})</span>
                        </Label>
                        <Input
                          value={args[i] || ""}
                          onChange={(e) => {
                            const newArgs = [...args];
                            newArgs[i] = e.target.value;
                            setArgs(newArgs);
                          }}
                          placeholder={`Enter value for ${param.name || param.type}`}
                          className="bg-card border-slate-200"
                        />
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex justify-end mt-2">
                  <Button
                    onClick={() => executeFunction()}
                    disabled={isExecuting}
                    loading={isExecuting}
                    size="sm"
                  >
                    {!isExecuting && <MdPlayArrow size={16} className="mr-1.5" />}
                    Execute Now
                  </Button>
                </div>
              </div>

              {result && (
                <div className="mt-4 border border-border rounded overflow-hidden">
                  <div className="bg-surface-100 px-3 py-2 border-b border-border flex justify-between items-center">
                    <h4 className="text-sm font-medium text-slate-700">Execution Result</h4>
                    <span className="text-xs text-slate-500">{result.rowCount || 0} rows returned</span>
                  </div>
                  <div className="p-0 overflow-auto max-h-64 bg-card">
                    {result.rows && result.rows.length > 0 ? (
                      <table className="min-w-full text-sm">
                        <thead className="bg-surface-50 sticky top-0">
                          <tr>
                            {result.fields?.map((f) => (
                              <th key={f.name} className="px-3 py-2 text-left font-medium text-slate-600 border-b border-border">
                                {f.name}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {result.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-primary/5 transition-colors">
                              {result.fields?.map((f) => (
                                <td key={f.name} className="px-3 py-2 text-slate-600 max-w-[300px] truncate" title={String(row[f.name] ?? "")}>
                                  {String(row[f.name] ?? "")}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-4 bg-slate-50/50">
                        <pre className="text-xs font-mono text-slate-600 whitespace-pre-wrap">
                          {JSON.stringify(result, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Source Code */}
            <div className="bg-card p-4 rounded border border-border">
              <h3 className="text-base font-medium text-foreground mb-3 flex items-center gap-2">
                <MdCode className="text-primary" /> Source Code
              </h3>
              <pre className="bg-surface-50 p-4 rounded text-sm font-mono text-slate-700 overflow-auto max-h-96 border border-border/50">
                {funcDetails.source_code}
              </pre>
            </div>
          </>
        )}
      </ReactQueryLoadingErrorWrapper>
    </section>
  );
};
