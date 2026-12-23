"use client";

import { useAuth0 } from "@auth0/auth0-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  ReactNode,
} from "react";
import { useAuth, useAppState } from "@/store/useStore";
import { setApiAccessToken } from "@/lib/api-client";
import { useGetUserDetails } from "@/app/api/react-query/common";
import { useGetProjects } from "@/app/api/react-query/projects";
import {
  getLastSelection,
  saveLastSelection,
} from "@/lib/last-selection-storage";
import UploadCsvModalHost from "@/components/transactions/upload-csv/UploadCsvModalHost";
import { Toaster } from "sonner";

interface AuthManagerProps {
  children: ReactNode;
}

type AuthContextType = {
  getAccessToken: (refreshToken?: boolean) => Promise<void>;
  logoutUser: () => void;
};

const AuthContext = createContext<AuthContextType>({
  getAccessToken: async () => {},
  logoutUser: () => {},
});

declare global {
  interface Window {
    __getAccessToken?: () => Promise<void>;
    __logoutUser?: () => void;
  }
}

export function AuthManager({ children }: AuthManagerProps) {
  const { isAuthenticated, getAccessTokenSilently, logout } = useAuth0();
  const { accessToken, setAccessToken, user, setUser, clearAuth } = useAuth();
  const {
    currentOrganisation,
    setCurrentOrganisation,
    selectedProject,
    setSelectedProject,
    setCurrentProject,
  } = useAppState();
  const { data: userDetails } = useGetUserDetails();
  const { data: projects } = useGetProjects();

  const hasRestoredOrganisationRef = useRef(false);
  const hasRestoredProjectRef = useRef(false);

  const getToken = useCallback(
    async (refreshToken?: boolean) => {
      try {
        const token = await getAccessTokenSilently();
        setAccessToken(token);
        setApiAccessToken(token);

        if (refreshToken) {
          setCurrentProject("");
        }
      } catch (error) {
        console.error("Error getting access token:", error);
      }
    },
    [getAccessTokenSilently, setAccessToken, setCurrentProject],
  );

  const logoutUser = useCallback(() => {
    setCurrentProject("");
    clearAuth();
    setApiAccessToken(null);
    hasRestoredOrganisationRef.current = false;
    hasRestoredProjectRef.current = false;
    logout({
      logoutParams: {
        returnTo: typeof window !== "undefined" ? window.location.origin : "",
      },
    });
  }, [clearAuth, logout, setCurrentProject]);

  useEffect(() => {
    if (isAuthenticated && !accessToken) {
      getToken();
    }
  }, [isAuthenticated, accessToken, getToken]);

  useEffect(() => {
    if (userDetails) {
      setUser(userDetails);
    }
  }, [accessToken, setUser, userDetails]);

  useEffect(() => {
    if (!userDetails || hasRestoredOrganisationRef.current) {
      return;
    }
    hasRestoredOrganisationRef.current = true;

    const { organisationId } = getLastSelection(userDetails.id);
    const isRememberedOrganisationValid = userDetails.organisations.some(
      (organisation) => organisation.organisationId.toString() === organisationId,
    );

    if (isRememberedOrganisationValid) {
      setCurrentOrganisation(organisationId);
      return;
    }

    const firstOrganisationId =
      userDetails.organisations[0]?.organisationId.toString() ?? "";
    setCurrentOrganisation(firstOrganisationId);
    saveLastSelection(userDetails.id, { organisationId: firstOrganisationId });
  }, [userDetails, setCurrentOrganisation]);

  useEffect(() => {
    if (!userDetails || !projects || hasRestoredProjectRef.current) {
      return;
    }
    hasRestoredProjectRef.current = true;

    const { projectId } = getLastSelection(userDetails.id);
    const rememberedProject = projects.find(
      (project) => project.id === projectId,
    );

    if (rememberedProject) {
      setSelectedProject(rememberedProject);
      return;
    }

    setSelectedProject(null);
    saveLastSelection(userDetails.id, { projectId: "" });
  }, [userDetails, projects, setSelectedProject]);

  useEffect(() => {
    if (
      !user?.id ||
      !hasRestoredOrganisationRef.current ||
      !hasRestoredProjectRef.current
    ) {
      return;
    }
    saveLastSelection(user.id, {
      organisationId: currentOrganisation,
      projectId: selectedProject?.id ?? "",
    });
  }, [user, currentOrganisation, selectedProject]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.__getAccessToken = () => getToken(true);
      window.__logoutUser = logoutUser;
    }
  }, [getToken, logoutUser]);

  return (
    <AuthContext.Provider
      value={{
        getAccessToken: getToken,
        logoutUser,
      }}
    >
      <button
        style={{ position: "absolute", visibility: "hidden" }}
        id="getToken"
        onClick={logoutUser}
      >
        Get Token
      </button>
      <Toaster />
      <UploadCsvModalHost />
      {children}
    </AuthContext.Provider>
  );
}

export const AuthContexts = () => useContext(AuthContext);
