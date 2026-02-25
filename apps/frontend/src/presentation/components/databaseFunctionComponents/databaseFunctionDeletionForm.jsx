import { DeleteOutlined } from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { deleteFunctionAPI } from "../../../data/apis/databaseFunction";
import { useGlobalUI } from "../../../logic/contexts/globalUIContext";
import { extractError } from "../../../utils/error";
import { displayError, displaySuccess } from "../../../utils/notification";
import { Button } from "../ui/button";

export const DatabaseFunctionDeletionForm = ({
  tenantID,
  databaseSchemaName,
  functionName,
}) => {
  DatabaseFunctionDeletionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    functionName: PropTypes.string.isRequired,
  };
  const { showConfirmation } = useGlobalUI();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    isPending: isDeletingFunction,
    mutate: deleteFunctionMethod,
  } = useMutation({
    mutationFn: () =>
      deleteFunctionAPI({
        tenantID,
        databaseSchemaName,
        functionName,
      }),
    onSuccess: () => {
      displaySuccess(CONSTANTS.STRINGS.FUNCTION_DELETED_SUCCESS || "Function deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["DATABASE_FUNCTIONS", tenantID, databaseSchemaName],
      });
      navigate(-1);
    },
    onError: (error) => {
      displayError(`${CONSTANTS.STRINGS.FUNCTION_DELETE_ERROR || "Failed to delete"}: ${extractError(error)}`);
    },
  });

  const _handleDeleteFunction = async () => {
    await showConfirmation({
      title: CONSTANTS.STRINGS.DELETE_FUNCTION_DIALOG_TITLE,
      message: CONSTANTS.STRINGS.DELETE_FUNCTION_DIALOG_MESSAGE,
      confirmText: "Delete",
      cancelText: "Cancel",
    });
    deleteFunctionMethod();
  };

  return (
    <>
      
      <Button
        
        loading={isDeletingFunction}
        onClick={_handleDeleteFunction}
        size="middle"
        variant="outlined"
        color="danger"
        icon={<DeleteOutlined />}
      >
        
      </Button>
    </>
  );
};
