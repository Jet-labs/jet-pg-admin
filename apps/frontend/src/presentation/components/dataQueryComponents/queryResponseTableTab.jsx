import React, { useMemo, useState } from "react";
import jsonSchemaGenerator from "to-json-schema";
import PropTypes from "prop-types";
import { DataTable } from "../ui/dataTable";

export const QueryResponseTableTab = ({
    data,
    className,
    height = "100%",
    width = "100%",
}) => {
    QueryResponseTableTab.propTypes = {
        data: PropTypes.array,
        className: PropTypes.string,
        height: PropTypes.string,
        width: PropTypes.string,
    };

    // Manage local pagination state if not provided by parent (since this is just a display tab for query results)
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 50,
    });

    const dataSchema =
        Array.isArray(data) && data.length > 0
            ? jsonSchemaGenerator(data[0])
            : null;

    const columns = useMemo(() => {
        if (dataSchema && dataSchema.properties) {
            return Object.keys(dataSchema.properties).map((key) => {
                return {
                    accessorKey: key,
                    header: String(key),
                    size: 300,
                    cell: (info) => {
                        const val = info.getValue();
                        if (typeof val === 'object' && val !== null) {
                            return JSON.stringify(val);
                        }
                        return String(val);
                    }
                };
            });
        } else {
            return [];
        }
    }, [dataSchema]);

    return (
        <div
            style={{ width, height }}
            className={`flex flex-col h-full w-full overflow-hidden ${className}`}
        >
            {!dataSchema ? (
                <div className="h-full flex flex-col justify-center items-center w-full text-muted-foreground">
                    <span>Data schema not valid or no data available</span>
                </div>
            ) : columns.length === 0 ? (
                    <div className="h-full flex flex-col justify-center items-center w-full text-muted-foreground">
                    <span>Columns cannot be extracted or mapped</span>
                </div>
                ) : data && Array.isArray(data) && data.length ? (
                    <DataTable
                        data={data}
                    columns={columns}
                            pagination={pagination}
                            onPaginationChange={setPagination}
                            rowCount={data.length}
                            className="flex-grow min-h-0"
                />
            ) : (
                            <div className="!h-32 flex !flex-col !justify-center !items-center w-full text-muted-foreground">
                    <span>No data</span>
                </div>
            )}
        </div>
    );
};
