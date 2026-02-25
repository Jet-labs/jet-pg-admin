import PropTypes from "prop-types";
import React from "react";
import jsonSchemaGenerator from "to-json-schema";
import { CodeEditorField } from "../ui/codeEditorField";

export const QueryResponseSchemaTab = ({ data }) => {
    const dataSchema = React.useMemo(() => {
        return jsonSchemaGenerator(data ? data : { arrays: { mode: "all" } });
    }, [data]);

    const formattedSchema = React.useMemo(() => {
        return JSON.stringify(dataSchema, null, 2);
    }, [dataSchema]);

    return (
        <div className="w-full h-full">
            <CodeEditorField
                code={formattedSchema}
                language="json"
                readOnly={true}
                height="100%"
                outlined={false}
                rounded={false}
                className="h-full w-full"
            />
        </div>
    );
};

QueryResponseSchemaTab.propTypes = {
    data: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
};
