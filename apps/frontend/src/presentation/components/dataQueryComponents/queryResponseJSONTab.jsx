import PropTypes from "prop-types";
import React from "react";
import { CodeEditorField } from "../ui/codeEditorField";

export const QueryResponseJSONTab = ({ data }) => {
    // Format JSON data
    const formattedJson = React.useMemo(() => {
        try {
            return JSON.stringify(data, null, 2);
        } catch (e) {
            return String(data);
        }
    }, [data]);

    return (
        <div className="w-full h-full">
            <CodeEditorField
                code={formattedJson}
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

QueryResponseJSONTab.propTypes = {
    data: PropTypes.oneOfType([PropTypes.object, PropTypes.array, PropTypes.string]),
};
