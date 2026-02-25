import PropTypes from "prop-types";
import React from "react";
import { CodeEditorField } from "../ui/codeEditorField";

export const QueryResponseRAWTab = ({ data }) => {
    // Format data for display
    const formattedData = React.useMemo(() => {
        if (typeof data === 'object') {
            try {
                return JSON.stringify(data, null, 2);
            } catch (e) {
                return String(data);
            }
        }
        return String(data);
    }, [data]);

    return (
        <div className="w-full h-full">
            <CodeEditorField
                code={formattedData}
                language="json" // Default to JSON highlighting as most raw data is object-like
                readOnly={true}
                height="100%"
                outlined={false}
                rounded={false}
                className="h-full w-full"
            />
        </div>
    );
};

QueryResponseRAWTab.propTypes = {
    data: PropTypes.oneOfType([PropTypes.object, PropTypes.array, PropTypes.string]),
};
