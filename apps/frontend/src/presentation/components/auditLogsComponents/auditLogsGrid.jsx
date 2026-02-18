import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import React, { useMemo, useState } from "react";
import { CONSTANTS } from "../../../constants";
import { NoEntityUI } from "../ui/noEntityUI";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { getFormattedAuditLogColumns } from "./auditLogsGridColumnFormatter";
import { getAuditLogsAPI } from "../../../data/apis/auditLog";
import { DataTable } from "../ui/dataTable";

export const AuditLogsGrid = ({ tenantID }) => {
  AuditLogsGrid.propTypes = {
    tenantID: PropTypes.number.isRequired,
  };
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sorting, setSorting] = useState([]);

  const {
    isLoading: isLoadingAuditLogs,
    data: auditLogsData,
    error: loadAuditLogsError,
    isFetching: isFetchingAuditLogs,
    isPreviousData: isPreviousAuditLogsData,
    refetch: refetchAuditLogs,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.AUDIT_LOGS(tenantID), page, pageSize],
    queryFn: () =>
      getAuditLogsAPI({
        tenantID,
        page,
        pageSize,
      }),
    refetchOnWindowFocus: false,
  });

  const columns = useMemo(() => {
    return getFormattedAuditLogColumns();
  }, []);

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingAuditLogs}
      error={loadAuditLogsError}
      isFetching={isFetchingAuditLogs}
      isPreviousData={isPreviousAuditLogsData}
      refetch={refetchAuditLogs}
    >
      <div
        className={`w-full h-full !overflow-y-hidden flex flex-col justify-start items-stretch`}
      >
        {auditLogsData ? (
          <div className="flex flex-col w-full flex-grow min-h-0 overflow-hidden justify-between items-stretch text-sm font-medium">
            <div className="w-full px-3 py-2 border-b border-gray-200 flex flex-col justify-center items-start">
              <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-700">
                {CONSTANTS.STRINGS.VIEW_AUDIT_LOGS_TITLE}
              </h1>
            </div>
            <DataTable
              data={auditLogsData.auditLogs || []}
                columns={columns}
              isLoading={isLoadingAuditLogs}
              pagination={{
                pageIndex: page - 1,
                pageSize: pageSize
              }}
              onPaginationChange={(updater) => {
                if (typeof updater === 'function') {
                  const newState = updater({ pageIndex: page - 1, pageSize });
                  setPage(newState.pageIndex + 1);
                  setPageSize(newState.pageSize);
                } else {
                  setPage(updater.pageIndex + 1);
                  setPageSize(updater.pageSize);
                }
              }}
                rowCount={
                  !isNaN(auditLogsData?.auditLogsCount)
                    ? parseInt(auditLogsData.auditLogsCount)
                    : 0
                }
              sorting={sorting}
              onSortingChange={setSorting}
              className="flex-grow min-h-0"
            />
          </div>
        ) : (
          <div className="!w-full !p-2">
            <NoEntityUI message={CONSTANTS.ERROR_CODES.SERVER_ERROR.message} />
          </div>
        )}
      </div>
    </ReactQueryLoadingErrorWrapper>
  );
};

