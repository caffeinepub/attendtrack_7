import { u as useQuery, d as useMutation } from "./card-38uB0b3L.js";
import { f as useQueryClient } from "./index-BkTY_gOB.js";
const MOCK_EMPLOYEES = [
  {
    id: "emp-001",
    name: "Caria Andan",
    department: "Engineering",
    role: "manager",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now())
  },
  {
    id: "emp-002",
    name: "Sarah Jenkins",
    department: "Communication",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now())
  },
  {
    id: "emp-003",
    name: "Steve Roman",
    department: "Operations",
    role: "manager",
    shift: { startTime: "08:00", endTime: "17:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now())
  },
  {
    id: "emp-004",
    name: "Anika Patel",
    department: "Engineering",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now())
  },
  {
    id: "emp-005",
    name: "Marcus Webb",
    department: "Sales",
    role: "employee",
    shift: { startTime: "10:00", endTime: "19:00", workDays: [1, 2, 3, 4, 5] },
    isActive: true,
    createdAt: BigInt(Date.now())
  },
  {
    id: "emp-006",
    name: "Priya Sharma",
    department: "Finance",
    role: "employee",
    shift: { startTime: "09:00", endTime: "18:00", workDays: [1, 2, 3, 4, 5] },
    isActive: false,
    createdAt: BigInt(Date.now())
  }
];
function useAllEmployees() {
  return useQuery({
    queryKey: ["employees"],
    queryFn: async () => MOCK_EMPLOYEES
  });
}
function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const newEmployee = {
        ...data,
        id: `emp-${Date.now()}`,
        createdAt: BigInt(Date.now())
      };
      return newEmployee;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["employees"] });
    }
  });
}
function useUpdateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      updates
    }) => {
      return { id, ...updates };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["employees"] });
      qc.invalidateQueries({ queryKey: ["employee", variables.id] });
    }
  });
}
function useDepartments() {
  return useQuery({
    queryKey: ["departments"],
    queryFn: async () => [
      "Engineering",
      "Communication",
      "Operations",
      "Sales",
      "Finance",
      "HR"
    ]
  });
}
export {
  useAllEmployees as a,
  useCreateEmployee as b,
  useUpdateEmployee as c,
  useDepartments as u
};
