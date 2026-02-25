import { Tabs } from "../ui/tabs";
import React, { useState } from "react";
import { QueryResponseJSONTab } from "./queryResponseJSONTab";
import { QueryResponseRAWTab } from "./queryResponseRawTab";
import { QueryResponseSchemaTab } from "./queryResponseSchemaTab";
import { QueryResponseTableTab } from "./queryResponseTableTab";
import PropTypes from "prop-types";

export const QueryResponseView = ({ queryResult }) => {
    QueryResponseView.propTypes = {
        queryResult: PropTypes.object,
    };
    console.log("queryResult", queryResult);
    const [tab, setTab] = useState("table");

    const tabItems = [
        { key: "table", label: "Table", children: <QueryResponseTableTab data={queryResult ? queryResult : ""} /> },
        { key: "json", label: "JSON", children: <QueryResponseJSONTab data={queryResult ? queryResult : ""} /> },
        { key: "raw", label: "Raw", children: <QueryResponseRAWTab data={queryResult ? queryResult : ""} /> },
        { key: "schema", label: "Data Schema", children: <QueryResponseSchemaTab data={queryResult ? queryResult : {}} /> },
    ];

    return (
        <Tabs
            activeKey={tab}
            onChange={setTab}
            items={tabItems}
            size="small"
            style={{ height: "100%" }}
            className="h-full"
        />
    );
};
