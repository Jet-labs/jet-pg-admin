import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import PropTypes from "prop-types";
import { useCallback, useState } from "react";
import {
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md";
import { Button } from "./button";
import Select from "./select";
import { Input } from "./input";

export const DataTable = ({
  data,
  columns,
  isLoading,
  pagination,
  onPaginationChange,
  rowCount,
  sorting,
  onSortingChange,
  rowSelection,
  onRowSelectionChange,
  onRowClick,
  className,
}) => {
  DataTable.propTypes = {
    data: PropTypes.array.isRequired,
    columns: PropTypes.array.isRequired,
    isLoading: PropTypes.bool,
    pagination: PropTypes.object,
    onPaginationChange: PropTypes.func,
    rowCount: PropTypes.number,
    sorting: PropTypes.array,
    onSortingChange: PropTypes.func,
    rowSelection: PropTypes.object,
    onRowSelectionChange: PropTypes.func,
    onRowClick: PropTypes.func,
    className: PropTypes.string,
  };

  const table = useReactTable({
    data,
    columns,
    state: {
      pagination,
      sorting,
      rowSelection,
    },
    pageCount: rowCount && pagination ? Math.ceil(rowCount / pagination.pageSize) : -1,
    onPaginationChange,
    onSortingChange,
    onRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    enableRowSelection: true,
  });

  return (
    <div className={`w-full flex flex-col ${className}`}>
      <div className="overflow-hidden flex-grow flex flex-col min-h-0">
        <div className="overflow-auto flex-grow relative">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50 sticky top-0 z-10 shadow-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-2 py-1.5 font-medium border-b border-slate-200 whitespace-nowrap bg-slate-50"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={
                          header.column.getCanSort()
                            ? "cursor-pointer select-none flex items-center gap-1 hover:text-primary transition-colors"
                            : ""
                        }
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {{
                          asc: <MdArrowUpward className="inline w-4 h-4" />,
                          desc: <MdArrowDownward className="inline w-4 h-4" />,
                        }[header.column.getIsSorted()] ?? null}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {isLoading ? (
               <tr>
                <td colSpan={columns.length} className="h-32 text-center text-slate-500">
                  Loading...
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
               <tr>
                <td colSpan={columns.length} className="h-32 text-center text-slate-500">
                  No data available
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`hover:bg-slate-50 transition-colors ${
                    row.getIsSelected() ? "bg-primary/5" : ""
                  } ${onRowClick ? "cursor-pointer" : ""}`}
                  onClick={() => onRowClick && onRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="p-1 align-middle border-b border-slate-100 last:border-0">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>

      {pagination && (
        <div className="flex items-center justify-between px-2 py-2 border-t border-slate-200 bg-white mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600 inline-flex whitespace-nowrap">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount().toLocaleString()}
            </span>
            <Select
              value={table.getState().pagination.pageSize}
              onChange={(value) => {
                 table.setPageSize(Number(value));
              }}
              options={[10, 20, 30, 40, 50].map(pageSize => ({label: `Show ${pageSize}`, value: pageSize}))}
              variant="borderless"
              size="sm"
            />
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <MdKeyboardArrowLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <MdKeyboardArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

