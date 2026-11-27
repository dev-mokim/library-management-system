"use client";

import React, { createContext, useContext, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { User, UserRole } from "@/types";
import { MOCK_USERS } from "@/lib/mock-data";

interface AuthContextValue {
  user: User | null;
  loginAsRole: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [user, setUser] = useState<User | null>(null);

  const loginAsRole = (role: UserRole) => {
    const matched = MOCK_USERS.find((u) => u.role === role) || MOCK_USERS[0];
    setUser(matched);
  };

  const logout = () => setUser(null);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={{ user, loginAsRole, logout }}>
        {children}
      </AuthContext.Provider>
    </QueryClientProvider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AppProviders");
  return ctx;
}
