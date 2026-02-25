import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import {
  FaBolt,
  FaCode,
  FaDatabase,
  FaEye,
  FaPlus,
  FaSearch,
  FaTable,
  FaTerminal,
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { getDatabaseMetadataBySchemaAPI } from "../../../data/apis/database";
import { extractError } from "../../../utils/error";
import { Spinner } from "../../components/ui/spinner";
import { CONSTANTS } from "../../../constants";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

import { QuickActionCard } from "../../components/ui/quickActionCard";
import { StatCard } from "../../components/ui/statCard";

const DatabaseSchemaLandingPage = () => {
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: schemaMetadata,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["databaseSchemaMetadata", tenantID, databaseSchemaName],
    queryFn: () =>
      getDatabaseMetadataBySchemaAPI({ tenantID, databaseSchemaName }),
    enabled: !!tenantID && !!databaseSchemaName,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Spinner size="small" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-destructive/10 border border-red-200 text-destructive px-4 py-3 rounded max-w-2xl mx-auto">
          <strong className="font-bold">Error loading schema metadata: </strong>
          <span className="block sm:inline">{extractError(error)}</span>
        </div>
      </div>
    );
  }

  const tableCount = schemaMetadata?.tables?.length || 0;
  const viewCount = schemaMetadata?.views?.length || 0;
  const triggerCount = schemaMetadata?.triggers?.length || 0;

  // Filter tables based on search
  const allTables = schemaMetadata?.tables || [];
  const filteredTables = searchQuery
    ? allTables.filter((table) =>
      (table.databaseTableName || table).toLowerCase().includes(searchQuery.toLowerCase())
    )
    : allTables.slice(0, 8);

  return (
    <div className="bg-surface-50 h-full w-full p-3 overflow-y-auto">
      {/* Header Section */}
      <div className="bg-card rounded border border-border p-4 mb-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded border border-border bg-surface-100 flex items-center justify-center text-muted-foreground mr-3">
              <FaDatabase size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {databaseSchemaName}
              </h1>
              <p className="text-muted-foreground text-sm">Schema Overview</p>
            </div>
          </div>
          <Button
            onClick={() => navigate(CONSTANTS.ROUTES.RAW_SQL_QUERY.path(tenantID))}
            variant="soft"
            size="sm"
          >
            <FaTerminal size={12} className="mr-2" />
            Run SQL Query
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-3">
        <StatCard
          title="Tables"
          count={tableCount}
          icon={<FaTable className="text-primary" />}
          iconBgClass="bg-primary/10"
          subtext="Active Tables"
          onClick={() => navigate(CONSTANTS.ROUTES.VIEW_DATABASE_TABLES.path(tenantID, databaseSchemaName))}
        />
        <StatCard
          title="Views"
          count={viewCount}
          icon={<FaEye className="text-purple-500" />}
          iconBgClass="bg-purple-100"
          subtext="Database Views"
          onClick={() => navigate(CONSTANTS.ROUTES.VIEW_DATABASE_VIEWS.path(tenantID, databaseSchemaName))}
        />
        <StatCard
          title="Triggers"
          count={triggerCount}
          icon={<FaBolt className="text-amber-500" />}
          iconBgClass="bg-amber-100"
          subtext="Event Triggers"
          onClick={() => navigate(CONSTANTS.ROUTES.VIEW_DATABASE_TRIGGERS.path(tenantID, databaseSchemaName))}
        />
        <StatCard
          title="Functions"
          count="--"
          icon={<FaCode className="text-emerald-500" />}
          iconBgClass="bg-emerald-100"
          subtext="SQL Functions"
          onClick={() => navigate(CONSTANTS.ROUTES.VIEW_FUNCTIONS.path(tenantID, databaseSchemaName))}
        />
        <StatCard
          title="Procedures"
          count="--"
          icon={<FaTerminal className="text-rose-500" />}
          iconBgClass="bg-rose-100"
          subtext="Stored Procs"
          onClick={() => navigate(CONSTANTS.ROUTES.VIEW_STORED_PROCEDURES.path(tenantID, databaseSchemaName))}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Quick Actions */}
        <div className="lg:col-span-2 bg-card rounded border border-border p-4">
          <h2 className="text-lg font-medium text-foreground mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <QuickActionCard
              title="New Table"
              description="Create a table visually"
              icon={<FaPlus size={20} className="text-primary" />}
              iconBgClass="bg-primary/10"
              onClick={() => navigate(CONSTANTS.ROUTES.ADD_DATABASE_TABLE.path(tenantID, databaseSchemaName))}
            />
            <QuickActionCard
              title="Raw SQL"
              description="Execute custom queries"
              icon={<FaCode size={20} className="text-emerald-500" />}
              iconBgClass="bg-emerald-100"
              onClick={() => navigate(CONSTANTS.ROUTES.RAW_SQL_QUERY.path(tenantID))}
            />
            <QuickActionCard
              title="New View"
              description="Create a database view"
              icon={<FaEye size={20} className="text-purple-500" />}
              iconBgClass="bg-purple-100"
              onClick={() => { }}
            />
          </div>
        </div>

        {/* Tables List */}
        <div className="bg-card rounded border border-border flex flex-col">
          <div className="p-4 border-b border-border">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-medium text-foreground">
                Tables
              </h2>
              <Button
                variant="soft"
                size="xs"
                onClick={() => {
                  navigate(CONSTANTS.ROUTES.VIEW_DATABASE_TABLES.path(tenantID, databaseSchemaName));
                }}
              >
                View All
              </Button>
            </div>
            {/* Search Input */}
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs z-10" />
              <Input
                type="text"
                placeholder="Search tables..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 bg-surface-50"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 max-h-[280px]">
            {filteredTables.length > 0 ? (
              <ul className="space-y-1">
                {filteredTables.map((table, index) => (
                  <li key={index} className="bg-card">
                    <Button
                      variant="ghost"
                      onClick={() => navigate(`tables/${table.databaseTableName}`)}
                      className="w-full justify-start p-2 h-auto hover:bg-primary/10"
                    >
                      <div className="w-8 h-8 rounded bg-surface-100 text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors mr-2 flex items-center justify-center shrink-0">
                        <FaTable size={12} />
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <div className="text-sm font-medium text-foreground truncate">
                          {table.databaseTableName}
                        </div>
                        <div className="text-xs text-muted-foreground font-normal">
                          {table.databaseTableColumns?.length || 0} columns
                        </div>
                      </div>
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
                <div className="text-center text-muted-foreground text-sm py-8">
                {searchQuery ? "No tables found" : "No tables in this schema"}
              </div>
            )}
          </div>
          {allTables.length > 8 && !searchQuery && (
            <div className="p-2 border-t border-border bg-card">
              <p className="text-xs text-muted-foreground text-center">
                Showing 8 of {allTables.length} tables
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DatabaseSchemaLandingPage;
