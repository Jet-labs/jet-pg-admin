import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import PropTypes from "prop-types";
import { useMemo } from "react";
import {
  MdCheckBox,
  MdCheckBoxOutlineBlank,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdArrowUpward,
  MdArrowDownward,
} from "react-icons/md";
import { CONSTANTS } from "../../../constants";
import { Button } from "./button";
import Select from "./select";

/**
 * Creates the checkbox selection column definition for TanStack Table.
 * @returns {object} Column definition with header and cell checkboxes
 */
const createSelectionColumn = () => ({
  id: "__selection__",
  size: 40,
  enableSorting: false,
  header: ({ table }) => (
    <div
      className="flex items-center justify-center cursor-pointer"
      onClick={table.getToggleAllRowsSelectedHandler()}
    >
      {table.getIsAllRowsSelected() ? (
        <MdCheckBox className="w-5 h-5 text-primary" />
      ) : (
        <MdCheckBoxOutlineBlank className="w-5 h-5 text-muted-foreground" />
      )}
    </div>
  ),
  cell: ({ row }) => {
    // Don't show checkbox for new rows
    if (row.original.__is__new__row) return null;
    return (
      <div
        className="flex items-center justify-center cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          row.toggleSelected(!row.getIsSelected());
        }}
      >
        {row.getIsSelected() ? (
          <MdCheckBox className="w-5 h-5 text-primary" />
        ) : (
          <MdCheckBoxOutlineBlank className="w-5 h-5 text-muted-foreground" />
        )}
      </div>
    );
  },
});

/**
 * Reusable DataTable component built on TanStack Table.
 * Supports: server-side pagination, sorting, row selection with checkboxes.
 */
export const DataTable = ({
  data,
  columns,
  isLoading,
  pagination,
  onPaginationChange,
  rowCount,
  sorting,
  onSortingChange,
  rowSelection = {},
  onRowSelectionChange,
  enableCheckboxSelection = false,
  onRowClick,
  className,
}) => {
  // Prepend selection column when checkbox selection is enabled
  const allColumns = useMemo(() => {
    if (enableCheckboxSelection) {
      return [createSelectionColumn(), ...columns];
    }
    return columns;
  }, [columns, enableCheckboxSelection]);

  const table = useReactTable({
    data,
    columns: allColumns,
    state: {
      pagination,
      sorting,
      rowSelection,
    },
    pageCount:
      rowCount && pagination
        ? Math.ceil(rowCount / pagination.pageSize)
        : -1,
    onPaginationChange,
    onSortingChange,
    onRowSelectionChange,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    enableRowSelection: (row) => !row.original.__is__new__row,
  });

  return (
    <div className={`w-full flex flex-col ${className}`}>
      <div className="flex-grow flex flex-col min-h-0 overflow-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="text-xs text-muted-foreground uppercase bg-secondary sticky top-0 z-10 shadow-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                      className="px-2 py-1.5 font-medium border-b border-border border-r border-r-border last:border-r-0 whitespace-nowrap bg-secondary"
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
                            asc: (
                              <MdArrowUpward className="inline w-4 h-4" />
                            ),
                            desc: (
                              <MdArrowDownward className="inline w-4 h-4" />
                            ),
                          }[header.column.getIsSorted()] ?? null}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
          </thead>

          <tbody className="divide-y divide-border bg-background">
            {isLoading ? (
              <tr>
                <td
                  colSpan={allColumns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_LOADING}
                </td>
              </tr>
            ) : table.getRowModel().rows.length === 0 ? (
              <tr>
                  <td
                    colSpan={allColumns.length}
                    className="h-32 text-center text-muted-foreground"
                  >
                    {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_NO_DATA}
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                      className={`hover:bg-accent transition-colors ${row.getIsSelected() ? "bg-primary/5" : ""
                        } ${onRowClick ? "cursor-pointer" : ""}`}
                      onClick={() => onRowClick && onRowClick(row.original)}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="p-1 align-middle border-b border-border border-r border-r-border last:border-r-0"
                        >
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

      {pagination && (
        <div className="flex items-center justify-between px-2 py-2 border-t border-border bg-background mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground inline-flex whitespace-nowrap">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount().toLocaleString()}
            </span>
            <Select
              value={table.getState().pagination.pageSize}
              onChange={(value) => {
                table.setPageSize(Number(value));
              }}
              options={[10, 20, 30, 40, 50].map((size) => ({
                label: `Show ${size}`,
                value: size,
              }))}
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
  enableCheckboxSelection: PropTypes.bool,
  onRowClick: PropTypes.func,
  className: PropTypes.string,
};
