"use client";

import AOS from "aos";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { usePathname } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";
import { User, UserRole } from "@/types";
import { MOCK_USERS } from "@/lib/mock-data";

interface AuthContextValue {
  user: User | null;
  loginAsRole: (role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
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

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 40,
      anchorPlacement: "top-bottom",
    });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [pathname]);

  const loginAsRole = (role: UserRole) => {
    const matched = MOCK_USERS.find((u) => u.role === role) || MOCK_USERS[0];
    setUser(matched);
  };

  const logout = () => setUser(null);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      themes={["light", "dark"]}
      storageKey="libraryhub-theme"
    >
      <QueryClientProvider client={queryClient}>
        <AuthContext.Provider value={{ user, loginAsRole, logout }}>
          {children}
        </AuthContext.Provider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AppProviders");
  return ctx;
}
