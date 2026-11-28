"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const AUTH_STORAGE_KEY = "electromart_auth_user_v1";

export interface AuthUser {
  name: string;
  phoneOrEmail: string;
}

interface LoginModalOptions {
  pendingProductName?: string;
  onSuccess?: () => void;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  loginModalOpen: boolean;
  pendingProductName: string | null;
  openLoginModal: (options?: LoginModalOptions) => void;
  closeLoginModal: () => void;
  login: (credentials: { phoneOrEmail: string; name?: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      typeof (parsed as AuthUser).phoneOrEmail === "string" &&
      typeof (parsed as AuthUser).name === "string"
    ) {
      return parsed as AuthUser;
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredUser(user: AuthUser | null): void {
  if (typeof window === "undefined") return;
  try {
    if (user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function deriveDisplayName(phoneOrEmail: string, explicitName?: string): string {
  const trimmedName = explicitName?.trim();
  if (trimmedName) return trimmedName;

  const trimmedId = phoneOrEmail.trim();
  if (trimmedId.includes("@")) {
    const localPart = trimmedId.split("@")[0] || "Member";
    return localPart.charAt(0).toUpperCase() + localPart.slice(1);
  }
  return "Member";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [pendingProductName, setPendingProductName] = useState<string | null>(
    null
  );

  const pendingActionRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setUser(readStoredUser());
      setHydrated(true);
    });

    const onStorage = (event: StorageEvent) => {
      if (event.key === AUTH_STORAGE_KEY) {
        setUser(readStoredUser());
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const openLoginModal = useCallback((options?: LoginModalOptions) => {
    pendingActionRef.current = options?.onSuccess ?? null;
    setPendingProductName(options?.pendingProductName ?? null);
    setLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setLoginModalOpen(false);
    setPendingProductName(null);
    pendingActionRef.current = null;
  }, []);

  const login = useCallback(
    (credentials: { phoneOrEmail: string; name?: string }) => {
      const nextUser: AuthUser = {
        name: deriveDisplayName(credentials.phoneOrEmail, credentials.name),
        phoneOrEmail: credentials.phoneOrEmail.trim(),
      };

      setUser(nextUser);
      writeStoredUser(nextUser);

      const pendingAction = pendingActionRef.current;
      pendingActionRef.current = null;
      setPendingProductName(null);
      setLoginModalOpen(false);

      pendingAction?.();
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    writeStoredUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      hydrated,
      loginModalOpen,
      pendingProductName,
      openLoginModal,
      closeLoginModal,
      login,
      logout,
    }),
    [
      user,
      hydrated,
      loginModalOpen,
      pendingProductName,
      openLoginModal,
      closeLoginModal,
      login,
      logout,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
