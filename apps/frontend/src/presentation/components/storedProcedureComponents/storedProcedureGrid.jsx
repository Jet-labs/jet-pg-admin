import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Spinner } from "../ui/spinner";
import { MdSettings, MdChevronRight, MdEdit } from "react-icons/md";
import { getAllStoredProceduresAPI } from "../../../data/apis/storedProcedure";
import { CONSTANTS } from "../../../constants";
import { extractError } from "../../../utils/error";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { FaSearch } from "react-icons/fa";

export const StoredProcedureGrid = ({ tenantID, databaseSchemaName }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    isLoading,
    data: storedProcedures,
    error,
  } = useQuery({
    queryKey: ["STORED_PROCEDURES", tenantID, databaseSchemaName],
    queryFn: () => getAllStoredProceduresAPI({ tenantID, databaseSchemaName }),
    refetchOnWindowFocus: false,
    enabled: !!tenantID && !!databaseSchemaName,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Spinner size="small" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-destructive/10 border border-red-200 text-destructive rounded m-4">
        <h3 className="font-semibold mb-1">Error loading procedures</h3>
        <p className="text-sm">{extractError(error)}</p>
      </div>
    );
  }

  const allProcedures = storedProcedures || [];
  const filteredProcedures = searchQuery
    ? allProcedures.filter((proc) =>
        proc.procedure_name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allProcedures;

  return (
    <div className="bg-card rounded border border-border mt-3">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-foreground">
            All Procedures ({allProcedures.length})
            </h2>
            <p className="text-xs text-slate-400">
                True PostgreSQL procedures (11+) that use CALL syntax
            </p>
        </div>
        <div className="relative w-64">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs z-10" />
          <Input
            type="text"
            placeholder="Search procedures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-surface-50 h-8 text-sm"
          />
        </div>
      </div>

      <div className="overflow-y-auto max-h-[500px]">
        {filteredProcedures.length > 0 ? (
          <ul className="divide-y divide-slate-100">
            {filteredProcedures.map((proc) => (
              <li
                key={proc.procedure_name}
                className="bg-card group hover:bg-primary/5 transition-colors"
              >
                <Button
                  variant="ghost"
                  onClick={() =>
                    navigate(
                      CONSTANTS.ROUTES.VIEW_STORED_PROCEDURE_BY_NAME.path(
                        tenantID,
                        databaseSchemaName,
                        proc.procedure_name
                      )
                    )
                  }
                  className="w-full justify-start text-left p-3 h-auto"
                >
                  <div className="w-10 h-10 rounded bg-amber-50 text-amber-600 mr-3 flex items-center justify-center shrink-0">
                    <MdSettings size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate flex items-center gap-2">
                       {proc.procedure_name}
                       <span className="text-slate-400 font-normal truncate max-w-[200px]">({proc.arguments || ""})</span>
                    </div>
                    {proc.description && (
                      <div className="text-xs text-muted-foreground truncate max-w-md mt-1">
                        {proc.description}
                      </div>
                    )}
                    <div className="flex gap-3 mt-1.5">
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                        procedure
                      </span>
                      <span className="text-slate-400 text-xs mt-0.5">
                        {proc.language}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Adjust if we have specific edit paths for procedures
                        navigate(
                          CONSTANTS.ROUTES.EDIT_STORED_PROCEDURE.path(
                            tenantID,
                            databaseSchemaName,
                            proc.procedure_name
                          )
                        );
                      }}
                      className="h-8 w-8 text-slate-400 hover:text-primary"
                      title="Edit procedure"
                    >
                      <MdEdit size={14} />
                    </Button>
                    <MdChevronRight size={20} className="text-slate-400" />
                  </div>
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <MdSettings size={36} className="mb-2 text-slate-300" />
            <p className="text-sm">
              No procedures found {searchQuery ? "matching search" : "in this schema"}
            </p>
            <p className="text-xs text-slate-400 mt-1">Procedures require PostgreSQL 11+</p>
          </div>
        )}
      </div>
      {filteredProcedures.length > 0 && (
        <div className="p-3 border-t border-border bg-surface-50">
          <p className="text-xs text-muted-foreground text-center">
            Showing {filteredProcedures.length} of {allProcedures.length} procedures
          </p>
        </div>
      )}
    </div>
  );
};
