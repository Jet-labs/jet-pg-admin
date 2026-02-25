import React from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { MdFunctions, MdPlayArrow, MdEdit, MdCode } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import {
  getStoredProcedureByNameAPI,
  executeStoredProcedureAPI,
} from "../../../data/apis/storedProcedure";
import { extractError } from "../../../utils/error";
import { displaySuccess, displayError } from "../../../utils/notification";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { StoredProcedureDeletionForm } from "./storedProcedureDeletionForm";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { EditOutlined } from "@ant-design/icons";

export const StoredProcedureView = ({ tenantID, databaseSchemaName, procedureName }) => {
  const navigate = useNavigate();
  const [args, setArgs] = React.useState([]);
  const [executed, setExecuted] = React.useState(false);

  const {
    isLoading: isLoadingProc,
    isFetching: isFetchingProc,
    isRefetching: isRefetchingProc,
    data: procDetails,
    error: procError,
    refetch: refetchProc,
  } = useQuery({
    queryKey: [CONSTANTS.QUERY_KEYS.STORED_PROCEDURE_DETAIL, tenantID, databaseSchemaName, procedureName],
    queryFn: () => getStoredProcedureByNameAPI({ tenantID, databaseSchemaName, procedureName }),
    refetchOnWindowFocus: false,
  });

  const { mutate: executeProcedure, isPending: isExecuting } = useMutation({
    mutationFn: () => executeStoredProcedureAPI({ tenantID, databaseSchemaName, procedureName, args }),
    onSuccess: () => {
      setExecuted(true);
      displaySuccess(CONSTANTS.STRINGS.PROCEDURE_EXECUTED_SUCCESS || "Procedure executed successfully");
    },
    onError: (err) => {
      displayError(`${CONSTANTS.STRINGS.PROCEDURE_EXECUTE_ERROR || "Execution failed"}: ${extractError(err)}`);
    },
  });

  React.useEffect(() => {
    if (procDetails?.parameters) {
      setArgs(procDetails.parameters.filter(p => p.mode === "IN" || p.mode === "INOUT").map(() => ""));
    }
  }, [procDetails]);

  const inputParams = procDetails?.parameters?.filter(p => p.mode === "IN" || p.mode === "INOUT") || [];

  return (
    <section className="max-w-4xl w-full h-max p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-50 rounded">
            <MdFunctions size={24} className="text-amber-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{procedureName}</h1>
            <p className="text-sm text-muted-foreground">
              Procedure • {procDetails?.language || "Unknown"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => navigate(CONSTANTS.ROUTES.EDIT_STORED_PROCEDURE.path(tenantID, databaseSchemaName, procedureName))}
            variant="outline"
            size="middle"
            icon={<EditOutlined />}
          >
            {CONSTANTS.STRINGS.UPDATE_STORED_PROCEDURE_BUTTON_TEXT}
          </Button>
          <StoredProcedureDeletionForm
            tenantID={tenantID}
            databaseSchemaName={databaseSchemaName}
            procedureName={procedureName}
          />
        </div>
      </div>

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingProc}
        isFetching={isFetchingProc}
        isRefetching={isRefetchingProc}
        refetch={refetchProc}
        error={procError}
      >
        {procDetails && (
          <>
            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-card p-4 rounded border border-border">
                <h3 className="text-base font-medium text-foreground mb-3">Properties</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium bg-amber-50 px-2 py-0.5 rounded text-amber-700">Procedure</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Language:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{procDetails.language}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Security Definer:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{procDetails.security_definer ? "Yes" : "No"}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-4 pt-4 border-t border-border">
                  Procedures use CALL syntax and can control transactions (COMMIT/ROLLBACK)
                </p>
              </div>

              <div className="bg-card p-4 rounded border border-border flex flex-col">
                <h3 className="text-base font-medium text-foreground mb-3">Parameters ({procDetails.parameters?.length || 0})</h3>
                <div className="flex-1 overflow-auto max-h-48 pr-2">
                  {procDetails.parameters && procDetails.parameters.length > 0 ? (
                    <div className="space-y-1">
                      {procDetails.parameters.map((param, i) => (
                        <div key={i} className="flex justify-between items-center text-sm py-1 border-b border-slate-50 last:border-0">
                          <span className="font-mono text-slate-700 font-medium">{param.name || `param_${i+1}`}</span>
                          <span className="text-xs text-slate-500 bg-slate-100/50 px-1.5 py-0.5 rounded">
                            {param.mode} {param.type}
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
                <MdPlayArrow className="text-amber-600" /> Execute Procedure (CALL)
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
                    onClick={() => executeProcedure()}
                    disabled={isExecuting}
                    loading={isExecuting}
                    variant="warning"
                    size="sm"
                  >
                    {!isExecuting && <MdPlayArrow size={16} className="mr-1.5" />}
                    Execute Now
                  </Button>
                </div>
              </div>

              {executed && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded text-sm text-green-700 flex items-center gap-2">
                  <span>✨</span>
                  Procedure executed successfully. Note: Procedures do not return result sets like functions do.
                </div>
              )}
            </div>

            {/* Source Code */}
            <div className="bg-card p-4 rounded border border-border">
              <h3 className="text-base font-medium text-foreground mb-3 flex items-center gap-2">
                <MdCode className="text-amber-600" /> Source Code
              </h3>
              <pre className="bg-surface-50 p-4 rounded text-sm font-mono text-slate-700 overflow-auto max-h-96 border border-border/50">
                {procDetails.source_code}
              </pre>
            </div>
          </>
        )}
      </ReactQueryLoadingErrorWrapper>
    </section>
  );
};
