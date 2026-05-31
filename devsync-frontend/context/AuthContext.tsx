"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User } from "@/types";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isTeamLead: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedToken = localStorage.getItem("devsync_token");
    const storedUser = localStorage.getItem("devsync_user");

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        // Also set token in cookie for middleware if needed, although user specs say localStorage
        Cookies.set('devsync_token', storedToken, { expires: 7 });
      } catch (e) {
        console.error("Failed to parse user from local storage");
        localStorage.removeItem("devsync_token");
        localStorage.removeItem("devsync_user");
        Cookies.remove('devsync_token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = (newToken: string, newUser: User) => {
    localStorage.setItem("devsync_token", newToken);
    localStorage.setItem("devsync_user", JSON.stringify(newUser));
    Cookies.set('devsync_token', newToken, { expires: 7 });
    setToken(newToken);
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("devsync_token");
    localStorage.removeItem("devsync_user");
    Cookies.remove('devsync_token');
    setToken(null);
    setUser(null);
    router.push("/login");
  };

  const isAuthenticated = !!token;
  const isTeamLead = user?.role === "TEAM_LEAD" || user?.role === "ADMIN";
  const isAdmin = user?.role === "ADMIN";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
        isTeamLead,
        isAdmin,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
