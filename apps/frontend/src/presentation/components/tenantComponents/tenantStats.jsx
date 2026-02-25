import { Button } from "../ui/button";
import React from "react";
import { TenantLogo } from "./tenantLogo";
import { useNavigate } from "react-router-dom";
import { CONSTANTS } from "../../../constants";
import moment from "moment";
import { FaPlus, FaStoreAlt, FaCog } from "react-icons/fa";
import PropTypes from "prop-types";
import { Spinner } from "../ui/spinner";
import { Card, CardDescription, CardTitle } from "../ui/card";
import { EditOutlined, SettingOutlined, EllipsisOutlined, MoreOutlined, ArrowRightOutlined } from "@ant-design/icons";

export const TenantStats = ({ tenants }) => {

  const navigate = useNavigate();

  if (!tenants) {
    return (
      <div className="flex justify-center items-center h-full">
        <Spinner size="small" />
      </div>
    );
  }

  const handleTenantClick = (tenantID) => {
    navigate(CONSTANTS.ROUTES.VIEW_TENANT.path(tenantID));
  };

  const handleAddTenant = () => {
    navigate(CONSTANTS.ROUTES.ADD_TENANT.path());
  };

  const cardActions = (tenant) => {
    return [

      <SettingOutlined key="setting" onClick={(e) => {
        e.stopPropagation();
        navigate(CONSTANTS.ROUTES.UPDATE_TENANT.path(tenant.tenantID));
      }} />,
      < ArrowRightOutlined key="edit" onClick={(e) => {
        e.stopPropagation();
        navigate(CONSTANTS.ROUTES.VIEW_TENANT.path(tenant.tenantID));
      }} />,
    ]
  }

  return (
    <div className="w-full h-full">
      <div className="flex justify-between items-center w-full p-3 border-b border-border ">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-foreground md:text-2xl ">
          {CONSTANTS.STRINGS.TENANTS_STATS_TITLE}
        </h1>
        <Button
          onClick={handleAddTenant}
          type="primary"
          size="middle"
          icon={<FaPlus />}
        >
          {CONSTANTS.STRINGS.TENANTS_STATS_ADD_TENANT_BUTTON}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 p-3">
        {tenants.map((tenant) => (
          <Card key={tenant.tenantID} actions={cardActions(tenant)}>
            <div className="flex flex-row justify-start items-center w-full">
              <div className="flex-shrink-0 w-10 h-10 mr-2 rounded  bg-surface-100 flex justify-center items-center">
                {tenant.tenantLogoURL ? (
                  <TenantLogo
                    src={tenant.tenantLogoURL}
                    alt="Tenant Logo"
                    className="w-full h-full rounded"
                  />
                ) : (
                  <FaStoreAlt className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex flex-col justify-start item-start">
                <CardTitle >{tenant.tenantTitle}</CardTitle>
                <CardDescription>{`Created: ${moment(tenant.createdAt).format("MMM Do YY").toLocaleString()}`}</CardDescription>
              </div>
            </div>
          </Card>

        ))}
      </div>
    </div>
  );
};

TenantStats.propTypes = {
  tenants: PropTypes.array.isRequired,
};
