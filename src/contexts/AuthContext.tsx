/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { OApi } from "../services/apiClient";
import type { AuthenticatedUser, AuthenticatedUserPayload } from "../types/authenticatedUser";
import {
  AUTH_LOGOUT_EVENT,
  AUTH_USER_KEY,
  clearPersistedAuth,
  emitSessionCleared,
  getAccessToken,
  notifyAuthExpiry,
} from "../utils/authSession";
import { normalizeUser } from "../utils/userNormalizer";

interface AuthContextType { // Type definition for the authentication context
  currentUser: AuthenticatedUser | null;
  setCurrentUser: (user: AuthenticatedUser | null) => void;
  handleLogout: (options?: { expired?: boolean; redirectToLogin?: boolean }) => Promise<void>;
  saveUserToContext: (apiResponse: AuthenticatedUserPayload) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_QUERY_KEYS = [ // list of query keys related to authentication that should be cleared on logout or session expiration
  ["getMe"],
  ["userProfile"],
  ["getCart"],
  ["wishlist"],
  ["orders"],
  ["admin-orders"],
  ["admin-statistics"],
] as const;
const PUBLIC_AUTH_PATHS = new Set(["/login", "/register", "/forgot-password"]); // set of public paths that do not require authentication

export const AuthProvider = ({ children }: { children: ReactNode }) => { // AuthProvider component that provides authentication context to its children
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  const [currentUser, setCurrentUser] = useState<AuthenticatedUser | null>(() => { // initialize currentUser state from localStorage or sessionStorage if access token is present
    const accessToken = getAccessToken();
    const savedUser = localStorage.getItem(AUTH_USER_KEY) || sessionStorage.getItem(AUTH_USER_KEY);

    if (!accessToken || !savedUser) {
      if (savedUser && !accessToken) {
        clearPersistedAuth();
      }

      return null;
    }

    try {
      // Khôi phục người dùng đã lưu sau khi trình duyệt được làm mới.
      return normalizeUser(JSON.parse(savedUser));
    } catch {
      clearPersistedAuth();
      return null;
    }
  });

  const clearAuthQueries = useCallback(async () => {
    await Promise.all(AUTH_QUERY_KEYS.map((queryKey) => queryClient.cancelQueries({ queryKey: [...queryKey] })));
    AUTH_QUERY_KEYS.forEach((queryKey) => {
      queryClient.removeQueries({ queryKey: [...queryKey] });
    });
  }, [queryClient]);

  const teardownSession = useCallback(
    async (options?: { expired?: boolean; redirectToLogin?: boolean }) => {
      clearPersistedAuth();
      OApi.http.setSecurityData(null);
      setCurrentUser(null);
      await clearAuthQueries();
      emitSessionCleared();

      if (options?.expired) {
        notifyAuthExpiry();
      }

      if (options?.redirectToLogin !== false && !PUBLIC_AUTH_PATHS.has(location.pathname)) {
        navigate("/login", { replace: true });
      }
    },
    [clearAuthQueries, location.pathname, navigate]
  );

  const handleLogout = useCallback(
    async (options?: { expired?: boolean; redirectToLogin?: boolean }) => {
      const accessToken = getAccessToken();

      if (!options?.expired && accessToken) {
        OApi.http.setSecurityData(accessToken);

        try {
          await OApi.auth.logout();
        } catch (error) {
          console.error("Logout API failed:", error);
        } finally {
          OApi.http.setSecurityData(null);
        }
      }

      await teardownSession(options);
    },
    [teardownSession]
  );

  const saveUserToContext = (apiResponse: AuthenticatedUserPayload) => {
    const normalizedUser = normalizeUser(apiResponse);
    if (!getAccessToken() || (!normalizedUser.email && !normalizedUser.id)) {
      return;
    }

    // Đồng bộ state React và localStorage trong cùng một thao tác đăng nhập.
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(normalizedUser));
    setCurrentUser(normalizedUser);
  };

  useEffect(() => {
    const syncTokenState = (expired = true) => {
      const accessToken = getAccessToken();

      if (!accessToken && currentUser) {
        void teardownSession({ expired, redirectToLogin: true });
      }
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key && event.key !== "accessToken" && event.key !== AUTH_USER_KEY) {
        return;
      }

      if (event.key === AUTH_USER_KEY && event.newValue && getAccessToken()) {
        try {
          setCurrentUser(normalizeUser(JSON.parse(event.newValue)));
          return;
        } catch {
          clearPersistedAuth();
        }
      }

      syncTokenState(true);
    };

    const handleForcedLogout = () => {
      void teardownSession({ expired: true, redirectToLogin: true });
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(AUTH_LOGOUT_EVENT, handleForcedLogout as EventListener);

    // A storage event is only dispatched to other tabs. Polling also catches
    // a same-tab accessToken deletion made manually in DevTools.
    const tokenCheckInterval = window.setInterval(() => syncTokenState(false), 250);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(AUTH_LOGOUT_EVENT, handleForcedLogout as EventListener);
      window.clearInterval(tokenCheckInterval);
    };
  }, [currentUser, teardownSession]);

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser, handleLogout, saveUserToContext }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
