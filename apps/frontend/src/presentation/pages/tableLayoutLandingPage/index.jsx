import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import {
  FaColumns,
  FaEdit,
  FaEye,
  FaKey,
  FaLink,
  FaPlus,
  FaSearch,
  FaTable,
  FaTerminal,
  FaTrash,
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { getAllDatabaseTablesAPI } from "../../../data/apis/databaseTable";
import { CONSTANTS } from "../../../constants";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Spinner } from "../../components/ui/spinner";
import { extractError } from "../../../utils/error";

import { QuickActionCard } from "../../components/ui/quickActionCard";
import { StatCard } from "../../components/ui/statCard";

const TableLayoutLandingPage = () => {
  const { tenantID, databaseSchemaName } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: tables,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["databaseTables", tenantID, databaseSchemaName],
    queryFn: () =>
      getAllDatabaseTablesAPI({ tenantID, databaseSchemaName }),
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
          <strong className="font-bold">Error loading tables: </strong>
          <span className="block sm:inline">{extractError(error)}</span>
        </div>
      </div>
    );
  }

  const tableCount = tables?.length || 0;
  const totalColumns = tables?.reduce(
    (acc, table) => acc + (table.databaseTableColumns?.length || 0),
    0
  ) || 0;
  const tablesWithPrimaryKey = tables?.filter(
    (table) => table.primaryKey && table.primaryKey.length > 0
  ).length || 0;
  const totalConstraints = tables?.reduce(
    (acc, table) => acc + (table.databaseTableConstraints?.length || 0),
    0
  ) || 0;

  // Filter tables based on search
  const allTables = tables || [];
  const filteredTables = searchQuery
    ? allTables.filter((table) =>
      table.databaseTableName.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : allTables;

  return (
    <div className="bg-surface-50 h-full w-full p-3 overflow-y-auto">
      {/* Header Section */}
      <div className="bg-card rounded border border-border p-4 mb-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded border border-border bg-surface-100 flex items-center justify-center text-muted-foreground mr-3">
              <FaTable size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Database Tables
              </h1>
              <p className="text-muted-foreground text-sm">
                {databaseSchemaName} schema • {tableCount} tables
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => navigate(CONSTANTS.ROUTES.ADD_DATABASE_TABLE.path(tenantID, databaseSchemaName))}
              size="sm"
            >
              <FaPlus size={12} className="mr-2" />
              New Table
            </Button>
            <Button
              onClick={() => navigate(CONSTANTS.ROUTES.RAW_SQL_QUERY.path(tenantID))}
              variant="soft"
              size="sm"
            >
              <FaTerminal size={12} className="mr-2" />
              SQL Editor
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        <StatCard
          title="Total Tables"
          count={tableCount}
          icon={<FaTable className="text-primary" />}
          iconBgClass="bg-primary/10"
          subtext={`${databaseSchemaName} schema`}
        />
        <StatCard
          title="Total Columns"
          count={totalColumns}
          icon={<FaColumns className="text-purple-500" />}
          iconBgClass="bg-purple-100"
          subtext="Across all tables"
        />
        <StatCard
          title="Primary Keys"
          count={tablesWithPrimaryKey}
          icon={<FaKey className="text-amber-500" />}
          iconBgClass="bg-amber-100"
          subtext="Tables with PK"
        />
        <StatCard
          title="Constraints"
          count={totalConstraints}
          icon={<FaLink className="text-emerald-500" />}
          iconBgClass="bg-emerald-100"
          subtext="Total constraints"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded border border-border p-4 mb-3">
        <h2 className="text-base font-semibold text-foreground mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <QuickActionCard
            title="New Table"
            description="Create a new table"
            icon={<FaPlus size={20} className="text-primary" />}
            iconBgClass="bg-primary/10"
            onClick={() => navigate(CONSTANTS.ROUTES.ADD_DATABASE_TABLE.path(tenantID, databaseSchemaName))}
          />
          <QuickActionCard
            title="SQL Editor"
            description="Run custom queries"
            icon={<FaTerminal size={20} className="text-emerald-500" />}
            iconBgClass="bg-emerald-100"
            onClick={() => navigate(CONSTANTS.ROUTES.RAW_SQL_QUERY.path(tenantID))}
          />
          <QuickActionCard
            title="View Schema"
            description="Schema overview"
            icon={<FaEye size={20} className="text-purple-500" />}
            iconBgClass="bg-purple-100"
            onClick={() => navigate(CONSTANTS.ROUTES.VIEW_SCHEMA.path(tenantID, databaseSchemaName))}
          />
          <QuickActionCard
            title="Triggers"
            description="Manage triggers"
            icon={<FaLink size={20} className="text-amber-500" />}
            iconBgClass="bg-amber-100"
            onClick={() => navigate(CONSTANTS.ROUTES.VIEW_DATABASE_TRIGGERS.path(tenantID, databaseSchemaName))}
          />
        </div>
      </div>

      {/* Tables List */}
      <div className="bg-card rounded border border-border">
        <div className="p-4 border-b border-border">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-semibold text-foreground">
              All Tables ({tableCount})
            </h2>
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
        <div className="overflow-y-auto max-h-[400px]">
          {filteredTables.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {filteredTables.map((table, index) => (
                <li key={index} className="bg-card">
                  <Button
                    variant="ghost"
                    onClick={() =>
                      navigate(
                        CONSTANTS.ROUTES.VIEW_DATABASE_TABLE_BY_NAME.path(
                          tenantID,
                          databaseSchemaName,
                          table.databaseTableName
                        )
                      )
                    }
                    className="w-full justify-start text-left p-3 h-auto hover:bg-primary/5"
                  >
                    <div className="w-10 h-10 rounded bg-surface-100 text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors mr-3 flex items-center justify-center shrink-0">
                      <FaTable size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">
                        {table.databaseTableName}
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-3 font-normal">
                        <span className="flex items-center gap-1">
                          <FaColumns size={10} />
                          {table.databaseTableColumns?.length || 0} columns
                        </span>
                        {table.primaryKey && table.primaryKey.length > 0 && (
                          <span className="flex items-center gap-1 text-amber-500">
                            <FaKey size={10} />
                            PK
                          </span>
                        )}
                        {table.databaseTableConstraints?.length > 0 && (
                          <span className="flex items-center gap-1">
                            <FaLink size={10} />
                            {table.databaseTableConstraints.length} constraints
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(
                            CONSTANTS.ROUTES.UPDATE_DATABASE_TABLE_BY_NAME.path(
                              tenantID,
                              databaseSchemaName,
                              table.databaseTableName
                            )
                          );
                        }}
                        className="h-8 w-8 text-slate-400 hover:text-primary"
                        title="Edit table"
                      >
                        <FaEdit size={14} />
                      </Button>
                    </div>
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
              <div className="text-center text-muted-foreground text-sm py-12">
              {searchQuery ? (
                <div>
                  <FaSearch className="mx-auto mb-2 text-2xl text-gray-300" />
                  <p>No tables found matching "{searchQuery}"</p>
                </div>
              ) : (
                <div>
                  <FaTable className="mx-auto mb-2 text-2xl text-gray-300" />
                  <p>No tables in this schema</p>
                      <Button
                        variant="link"
                    onClick={() =>
                      navigate(
                        CONSTANTS.ROUTES.ADD_DATABASE_TABLE.path(
                          tenantID,
                          databaseSchemaName
                        )
                      )
                    }
                        className="mt-3 text-sm h-auto p-0"
                  >
                    Create your first table
                      </Button>
                </div>
              )}
            </div>
          )}
        </div>
        {filteredTables.length > 0 && (
          <div className="p-3 border-t border-border bg-surface-50">
            <p className="text-xs text-muted-foreground text-center">
              Showing {filteredTables.length} of {tableCount} tables
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TableLayoutLandingPage;
