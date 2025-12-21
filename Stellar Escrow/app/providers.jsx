"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState("client");
  const [walletAddress, setWalletAddress] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Initialize auth state from session storage
  useEffect(() => {
    const storedAuth = sessionStorage.getItem("isAuthenticated");
    const storedRole = sessionStorage.getItem("userRole");
    
    if (storedAuth === "true" && storedRole) {
      setIsAuthenticated(true);
      setRole(storedRole);
    }
    setIsLoading(false);
  }, []);

  // Redirect logic
  useEffect(() => {
    if (isLoading) return;

    const publicPaths = ["/", "/login", "/login/client", "/login/freelancer", "/jobs", "/about", "/help"];
    const isPublicPath = publicPaths.includes(pathname) || pathname.startsWith("/escrow/");

    if (!isAuthenticated && !isPublicPath) {
      router.push("/login");
    } else if (isAuthenticated && pathname === "/login") {
      // Redirect to appropriate dashboard if already logged in
      router.push(role === "client" ? "/client/dashboard" : "/freelancer/dashboard");
    }
  }, [isAuthenticated, pathname, isLoading, router, role]);

  const login = (userRole) => {
    setIsAuthenticated(true);
    setRole(userRole);
    sessionStorage.setItem("isAuthenticated", "true");
    sessionStorage.setItem("userRole", userRole);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setRole("client");
    setWalletAddress(null);
    sessionStorage.removeItem("isAuthenticated");
    sessionStorage.removeItem("userRole");
    router.push("/login");
  };

  return (
    <AppContext.Provider 
      value={{ 
        role, 
        setRole, 
        walletAddress, 
        setWalletAddress,
        isAuthenticated,
        isLoading,
        login,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}

export default function Providers({ children }) {
  return <AppProvider>{children}</AppProvider>;
}
