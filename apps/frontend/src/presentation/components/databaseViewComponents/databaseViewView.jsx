import { useQuery } from "@tanstack/react-query";
import React from "react";
import { MdTableView } from "react-icons/md";
import { getDatabaseViewByNameAPI, queryDatabaseViewAPI } from "../../../data/apis/databaseView";
import { Button } from "../ui/button";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { DatabaseViewDeletionForm } from "./databaseViewDeletionForm";

export const DatabaseViewView = ({ tenantID, databaseSchemaName, databaseViewName }) => {
  const [showData, setShowData] = React.useState(false);

  const {
    isLoading: isLoadingView,
    isFetching: isFetchingView,
    isRefetching: isRefetchingView,
    data: viewDetails,
    error: viewError,
    refetch: refetchView,
  } = useQuery({
    queryKey: ["DATABASE_VIEW_DETAIL", tenantID, databaseSchemaName, databaseViewName],
    queryFn: () => getDatabaseViewByNameAPI({ tenantID, databaseSchemaName, databaseViewName }),
    refetchOnWindowFocus: false,
  });

  const {
    isLoading: isLoadingData,
    data: viewData,
    refetch: fetchData,
  } = useQuery({
    queryKey: ["DATABASE_VIEW_DATA", tenantID, databaseSchemaName, databaseViewName],
    queryFn: () => queryDatabaseViewAPI({ tenantID, databaseSchemaName, databaseViewName, limit: 50 }),
    refetchOnWindowFocus: false,
    enabled: showData,
  });

  return (
    <section className="max-w-4xl w-full h-max p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded">
            <MdTableView size={24} className="text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">{databaseViewName}</h1>
            <p className="text-sm text-muted-foreground">
              {viewDetails?.is_updatable === "YES" ? "Updatable view" : "Read-only view"}
            </p>
          </div>
        </div>
      </div>

      <ReactQueryLoadingErrorWrapper
        isLoading={isLoadingView}
        isFetching={isFetchingView}
        isRefetching={isRefetchingView}
        refetch={refetchView}
        error={viewError}
      >
        {viewDetails && (
          <>
            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-card p-4 rounded border border-border">
                <h3 className="text-base font-medium text-foreground mb-3">View Properties</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Updatable:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{viewDetails.is_updatable}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Insertable:</span>
                    <span className="font-medium bg-surface-50 px-2 py-0.5 rounded">{viewDetails.is_insertable_into}</span>
                  </div>
                  {viewDetails.description && (
                    <div className="flex justify-between text-sm mt-2 pt-2 border-t border-slate-100">
                      <span className="text-muted-foreground mr-4">Description:</span>
                      <span className="font-medium text-right">{viewDetails.description}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-card p-4 rounded border border-border">
                <h3 className="text-base font-medium text-foreground mb-3">Columns ({viewDetails.columns?.length || 0})</h3>
                <div className="space-y-1 max-h-32 overflow-auto pr-2">
                  {viewDetails.columns?.map((col) => (
                    <div key={col.column_name} className="flex justify-between items-center text-sm py-1.5 border-b border-slate-50 last:border-0">
                      <span className="font-mono text-slate-700">{col.column_name}</span>
                      <span className="text-xs px-1.5 py-0.5 bg-slate-100/50 text-slate-500 rounded">{col.udt_name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* View Definition */}
            <div className="bg-card p-4 rounded border border-border mb-4">
              <h3 className="text-base font-medium text-foreground mb-2">View Definition</h3>
              <pre className="bg-surface-50 p-3 rounded text-sm font-mono text-slate-700 overflow-auto max-h-64 whitespace-pre-wrap">
                {viewDetails.view_definition}
              </pre>
            </div>

            {/* Preview Data */}
            <div className="bg-card p-4 rounded border border-border mb-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-medium text-foreground">Data Preview</h3>
                <Button
                  onClick={() => { setShowData(true); fetchData(); }}
                  size="sm"
                  variant={showData ? "outline" : "default"}
                  loading={isLoadingData}
                >
                  {isLoadingData ? "Loading..." : "Load Data"}
                </Button>
              </div>
              
              {viewData && viewData.rows && (
                <div className="overflow-auto max-h-96 border border-border rounded">
                  <table className="min-w-full text-sm">
                    <thead className="bg-surface-50 sticky top-0">
                      <tr>
                        {viewData.fields?.map((f) => (
                          <th key={f.name} className="px-3 py-2 text-left font-medium text-slate-700 border-b border-border whitespace-nowrap">
                            {f.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {viewData.rows.length > 0 ? (
                        viewData.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-primary/5 transition-colors">
                            {viewData.fields?.map((f) => (
                              <td key={f.name} className="px-3 py-2 text-slate-600 truncate max-w-[200px]" title={String(row[f.name] ?? "")}>
                                {String(row[f.name] ?? "")}
                              </td>
                            ))}
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={viewData.fields?.length || 1} className="px-3 py-6 text-center text-muted-foreground">
                            No data returned
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
              {viewData && (
                <p className="text-xs text-slate-400 mt-2 text-right">
                   Showing {viewData.rowCount} of {viewData.totalCount} rows
                </p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <DatabaseViewDeletionForm
                tenantID={tenantID}
                databaseSchemaName={databaseSchemaName}
                databaseViewName={databaseViewName}
              />
            </div>
          </>
        )}
      </ReactQueryLoadingErrorWrapper>
    </section>
  );
};
