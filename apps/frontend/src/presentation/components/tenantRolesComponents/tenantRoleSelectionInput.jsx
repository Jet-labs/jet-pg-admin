import Select from "../ui/select";
import { Badge } from "../ui/badge";
import { CONSTANTS } from "../../../constants";
import React, { useCallback, useMemo } from "react";
import { getAllTenantRolesAPI } from "../../../data/apis/tenantRole";
import { useQuery } from "@tanstack/react-query";
import PropTypes from "prop-types";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";

export const TenantRoleSelectionInput = ({
  label,
  tenantID,
  selectedTenantRoleIDs,
  setSelectedTenantRoleIDs,
}) => {
  TenantRoleSelectionInput.propTypes = {
    label: PropTypes.string,
    tenantID: PropTypes.number.isRequired,
    selectedTenantRoleIDs: PropTypes.array.isRequired,
    setSelectedTenantRoleIDs: PropTypes.func.isRequired,
  };
  const {
    isLoading: isLoadingTenantRoles,
    isFetching: isFetchingTenantRoles,
    isRefetching: isRefetchingTenantRoles,
    data: tenantRoles,
    error: tenantRolesError,
    refetch: refetchTenantRoles,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.TENANT_ROLES(tenantID)],
    queryFn: () => {
      return getAllTenantRolesAPI({ tenantID });
    },
  });

  const options = useMemo(() => {
    if (!tenantRoles?.roles) return [];
    return tenantRoles.roles.map((role) => ({
      label: role.roleTitle,
      value: role.roleID,
      description: role.roleDescription,
    }));
  }, [tenantRoles]);

  const _handleOnTenantRoleSelectionChange = useCallback(
    (value) => {
      setSelectedTenantRoleIDs(value);
    },
    [setSelectedTenantRoleIDs]
  );

  if (!tenantRoles) return null;
  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={isLoadingTenantRoles}
      isFetching={isFetchingTenantRoles}
      isRefetching={isRefetchingTenantRoles}
      error={tenantRolesError}
      refetch={refetchTenantRoles}
    >
      <div>
        <label
          htmlFor="roleSelection"
          className="block text-sm font-medium text-slate-500 mb-1"
        >
          {label || CONSTANTS.STRINGS.TENANT_ROLE_SELECTION_SELECT_ROLES_LABEL}
        </label>

        <div className="relative w-full">
          <Select
            size="small"
            id="roleSelection"
            mode="multiple"
            value={selectedTenantRoleIDs}
            onChange={_handleOnTenantRoleSelectionChange}
            options={options}
            optionRender={(option) => (
              <div className="flex flex-col">
                <span className="font-medium text-sm">{option.label}</span>
                {option.data.description && (
                  <span className="text-xs text-slate-500">{option.data.description}</span>
                )}
              </div>
            )}
            tagRender={({ label, closable, onClose }) => (
              <Tag
                closable={closable}
                onClose={onClose}
                className="bg-primary/10 text-primary border-0 text-xs font-medium"
              >
                {label}
              </Tag>
            )}
            style={{ width: "100%" }}
            placeholder="Select roles..."
          />
        </div>
      </div>{" "}
    </ReactQueryLoadingErrorWrapper>
  );
};
