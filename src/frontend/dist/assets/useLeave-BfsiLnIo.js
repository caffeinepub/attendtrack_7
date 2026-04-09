import { u as useQuery, d as useMutation } from "./card-38uB0b3L.js";
import { f as useQueryClient } from "./index-BkTY_gOB.js";
const MOCK_LEAVE_REQUESTS = [
  {
    id: 1,
    employeeId: "principal-emp-1",
    leaveType: "annual",
    startDate: "2026-04-14",
    endDate: "2026-04-18",
    reason: "Family vacation planned for spring break.",
    status: "pending",
    submittedAt: BigInt(Date.now() - 864e5)
  },
  {
    id: 2,
    employeeId: "principal-emp-1",
    leaveType: "sick",
    startDate: "2026-03-22",
    endDate: "2026-03-23",
    reason: "Flu symptoms — doctor recommended rest.",
    status: "approved",
    reviewedBy: "emp-001",
    reviewNote: "Get well soon!",
    submittedAt: BigInt(Date.now() - 864e6),
    reviewedAt: BigInt(Date.now() - 8e8)
  },
  {
    id: 3,
    employeeId: "emp-002",
    leaveType: "casual",
    startDate: "2026-04-10",
    endDate: "2026-04-10",
    reason: "Personal errand — bank appointment.",
    status: "pending",
    submittedAt: BigInt(Date.now() - 432e5)
  }
];
const MOCK_LEAVE_BALANCE = {
  employeeId: "principal-emp-1",
  annual: 12,
  sick: 8,
  casual: 5
};
function useMyLeaveRequests(employeeId) {
  return useQuery({
    queryKey: ["leave-requests", employeeId],
    queryFn: async () => MOCK_LEAVE_REQUESTS.filter((r) => r.employeeId === employeeId),
    enabled: !!employeeId
  });
}
function usePendingLeaveRequests() {
  return useQuery({
    queryKey: ["leave-requests", "pending"],
    queryFn: async () => MOCK_LEAVE_REQUESTS.filter((r) => r.status === "pending")
  });
}
function useAllLeaveRequests() {
  return useQuery({
    queryKey: ["leave-requests", "all"],
    queryFn: async () => MOCK_LEAVE_REQUESTS
  });
}
function useLeaveBalance(employeeId) {
  return useQuery({
    queryKey: ["leave-balance", employeeId],
    queryFn: async () => MOCK_LEAVE_BALANCE,
    enabled: !!employeeId
  });
}
function useSubmitLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return {
        id: Date.now(),
        ...data,
        status: "pending",
        submittedAt: BigInt(Date.now())
      };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["leave-requests", variables.employeeId]
      });
      qc.invalidateQueries({ queryKey: ["leave-requests", "pending"] });
    }
  });
}
function useReviewLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leave-requests"] });
    }
  });
}
export {
  usePendingLeaveRequests as a,
  useMyLeaveRequests as b,
  useSubmitLeaveRequest as c,
  useAllLeaveRequests as d,
  useReviewLeaveRequest as e,
  useLeaveBalance as u
};
