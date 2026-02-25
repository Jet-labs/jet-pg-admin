import { useState } from "react";
import { Popover } from "../ui/popover";
import { Button } from "../ui/button";
import { CONSTANTS } from "../../../constants";
import { PostgreSQLUtils } from "../../../utils/postgre";
import { Link } from "react-router-dom";
import { BiLink } from "react-icons/bi";
import { AiOutlineEye } from "react-icons/ai";
import { DatabaseTableGrid } from "./databaseTableGrid";

export const DatabaseTableGridCellForeignKeyPopup = ({
    tenantID,
    databaseSchemaName,
    foreignKeyReference,
    cellValue,
    type,
}) => {
    const uniqueKey = `databaseTableGridCellForeignKeyPopup_${tenantID}_${databaseSchemaName}_${foreignKeyReference?.[0]?.referencedTable}`;
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const _handleOpenPopup = (event) => {
        event.stopPropagation();
        setIsPopupOpen(true);
    };

    const _handleClosePopup = () => {
        setIsPopupOpen(false);
    };

    const foreignKeyReferenceLink = () => {
        return `${CONSTANTS.ROUTES.VIEW_DATABASE_TABLE_BY_NAME.path(
            tenantID,
            databaseSchemaName,
            foreignKeyReference?.[0]?.referencedTable
        )}?filterQuery=${encodeURIComponent(
            JSON.stringify([
                {
                    field: foreignKeyReference?.[0]?.referencedColumns[0],
                    operator: "=",
                    value: PostgreSQLUtils.processFilterValueAccordingToFieldType({
                        type: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].js_type,
                        value: cellValue,
                    }),
                    fieldType: type,
                },
            ])
        )}`;
    };

    const popoverContent = (
        <div className="p-2 w-96">
            <DatabaseTableGrid
                tenantID={tenantID}
                databaseSchemaName={databaseSchemaName}
                databaseTableName={foreignKeyReference?.[0]?.referencedTable}
                initialFilterQuery={[
                    {
                        field: foreignKeyReference?.[0]?.referencedColumns[0],
                        operator: "=",
                        value: PostgreSQLUtils.processFilterValueAccordingToFieldType({
                            type: CONSTANTS.POSTGRE_SQL_DATA_TYPES[type].js_type,
                            value: cellValue,
                        }),
                        fieldType: type,
                    },
                ]}
                showStats={false}
                containerClass="!max-h-96 !overflow-y-auto"
                visiblyShowPagination={false}
                visiblyShowFilters={false}
            />
        </div>
    );

    return (
        <div className="flex flex-row justify-between items-center w-full gap-2">
            <Link
                key={`foreignKeyIndicator_${uniqueKey}`}
                to={foreignKeyReferenceLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-surface-100 p-1.5 rounded cursor-pointer hover:bg-surface-200"
            >
                <BiLink size={14} />
            </Link>

            <Popover
                content={popoverContent}
                trigger="click"
                open={isPopupOpen}
                onOpenChange={(visible) => setIsPopupOpen(visible)}
                placement="bottomRight"
                overlayStyle={{ maxWidth: 420 }}
            >
                <Button
                    onClick={_handleOpenPopup}
                    variant="ghost"
                    size="icon"
                    aria-haspopup="true"
                    aria-expanded={isPopupOpen}
                >
                    <AiOutlineEye size={14} />
                </Button>
            </Popover>
        </div>
    );
};
