import React, { createContext, useContext, useState, useEffect } from "react";
import api from "../lib/api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User, token: string) => void;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setIsLoading(true);
      console.log("🔍 [Auth] Initializing auth check...");
      const { data } = await api.get("/auth/me");
      console.log("✅ [Auth] User verified successfully:", data.data.email);
      setUser(data.data);
    } catch (error) {
      console.error("❌ [Auth] Verification failed or session expired.");
      setUser(null);
      localStorage.removeItem("token");
    } finally {
      setIsLoading(false);
    }
  };

  const login = (userData: User, token: string) => {
    console.log("🔐 [Auth] Storing token and user state...");
    setUser(userData);
    localStorage.setItem("token", token);
  };

  const logout = async () => {
    try {
      console.log("🚪 [Auth] Logging out...");
      await api.post("/auth/logout");
    } catch (error) {
      console.error("❌ [Auth] Logout request failed:", error);
    } finally {
      setUser(null);
      localStorage.removeItem("token");
      console.log("✅ [Auth] Session cleared locally.");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        checkAuth,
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
