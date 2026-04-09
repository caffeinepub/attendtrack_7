import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { type ReactNode, createContext, useContext, useState } from "react";
import type { AuthUser, Employee, Role } from "../types";

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  setUserRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Demo employees for sample content
const DEMO_EMPLOYEES: Employee[] = [
  {
    id: "principal-emp-1",
    name: "Alex Morgan",
    department: "Engineering",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "principal-mgr-1",
    name: "Sarah Jenkins",
    department: "HR",
    role: "manager",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "principal-adm-1",
    name: "James Carter",
    department: "Operations",
    role: "admin",
    shift: { startTime: "08:00", endTime: "17:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const { loginStatus, identity, login, clear } = useInternetIdentity();
  const [userRole, setUserRoleState] = useState<Role>("employee");

  const isAuthenticated = loginStatus === "success";
  const isLoading =
    loginStatus === "logging-in" || loginStatus === "initializing";

  const principalId = identity?.getPrincipal().toText() ?? "";

  // Map principal to demo user based on role selection
  const employee = isAuthenticated
    ? (DEMO_EMPLOYEES.find((e) => e.role === userRole) ?? DEMO_EMPLOYEES[0])
    : null;

  const user: AuthUser | null =
    isAuthenticated && employee
      ? { principalId, employee, role: userRole }
      : null;

  const setUserRole = (role: Role) => {
    setUserRoleState(role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        logout: clear,
        setUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
