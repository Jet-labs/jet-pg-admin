import Select from "../ui/select";
import { Badge } from "../ui/badge";
import { useRoleManagementState } from "../../../logic/contexts/roleManagementContext";
import React, { useMemo } from "react";
import { CONSTANTS } from "../../../constants";
import PropTypes from "prop-types";

export const TenantPermissionSelectionInput = ({ label, value, onChange }) => {
  TenantPermissionSelectionInput.propTypes = {
    label: PropTypes.string,
    value: PropTypes.array.isRequired,
    onChange: PropTypes.func.isRequired,
  };
  const { tenantPermissions } = useRoleManagementState();

  const options = useMemo(() => {
    if (!tenantPermissions?.permissions) return [];
    return tenantPermissions.permissions.map((permission) => ({
      label: permission.permissionTitle,
      value: permission.permissionID,
      description: permission.permissionDescription,
    }));
  }, [tenantPermissions]);

  const _handleChange = (selectedValues) => {
    // Simulate the MUI event shape for backward compatibility with parent onChange handlers
    onChange({ target: { value: selectedValues } });
  };

  if (!tenantPermissions || !tenantPermissions.permissions) return null;
  return (
    <div>
      <label
        htmlFor="rolePermissions"
        className="block mb-1 text-sm font-medium text-slate-500"
      >
        {label || CONSTANTS.STRINGS.TENANT_PERMISSION_SELECTION_LABEL}
      </label>
      <div className="relative w-full">
        <Select
          size="small"
          id="rolePermissions"
          mode="multiple"
          value={value}
          onChange={_handleChange}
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
          placeholder="Select permissions..."
        />
      </div>
    </div>
  );
};
