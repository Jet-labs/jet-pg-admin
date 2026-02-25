import { BiCalendar } from "react-icons/bi";
import moment from "moment";
import ReactJson from "react-json-view";
import React from "react";

export const getFormattedAuditLogColumns = () => {
  try {
    const formattedColumns = [
      {
        accessorKey: "auditLogID",
        header: "Log ID",
        size: 350,
        cell: (info) => (
            <div className="w-fit flex h-full flex-row justify-start items-center">
            {info.getValue()}
            </div>
        ),
      },
      {
        accessorKey: "userID",
        header: "User ID",
        size: 100,
        cell: (info) => (
            <div className="w-fit flex h-full flex-row justify-start items-center">
            {info.getValue()}
            </div>
        ),
      },
      {
        accessorKey: "tenantID",
        header: "Tenant ID",
        size: 100,
        cell: (info) => (
            <div className="w-fit flex h-full flex-row justify-start items-center">
            {info.getValue()}
            </div>
        ),
      },
      {
        accessorKey: "success",
        header: "Success",
        size: 150,
        cell: (info) => (
            <div
              className={
                "w-full flex h-full flex-row justify-start items-center"
              }
            >
              <span
                className={`${"px-2 py-0.5 rounded text-sm font-medium w-min"} ${
                  // eslint-disable-next-line no-extra-boolean-cast
                !!info.getValue()
                    ? "bg-green-100 text-green-800 w-full flex  flex-row justify-start items-center p-2"
                    : "bg-destructive/10 text-red-800 w-full flex  flex-row justify-start items-center p-2"
                }`}
              >
              {String(Boolean(info.getValue()))}
              </span>
            </div>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Created At",
        size: 300,
        cell: (info) => (
            <div className="space-x-2 w-fit flex h-full flex-row justify-start items-center">
            <BiCalendar className="text-primary flex-shrink-0" />
              <span className="text-justify break-all overflow-hidden text-ellipsis whitespace-pre-wrap h-full flex items-center">
              {info.getValue()
                ? moment(info.getValue()).toDate().toISOString()
                  : ""}
              </span>
            </div>
        ),
      },
      {
        accessorKey: "type",
        header: "Type",
        size: 300,
        cell: (info) => (
            <div
              className={
                "w-full flex h-full flex-row justify-start items-center"
              }
            >
            <span className="px-2 py-0.5 rounded text-sm font-medium w-min bg-primary/10 text-primary  flex  flex-row justify-start items-center p-2">
              {info.getValue()}
              </span>
            </div>
        ),
      },
      {
        accessorKey: "subType",
        header: "Sub Type",
        size: 300,
        cell: (info) => {
          let chipStyle =
            "px-2 py-0.5 rounded text-sm font-medium w-min bg-primary/10 text-primary  flex  flex-row justify-start items-center p-2";
          switch (info.getValue()) {
            case "GET":
              chipStyle += " bg-green-100 text-green-800";
              break
            case "POST":
              chipStyle += " bg-primary/10 text-blue-800";
              break;
            case "PUT":
              chipStyle += " bg-yellow-100 text-yellow-800";
              break;
            case "DELETE":
              chipStyle += " bg-destructive/10 text-red-800";
              break;
            default:
              break;
          }
          return (
            <div
              className={
                "w-full flex h-full flex-row justify-start items-center"
              }
            >
              <span className={chipStyle}>
                {info.getValue()}
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: "metadata",
        header: "Metadata",
        size: 500,
        cell: (info) => (
            <div className="max-h-32 overflow-auto rounded !text-foreground p-2">
              <ReactJson
              src={info.getValue()}
                theme="rjv-default"
                displayDataTypes={false}
                collapsed={true}
                style={{ backgroundColor: "transparent" }}
              />
            </div>
        ),
      },
    ];
    return formattedColumns;
  } catch (error) {
    console.error("Error encountered in getFormattedAuditLogColumns:", error);
    return []; 
  }
};
