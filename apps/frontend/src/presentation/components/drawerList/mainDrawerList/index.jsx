// DrawerLinkItem.jsx
import { Link, useLocation } from "react-router-dom";
import { IoChevronDown, IoChevronUp, IoSettingsOutline } from "react-icons/io5";

import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { BsServer } from "react-icons/bs";
import { FaUserCog } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";
import { FiUsers } from "react-icons/fi";
import { PiFileSql } from "react-icons/pi";
import { IoChatbubblesOutline } from "react-icons/io5";
import {
  MdOutlineLockPerson,
  MdOutlineSchema,
} from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { CONSTANTS } from "../../../../constants";
import { getDatabaseMetadataAPI } from "../../../../data/apis/database";
import { useAuthState } from "../../../../logic/contexts/authContext";
import { useTenantState } from "../../../../logic/contexts/tenantContext";
import { useComponentSize } from "../../../../logic/hooks/useComponentSize";
import { TenantSelectionDropdown } from "../../tenantComponents/tenantSelectionDropdown";
import { NoEntityUI } from "../../ui/noEntityUI";
import { Button } from "../../ui/button";
import PropTypes from "prop-types";
import { StringUtils } from "../../../../utils/string";

// eslint-disable-next-line no-unused-vars
const DrawerLinkItem = ({ item, tenantID }) => {
  DrawerLinkItem.propTypes = {
    item: PropTypes.object.isRequired,
    tenantID: PropTypes.number.isRequired,
  };
  const location = useLocation();
  const isActive = decodeURIComponent(location.pathname).includes(item.path);

  return (
    <Link
      to={item.path}
      className={`flex items-center ${
        isActive ? "bg-primary/10" : "bg-secondary"
        } rounded w-full p-2 text-foreground transition duration-75 group bg-muted hover:bg-secondary flex-row !justify-start`}
    >
      <item.icon
        className={`!w-5 !h-5 ${
          isActive ? "!text-primary" : "!text-muted-foreground"
        }`}
      />
      <span
        className={`font-semibold text-sm ml-2 ${
          isActive ? "!text-primary" : "!text-foreground"
        }`}
      >
        {StringUtils.capitalize(item.title)}
      </span>
    </Link>
  );
};
// eslint-disable-next-line no-unused-vars
const DrawerSubMenuItem = ({ subItem, tenantID }) => {
  DrawerSubMenuItem.propTypes = {
    subItem: PropTypes.object.isRequired,
    tenantID: PropTypes.number.isRequired,
  };
  const location = useLocation();
  const isActive = decodeURIComponent(location.pathname).includes(subItem.path);

  return (
    <Link
      to={subItem.path}
      className={`flex items-center ${
        isActive ? "bg-primary/10" : "bg-secondary"
        } rounded mb-2 w-full p-2 text-foreground transition duration-75 group hover:bg-primary/10  flex-row justify-start `}
    >
      <subItem.icon
        fontSize="small"
        className={`${isActive ? "!text-primary" : "!text-muted-foreground"}`}
      />
      <span
        className={` font-semisolid text-sm ml-1 ${
          isActive ? "!text-primary" : "!text-foreground"
        }`}
      >
        {StringUtils.capitalize(subItem.name)}
      </span>
    </Link>
  );
};

const DrawerCollapsibleItem = ({
  item,
  isExpanded,
  setExpanded,
  isLoadingMetadata,
  isFetchingMetadata,
  tenantID,
}) => {
  DrawerCollapsibleItem.propTypes = {
    item: PropTypes.object.isRequired,
    isExpanded: PropTypes.bool.isRequired,
    setExpanded: PropTypes.func.isRequired,
    isLoadingMetadata: PropTypes.bool.isRequired,
    isFetchingMetadata: PropTypes.bool.isRequired,
    tenantID: PropTypes.number.isRequired,
  };
  return (
    <div>
      <Button
        color="default" variant="filled"
        className="w-full justify-between font-medium rounded px-1 py-5 text-center inline-flex items-center"
        onClick={() => setExpanded()}
      >
        <item.icon className="!w-5 !h-5 !text-muted-foreground ml-1" />
        <span className="flex-1 ms-2 text-left font-semibold rtl:text-right whitespace-nowrap text-foreground">
          {item.title}
        </span>
        {isExpanded ? (
          <IoChevronUp size={16} />
        ) : (
            <IoChevronDown size={16} />
        )}
      </Button>
      {isExpanded && (
        <ul className=" space-y-2 rounded mt-2">
          <li>
            {isLoadingMetadata || isFetchingMetadata ? (
              <div role="status" className=" animate-pulse">
                <div className="h-8 bg-surface-200 rounded    mb-2"></div>
                <div className="h-8 bg-surface-200 rounded    mb-2"></div>
                <div className="h-8 bg-surface-200 rounded    mb-2"></div>
                <div className="h-8 bg-surface-200 rounded    mb-2"></div>
              </div>
            ) : (
              item.subItems.map((subItem, subIndex) => (
                <DrawerSubMenuItem
                  key={subIndex}
                  subItem={subItem}
                  tenantID={tenantID}
                />
              ))
            )}
            {item.addButton && (
              <Button
                onClick={item.addButton.onClick}
                color="default" variant="outlined"
                size="middle"
                icon={<item.addButton.icon className="!w-4 !h-4" />}
                className="w-full"
              >

                {item.addButton.text}
              </Button>
            )}
          </li>
        </ul>
      )}
    </div>
  );
};

export const MainDrawerList = () => {
  const navigate = useNavigate();
  const { user } = useAuthState();
  const { isLoadingTenants, tenants } = useTenantState();
  const { tenantID } = useParams();
  const [ref] = useComponentSize();

  const [menuItemExpandedState, setMenuItemExpandedState] = useState({
    databaseSchema: false,
    userManagement: false,
  });

  const {
    isLoading: isLoadingDatabaseMetadata,
    isFetching: isFetchingDatabaseMetadata,
    data: databaseMetadata,
  } = useQuery({
    queryKey: [CONSTANTS.REACT_QUERY_KEYS.DATABASE_METADATA(tenantID)],
    queryFn: () => getDatabaseMetadataAPI({ tenantID: tenantID }),
    enabled: Boolean(user),
    refetchOnWindowFocus: false,
  });

  const _handleNavigateToEditTenantPage = () => {
    if (tenantID) {
      navigate(CONSTANTS.ROUTES.UPDATE_TENANT.path(tenantID));
    }
  };
  const _handleNavigateToAddTenantPage = () => {
    navigate(CONSTANTS.ROUTES.ADD_TENANT.path());
  };

  const _navigateToAddDatabaseSchema = () => {
    navigate(CONSTANTS.ROUTES.ADD_SCHEMA.path(tenantID));
  };
  console.log({ databaseMetadata });

  // Define the drawer list items as an array of objects
  const drawerListItems = [
    {
      type: "collapsible",
      title: CONSTANTS.STRINGS.MAIN_DRAWER_DATABASE_TITLE,
      icon: BsServer,
      expandedStateKey: "databaseSchema",
      subItems:
        databaseMetadata?.schemas?.map((schema) => ({
          name: schema.databaseSchemaName,
          path: CONSTANTS.ROUTES.VIEW_SCHEMA.path(
            tenantID,
            schema.databaseSchemaName
          ),
          icon: MdOutlineSchema,
        })) || [],
      addButton: {
        text: CONSTANTS.STRINGS.MAIN_DRAWER_ADD_DATABASE_SCHEMA_BUTTON,
        onClick: _navigateToAddDatabaseSchema,
        icon: FaPlus,
      },
    },
    {
      type: "link",
      title: CONSTANTS.STRINGS.MAIN_DRAWER_QUERIES_TITLE,
      icon: PiFileSql,
      path: CONSTANTS.ROUTES.RAW_SQL_QUERY.path(tenantID),
    },
    {
      type: "link",
      title: CONSTANTS.STRINGS.MAIN_DRAWER_DATABASE_CHAT_TITLE,
      icon: IoChatbubblesOutline,
      path: CONSTANTS.ROUTES.DATABASE_CHAT.path(tenantID),
    },
    {
      type: "collapsible",
      title: CONSTANTS.STRINGS.MAIN_DRAWER_USER_MANAGEMENT_TITLE,
      icon: FaUserCog,
      expandedStateKey: "userManagement",
      subItems: [
        {
          name: "Users",
          path: CONSTANTS.ROUTES.VIEW_TENANT_USERS.path(tenantID),
          icon: FiUsers,
        },
        {
          name: "Roles and permissions",
          path: CONSTANTS.ROUTES.VIEW_TENANT_ROLES.path(tenantID),
          icon: MdOutlineLockPerson,
        },
      ],
    },
  ];

  return (
    <aside
      id="logo-sidebar"
      className=" w-full h-[calc(100vh-50px)] overflow-y-auto transition-transform bg-background  flex flex-col justify-start items-stretch gap-2 "
      aria-label="Sidebar"
      ref={ref}
    >
      <div className="h-full p-2 overflow-y-auto bg-background flex flex-col justify-start items-stretch gap-2">
        {isLoadingTenants ? (
          <div
            role="status"
            className=" animate-pulse w-full flex flex-row justify-start items-end"
          >
            <div className="h-10 bg-surface-200 w-10 rounded-md"></div>
            <div className="flex flex-col justify-start items-start flex-grow ms-2">
              <div className="h-2 bg-surface-200 rounded    mb-2 w-16"></div>
              <div className="h-2 bg-surface-200 rounded    mb-2 w-full"></div>
              <div className="h-2 bg-surface-200 rounded    mb-0 w-full"></div>
            </div>
          </div>
        ) : tenants && tenants.length > 0 ? (
          <div className="flex flex-row justify-around items-center w-full">
            <TenantSelectionDropdown />
            {
                <Button
                onClick={_handleNavigateToEditTenantPage}
                  color="default" variant="filled"
                  className="h-full ml-2"
              >
                  <IoSettingsOutline className="w-5 h-5 text-muted-foreground" />
                </Button>
            }
          </div>
        ) : (
          <>
                <Button
              onClick={_handleNavigateToAddTenantPage}
                  color="default" variant="filled"
                  className="w-full py-1 px-2 mt-1 mb-2 text-sm item-center flex flex-row items-center justify-center font-medium"
            >
              {CONSTANTS.STRINGS.ADD_TENANT_FORM_TITLE}
              <FaPlus className="!w-4 !h-4 !text-white ml-1" />
                </Button>
            <NoEntityUI
              message={CONSTANTS.STRINGS.NO_TENANT_CREATED_TILL_NOW}
            />
          </>
        )}

        {tenantID ? (
          <>
            {drawerListItems.map((item, index) => {
              if (item.type === "collapsible") {
                return (
                  <DrawerCollapsibleItem
                    key={index}
                    item={item}
                    isExpanded={menuItemExpandedState[item.expandedStateKey]}
                    setExpanded={() =>
                      setMenuItemExpandedState((prevState) => ({
                        ...prevState,
                        [item.expandedStateKey]:
                          !prevState[item.expandedStateKey],
                      }))
                    }
                    isLoadingMetadata={isLoadingDatabaseMetadata}
                    isFetchingMetadata={isFetchingDatabaseMetadata}
                    tenantID={tenantID}
                  />
                );
              } else if (item.type === "link") {
                return (
                  <DrawerLinkItem key={index} item={item} tenantID={tenantID} />
                );
              }
              return null;
            })}
          </>
        ) : null}
      </div>
    </aside>
  );
};
