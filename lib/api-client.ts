import axios from "axios";
import { BASE_URL } from "./api-constant";
import { toast } from "sonner";
import { getQueryClient } from "@/app/provider";
import { CAPABILITIES_QUERY_KEY } from "@/app/api/react-query/capabilities";

declare module "axios" {
  export interface AxiosRequestConfig {
    // Skip the global 403 toast/capabilities-refetch for calls where a 403
    // is an expected, silently-handled outcome (e.g. contracts visibility).
    suppressErrorToast?: boolean;
  }
}

const AUTH_TOKEN_KEY = "authToken";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "*/*",
  },
});

export const getErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    const message =
      error.response?.data?.error ||
      error.response?.data?.detail ||
      error.response?.data?.message;
    if (typeof message === "string") return message;
  }

  if (error instanceof Error && error.message) return error.message;
  return fallback;
};

export const setApiAccessToken = (token: string | null) => {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }

  if (typeof window === "undefined") {
    return;
  }

  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }
};

// Flag to avoid duplicate 401 handling
let isAuthErrorHandled = false;

// Only add interceptors in browser environment
if (typeof window !== "undefined") {
  apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data && !config.headers["Content-Type"]) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  });

  apiClient.interceptors.response.use(
    (response) => {
      isAuthErrorHandled = false;
      return response;
    },
    async (error) => {
      if (error.response?.status === 403) {
        if (!error.config?.suppressErrorToast) {
          toast.error("You don't have access to do that.");
          getQueryClient().invalidateQueries({
            queryKey: [CAPABILITIES_QUERY_KEY],
          });
        }
        return Promise.reject(error);
      }

      if (error.response?.status === 401 && !isAuthErrorHandled) {
        isAuthErrorHandled = true;
        toast.error("Session expired. Please log in again.");
        try {
          setApiAccessToken(null);
          localStorage.removeItem("authUser");
          document.getElementById("getToken")?.click();
        } catch {}
        window.location.href = "/";
      }
      return Promise.reject(error);
    },
  );
}

export default apiClient;
