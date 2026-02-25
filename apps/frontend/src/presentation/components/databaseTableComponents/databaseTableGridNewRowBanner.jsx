import PropTypes from "prop-types";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";

/**
 * Banner shown when new rows have been added but not yet saved.
 * Displays save and discard actions.
 */
export const DatabaseTableGridNewRowBanner = ({
  newRowCount,
  isSaving,
  onSave,
  onDiscard,
}) => {
  if (newRowCount <= 0) return null;

  return (
    <div className="w-full flex flex-row bg-[#ffe7a4] justify-start items-center gap-2 p-2 border-b border-border">
      <Button
        onClick={onSave}
        disabled={isSaving}
        variant="outline-primary"
        loading={isSaving}
        size="xs"
      >
        {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_SAVE_NEW_ROWS(newRowCount)}
      </Button>
      {!isSaving && (
        <Button onClick={onDiscard} variant="danger-soft" size="xs">
          {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_DISCARD_CHANGES}
        </Button>
      )}
    </div>
  );
};

DatabaseTableGridNewRowBanner.propTypes = {
  newRowCount: PropTypes.number.isRequired,
  isSaving: PropTypes.bool,
  onSave: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
};
