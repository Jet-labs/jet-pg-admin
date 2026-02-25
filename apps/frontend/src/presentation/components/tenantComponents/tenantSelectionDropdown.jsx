import { Text } from "../ui/typography";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { FaChevronDown, FaPlus, FaStoreAlt } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import {
  useTenantActions,
  useTenantState,
} from "../../../logic/contexts/tenantContext";
import { StringUtils } from "../../../utils/string";
import { TenantLogo } from "./tenantLogo";
import { Button } from "../ui/button";

const TenantIcon = ({ logoURL }) => (
  <div className="flex-shrink-0 w-8 h-8 rounded border border-border bg-surface-100 flex justify-center items-center">
    {logoURL ? (
      <TenantLogo src={logoURL} alt="Tenant Logo" className="w-full h-full rounded" />
    ) : (
      <FaStoreAlt className="w-5 h-5 text-muted-foreground" />
    )}
  </div>
);

export const TenantSelectionDropdown = () => {
  const { tenants } = useTenantState();
  const { tenantID } = useParams();
  const navigate = useNavigate();
  const { saveTenantLocally } = useTenantActions();
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef();

  const selectedTenant = useMemo(() => {
    if (tenantID && tenants) {
      return tenants.find((tenant) => tenant.tenantID === tenantID);
    }
  }, [tenants, tenantID]);

  const handleTenantChange = (tenant) => {
    navigate(CONSTANTS.ROUTES.VIEW_TENANT.path(tenant.tenantID));
    saveTenantLocally(tenant);
    setIsOpen(false);
  };

  const navigateToAddTenantPage = () => {
    setIsOpen(false);
    navigate(CONSTANTS.ROUTES.ADD_TENANT.path());
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!tenants || tenants.length === 0) return null;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Dropdown Trigger — type="default" gives the outlined look */}
      <Button
        color="default" variant="filled"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center rounded px-1 py-1 pr-2 h-auto"
      >
        <div className="flex items-center min-w-0 flex-grow">
          <TenantIcon logoURL={selectedTenant?.tenantLogoURL} />
          <div className="ml-2 flex flex-col min-w-0 overflow-hidden flex-grow">
            <Text ellipsis className="!mb-0 text-left" style={{ fontSize: 13, fontWeight: 600 }}>
              {selectedTenant
                ? StringUtils.truncateName(selectedTenant.tenantTitle, 15)
                : CONSTANTS.STRINGS.TENANT_SELECTION_DROPDOWN_NO_TENANT_SELECTED}
            </Text>
          </div>
        </div>
        <FaChevronDown className="text-slate-600" />
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          className="absolute left-0 mt-2 w-full bg-card rounded shadow-lg z-10 overflow-hidden p-2 gap-1 flex flex-col justify-start items-stretch"
          style={{ filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.32))" }}
        >
          {tenants.map((tenant) => (
            <Button
              key={`tenant_id_${tenant.tenantID}`}
              type="text"
              onClick={() => handleTenantChange(tenant)}
              className="w-full !h-auto !py-1 !px-2"
            >
              <div className="flex items-center gap-2 w-full">
                <TenantIcon logoURL={tenant.tenantLogoURL} />
                <Text
                  className="!mb-0"
                  strong
                  ellipsis
                  style={{ flex: 1, textAlign: "left", fontSize: 13 }}
                >
                  {StringUtils.capitalize(StringUtils.truncateName(tenant.tenantTitle, 16))}
                </Text>
              </div>
            </Button>
          ))}

          <hr className="border-t border-border my-1" />

          {/* Add Tenant — type="dashed" gives a subtle distinct look for actions */}
          <Button
            type="dashed"
            size="middle"
            onClick={navigateToAddTenantPage}
            className="justify-center"
          >
            <FaPlus className="w-4 h-4" />
            {CONSTANTS.STRINGS.TENANT_SELECTION_DROPDOWN_ADD_TENANT}
          </Button>
        </div>
      )}
    </div>
  );
};