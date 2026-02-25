import { DeleteOutlined } from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { deleteStoredProcedureAPI } from "../../../data/apis/storedProcedure";
import { useGlobalUI } from "../../../logic/contexts/globalUIContext";
import { extractError } from "../../../utils/error";
import { displayError, displaySuccess } from "../../../utils/notification";
import { Button } from "../ui/button";

export const StoredProcedureDeletionForm = ({
  tenantID,
  databaseSchemaName,
  procedureName,
}) => {
  StoredProcedureDeletionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    procedureName: PropTypes.string.isRequired,
  };
  const { showConfirmation } = useGlobalUI();

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    isPending: isDeletingProcedure,
    mutate: deleteProcedureMethod,
  } = useMutation({
    mutationFn: () =>
      deleteStoredProcedureAPI({
        tenantID,
        databaseSchemaName,
        procedureName,
      }),
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.PROCEDURE_DELETED_SUCCESS || "Stored procedure deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["STORED_PROCEDURES", tenantID, databaseSchemaName],
      });
      navigate(-1);
    },
    onError: (error) => {
      displayError(`${CONSTANTS.STRINGS.PROCEDURE_DELETE_ERROR || "Failed to delete procedure"}: ${extractError(error)}`);
    },
  });

  const _handleDeleteProcedure = async () => {
    await showConfirmation({
      title: CONSTANTS.STRINGS.DELETE_PROCEDURE_DIALOG_TITLE,
      message: CONSTANTS.STRINGS.DELETE_PROCEDURE_DIALOG_MESSAGE,
      confirmText: "Delete",
      cancelText: "Cancel",
    });
    deleteProcedureMethod();
  };

  return (
    <>
      
      <Button
        size="middle"
        variant="outlined"
        color="danger"
        icon={<DeleteOutlined />}
        loading={isDeletingProcedure}
        onClick={_handleDeleteProcedure}
      >
      </Button>
    </>
  );
};
