import { DeleteOutlined } from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import { deleteDatabaseViewAPI } from "../../../data/apis/databaseView";
import { useGlobalUI } from "../../../logic/contexts/globalUIContext";
import { displayError, displaySuccess } from "../../../utils/notification";
import { Button } from "../ui/button";

export const DatabaseViewDeletionForm = ({
  tenantID,
  databaseSchemaName,
  databaseViewName,
}) => {
  DatabaseViewDeletionForm.propTypes = {
    tenantID: PropTypes.number.isRequired,
    databaseSchemaName: PropTypes.string.isRequired,
    databaseViewName: PropTypes.string.isRequired,
  };
  const { showConfirmation } = useGlobalUI();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    isPending: isDeletingDatabaseView,
    mutate: deleteDatabaseViewMethod,
  } = useMutation({
    mutationFn: () =>
      deleteDatabaseViewAPI({
        tenantID,
        databaseSchemaName,
        databaseViewName,
      }),
    onSuccess: () => {
      displaySuccess("View deleted successfully");
      queryClient.invalidateQueries({
        queryKey: ["DATABASE_VIEWS", tenantID, databaseSchemaName],
      });
      navigate(-1);
    },
    onError: (error) => {
      displayError(error);
    },
  });

  const _handleDeleteDatabaseView = async () => {
    await showConfirmation({
      title: CONSTANTS.STRINGS.DELETE_VIEW_DIALOG_TITLE,
      message: CONSTANTS.STRINGS.DELETE_VIEW_DIALOG_MESSAGE,
      confirmText: "Delete",
      cancelText: "Cancel",
    });
    deleteDatabaseViewMethod();
  };

  return (
    <>
      
      <Button
        size="middle"
        variant="outlined"
        color="danger"
        icon={<DeleteOutlined />}
        loading={isDeletingDatabaseView}
        onClick={_handleDeleteDatabaseView}
      >
        
      </Button>
    </>
  );
};
