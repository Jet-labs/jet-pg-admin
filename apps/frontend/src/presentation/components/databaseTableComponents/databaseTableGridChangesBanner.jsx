import PropTypes from "prop-types";
import { CONSTANTS } from "../../../constants";
import { Button } from "../ui/button";

/**
 * Banner shown when there are unsaved cell edits on existing rows.
 * Displays save and discard actions.
 */
export const DatabaseTableGridChangesBanner = ({
  changeCount,
  isSaving,
  onSave,
  onDiscard,
}) => {
  if (changeCount <= 0) return null;

  return (
    <div className="w-full flex flex-row bg-[#ffe7a4] justify-start items-center gap-2 p-2 border-b border-border">
      <Button
        onClick={onSave}
        disabled={isSaving}
        variant="outline-primary"
        loading={isSaving}
        size="xs"
      >
        {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_SAVE_ROW_CHANGES(changeCount)}
      </Button>
      {!isSaving && (
        <Button onClick={onDiscard} variant="danger-soft" size="xs">
          {CONSTANTS.STRINGS.DATABASE_TABLE_GRID_DISCARD_CHANGES}
        </Button>
      )}
    </div>
  );
};

DatabaseTableGridChangesBanner.propTypes = {
  changeCount: PropTypes.number.isRequired,
  isSaving: PropTypes.bool,
  onSave: PropTypes.func.isRequired,
  onDiscard: PropTypes.func.isRequired,
};
