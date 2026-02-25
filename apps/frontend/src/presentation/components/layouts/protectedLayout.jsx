import React, { useEffect } from "react";
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";
import logo from "../../../assets/logo.png";

import { CONSTANTS } from "../../../constants";
import {
  useAuthActions,
  useAuthState,
} from "../../../logic/contexts/authContext";
import { MainDrawerList } from "../drawerList/mainDrawerList";
import { Breadcrumbs } from "../ui/breadCrumbs";
import { ReactQueryLoadingErrorWrapper } from "../ui/reactQueryLoadingErrorWrapper";
import { UserAvatar } from "../ui/userAvatar";
import { useTheme } from "../../../logic/contexts/themeContext";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { Button } from "../ui/button";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../ui/resizable";
export const ProtectedLayout = () => {
  const { firebaseUserState } = useAuthState();
  const { tenantID } = useParams();
  const { getUserConfig } = useAuthActions();
  const { toggleTheme, isDarkMode } = useTheme();

  const navigate = useNavigate();

  useEffect(() => {
    if (tenantID && firebaseUserState && firebaseUserState.user) {
      getUserConfig({ tenantID });
    }
  }, [tenantID, getUserConfig, firebaseUserState]);
  useEffect(() => {
    if (
      firebaseUserState &&
      !firebaseUserState.isLoading &&
      !firebaseUserState.user
    ) {
      navigate(CONSTANTS.ROUTES.SIGN_IN.path());
    }
  }, [firebaseUserState]);

  return (
    <ReactQueryLoadingErrorWrapper
      isLoading={!firebaseUserState || firebaseUserState.isLoading}
      error={firebaseUserState.error}
      loadingContainerClass="h-screen w-screen bg-background text-foreground flex flex-col justify-center items-center"
    >
      <div className="flex h-screen w-screen flex-col justify-start items-stretch overflow-hidden">
        <nav className="w-full border-b border-border bg-background">
          <div className="px-3 py-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-start rtl:justify-end">
                <Link to={"/"} className="flex">
                  <img src={logo} className="w-8 h-8"></img>
                  <span className="ml-2 self-center text-xl !font-extrabold whitespace-nowrap text-text-main aldrich-logo">
                    {CONSTANTS.APP_NAME}
                  </span>
                </Link>
              </div>
              <Breadcrumbs />


              <div className="flex flex-row justify-end items-center gap-2">
                <Button
                  color="default" variant="filled"
                  icon={isDarkMode ? <MdLightMode /> : <MdDarkMode />}
                  onClick={toggleTheme}
                  title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                />
                <UserAvatar />
              </div>
            </div>
          </div>
        </nav>
        <ResizablePanelGroup
          direction="horizontal"
          autoSaveId={
            CONSTANTS.RESIZABLE_PANEL_KEYS.MAIN_DRAWER_LIST_SEPARATION
          }
          className={"h-full"}
        >
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <MainDrawerList />
          </ResizablePanel>
          <ResizableHandle withHandle={true} />
          <ResizablePanel defaultSize={80}>
            <div className="w-full h-[calc(100vh-50px)] overflow-y-auto bg-background">
              <Outlet />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </ReactQueryLoadingErrorWrapper>
  );
};
