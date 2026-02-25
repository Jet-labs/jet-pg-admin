import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Spinner } from "../ui/spinner";
import { MdTableView, MdChevronRight, MdEdit } from "react-icons/md";
import { getAllDatabaseViewsAPI } from "../../../data/apis/databaseView";
import { CONSTANTS } from "../../../constants";
import { extractError } from "../../../utils/error";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { FaSearch } from "react-icons/fa";

export const DatabaseViewGrid = ({ tenantID, databaseSchemaName }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    isLoading,
    data: databaseViews,
    error,
  } = useQuery({
    queryKey: ["DATABASE_VIEWS", tenantID, databaseSchemaName],
    queryFn: () => getAllDatabaseViewsAPI({ tenantID, databaseSchemaName }),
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
        <h3 className="font-semibold mb-1">Error loading views</h3>
        <p className="text-sm">{extractError(error)}</p>
      </div>
    );
  }

  const allViews = databaseViews || [];
  const filteredViews = searchQuery
    ? allViews.filter((view) =>
      view.view_name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : allViews;

  return (
    <div className="bg-card rounded border border-border mt-3">
      <div className="p-4 border-b border-border flex justify-between items-center">
        <h2 className="text-base font-semibold text-foreground">
          All Views ({allViews.length})
        </h2>
        <div className="relative w-64">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs z-10" />
          <Input
            type="text"
            placeholder="Search views..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-surface-50 h-8 text-sm"
          />
        </div>
      </div>

      <div className="overflow-y-auto max-h-[500px]">
        {filteredViews.length > 0 ? (
          <ul className="divide-y divide-slate-100">
            {filteredViews.map((view) => (
              <li key={view.view_name} className="bg-card group hover:bg-primary/5 transition-colors">
                <Button
                  variant="ghost"
                  onClick={() =>
                    navigate(
                      CONSTANTS.ROUTES.VIEW_DATABASE_VIEW_BY_NAME.path(
                        tenantID,
                        databaseSchemaName,
                        view.view_name
                      )
                    )
                  }
                  className="w-full justify-start text-left p-3 h-auto"
                >
                  <div className="w-10 h-10 rounded bg-surface-100 text-primary bg-primary/10 mr-3 flex items-center justify-center shrink-0">
                    <MdTableView size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">
                      {view.view_name}
                    </div>
                    {view.description && (
                      <div className="text-xs text-muted-foreground truncate max-w-md">
                        {view.description}
                      </div>
                    )}
                    <div className="text-xs mt-1 text-slate-400 flex gap-2">
                       <span className="px-1.5 py-0.5 rounded bg-surface-100">
                         {view.is_updatable === "YES" ? "Updatable" : "Read-only"}
                       </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(
                            CONSTANTS.ROUTES.UPDATE_DATABASE_VIEW.path(
                              tenantID,
                              databaseSchemaName,
                              view.view_name
                            )
                          );
                        }}
                        className="h-8 w-8 text-slate-400 hover:text-primary"
                        title="Edit view"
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
            <MdTableView size={36} className="mb-2 text-slate-300" />
            <p className="text-sm">No views found {searchQuery ? "matching search" : "in this schema"}</p>
          </div>
        )}
      </div>
      {filteredViews.length > 0 && (
        <div className="p-3 border-t border-border bg-surface-50">
          <p className="text-xs text-muted-foreground text-center">
            Showing {filteredViews.length} of {allViews.length} views
          </p>
        </div>
      )}
    </div>
  );
};
