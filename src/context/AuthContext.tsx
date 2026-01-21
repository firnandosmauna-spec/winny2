import React, { createContext, useContext, useState, useCallback } from "react";
import type { User, Shift } from "@/types/pos";
import { mockUsers } from "@/data/mock-data";

interface AuthContextType {
  user: User | null;
  shift: Shift | null;
  isAuthenticated: boolean;
  login: (pin: string) => boolean;
  logout: () => void;
  startShift: (startingCash: number) => void;
  endShift: (endingCash: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [shift, setShift] = useState<Shift | null>(null);

  const login = useCallback((pin: string) => {
    const foundUser = mockUsers.find((u) => u.pin === pin);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setShift(null);
  }, []);

  const startShift = useCallback(
    (startingCash: number) => {
      if (user) {
        setShift({
          id: Date.now().toString(),
          userId: user.id,
          startTime: new Date(),
          startingCash,
          totalSales: 0,
          totalTransactions: 0,
        });
      }
    },
    [user]
  );

  const endShift = useCallback((endingCash: number) => {
    setShift((prev) =>
      prev
        ? {
            ...prev,
            endTime: new Date(),
            endingCash,
          }
        : null
    );
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        shift,
        isAuthenticated: !!user,
        login,
        logout,
        startShift,
        endShift,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
