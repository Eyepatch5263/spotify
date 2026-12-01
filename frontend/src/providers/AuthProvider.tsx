"use client";

import {
  ClerkProvider,
  UserButton,
  useAuth,
  useSignIn,
  useUser,
} from "@clerk/nextjs";
import { createContext, useContext, useEffect, useMemo } from "react";
import { axiosInstance } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";
import { useChatStore } from "@/stores/useChatStore";

type AppUser = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  imageUrl: string;
  fullName: string;
};

type AppAuthState = {
  enabled: boolean;
  isLoaded: boolean;
  user: AppUser | null;
  signInWithGoogle: () => void;
};

const unconfiguredAuth: AppAuthState = {
  enabled: false,
  isLoaded: true,
  user: null,
  signInWithGoogle: () => undefined,
};

const AppAuthContext = createContext<AppAuthState>(unconfiguredAuth);

function ClerkBridge({ children }: Readonly<{ children: React.ReactNode }>) {
  const { getToken, userId, isLoaded } = useAuth();
  const { user } = useUser();
  const { signIn } = useSignIn();
  const checkAdminStatus = useAuthStore((state) => state.checkAdminStatus);
  const initSocket = useChatStore((state) => state.initSocket);
  const disconnectSocket = useChatStore((state) => state.disconnectSocket);

  useEffect(() => {
    let cancelled = false;

    const syncSession = async () => {
      if (!isLoaded) return;
      if (!userId) {
        delete axiosInstance.defaults.headers.common.Authorization;
        disconnectSocket();
        return;
      }

      try {
        const token = await getToken();
        if (cancelled) return;
        if (token) {
          axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
          await checkAdminStatus();
          if (!cancelled) initSocket(userId);
        }
      } catch (error: unknown) {
        console.error("Unable to initialize the authenticated session", error);
      }
    };

    void syncSession();
    return () => {
      cancelled = true;
      disconnectSocket();
    };
  }, [checkAdminStatus, disconnectSocket, getToken, initSocket, isLoaded, userId]);

  const value = useMemo<AppAuthState>(() => ({
    enabled: true,
    isLoaded,
    user: user ? {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      imageUrl: user.imageUrl,
      fullName: user.fullName || [user.firstName, user.lastName].filter(Boolean).join(" ") || "Listener",
    } : null,
    signInWithGoogle: () => {
      if (!signIn) return;
      void signIn.sso({
        strategy: "oauth_google",
        redirectUrl: "/authcallback",
        redirectCallbackUrl: "/sso-callback",
      }).then(({ error }) => {
        if (error) console.error("Unable to start Google sign-in", error);
      });
    },
  }), [isLoaded, signIn, user]);

  return <AppAuthContext.Provider value={value}>{children}</AppAuthContext.Provider>;
}

export default function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  if (!publishableKey) {
    return <AppAuthContext.Provider value={unconfiguredAuth}>{children}</AppAuthContext.Provider>;
  }

  return (
    <ClerkProvider publishableKey={publishableKey} afterSignOutUrl="/">
      <ClerkBridge>{children}</ClerkBridge>
    </ClerkProvider>
  );
}

export function useAppAuth() {
  return useContext(AppAuthContext);
}

export function AppAccountButton() {
  const { enabled, isLoaded } = useAppAuth();
  if (!enabled || !isLoaded) return null;
  return <UserButton />;
}
