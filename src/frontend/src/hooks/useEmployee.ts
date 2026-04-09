import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Employee, Role, UserId } from "../types";

const MOCK_EMPLOYEES: Employee[] = [
  {
    id: "emp-001",
    name: "Caria Andan",
    department: "Engineering",
    role: "manager",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "emp-002",
    name: "Sarah Jenkins",
    department: "Communication",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "emp-003",
    name: "Steve Roman",
    department: "Operations",
    role: "manager",
    shift: { startTime: "08:00", endTime: "17:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "emp-004",
    name: "Anika Patel",
    department: "Engineering",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "emp-005",
    name: "Marcus Webb",
    department: "Sales",
    role: "employee",
    shift: { startTime: "10:00", endTime: "19:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now()),
  },
  {
    id: "emp-006",
    name: "Priya Sharma",
    department: "Finance",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: false,
    createdAt: BigInt(Date.now()),
  },
];

export function useAllEmployees() {
  return useQuery<Employee[]>({
    queryKey: ["employees"],
    queryFn: async () => MOCK_EMPLOYEES,
  });
}

export function useEmployee(employeeId: UserId) {
  return useQuery<Employee | null>({
    queryKey: ["employee", employeeId],
    queryFn: async () =>
      MOCK_EMPLOYEES.find((e) => e.id === employeeId) ?? null,
    enabled: !!employeeId,
  });
}

export function useEmployeesByDepartment(department: string) {
  return useQuery<Employee[]>({
    queryKey: ["employees", "department", department],
    queryFn: async () =>
      MOCK_EMPLOYEES.filter((e) => e.department === department),
    enabled: !!department,
  });
}

export function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Employee, "id" | "createdAt">) => {
      // actor.createEmployee(data) when backend is ready
      const newEmployee: Employee = {
        ...data,
        id: `emp-${Date.now()}`,
        createdAt: BigInt(Date.now()),
      };
      return newEmployee;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees"] });
    },
  });
}

export function useUpdateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      updates,
    }: { id: UserId; updates: Partial<Employee> }) => {
      // actor.updateEmployee(id, updates) when backend is ready
      return { id, ...updates };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["employees"] });
      qc.invalidateQueries({ queryKey: ["employee", variables.id] });
    },
  });
}

export function useDepartments() {
  return useQuery<string[]>({
    queryKey: ["departments"],
    queryFn: async () => [
      "Engineering",
      "Communication",
      "Operations",
      "Sales",
      "Finance",
      "HR",
    ],
  });
}
