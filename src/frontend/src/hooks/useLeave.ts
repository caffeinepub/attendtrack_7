import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { LeaveBalance, LeaveRequest, LeaveType, UserId } from "../types";

const MOCK_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 1,
    employeeId: "principal-emp-1",
    leaveType: "annual",
    startDate: "2026-04-14",
    endDate: "2026-04-18",
    reason: "Family vacation planned for spring break.",
    status: "pending",
    submittedAt: BigInt(Date.now() - 86400000),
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
    submittedAt: BigInt(Date.now() - 864000000),
    reviewedAt: BigInt(Date.now() - 800000000),
  },
  {
    id: 3,
    employeeId: "emp-002",
    leaveType: "casual",
    startDate: "2026-04-10",
    endDate: "2026-04-10",
    reason: "Personal errand — bank appointment.",
    status: "pending",
    submittedAt: BigInt(Date.now() - 43200000),
  },
];

const MOCK_LEAVE_BALANCE: LeaveBalance = {
  employeeId: "principal-emp-1",
  annual: 12,
  sick: 8,
  casual: 5,
};

export function useMyLeaveRequests(employeeId: UserId) {
  return useQuery<LeaveRequest[]>({
    queryKey: ["leave-requests", employeeId],
    queryFn: async () =>
      MOCK_LEAVE_REQUESTS.filter((r) => r.employeeId === employeeId),
    enabled: !!employeeId,
  });
}

export function usePendingLeaveRequests() {
  return useQuery<LeaveRequest[]>({
    queryKey: ["leave-requests", "pending"],
    queryFn: async () =>
      MOCK_LEAVE_REQUESTS.filter((r) => r.status === "pending"),
  });
}

export function useAllLeaveRequests() {
  return useQuery<LeaveRequest[]>({
    queryKey: ["leave-requests", "all"],
    queryFn: async () => MOCK_LEAVE_REQUESTS,
  });
}

export function useLeaveBalance(employeeId: UserId) {
  return useQuery<LeaveBalance>({
    queryKey: ["leave-balance", employeeId],
    queryFn: async () => MOCK_LEAVE_BALANCE,
    enabled: !!employeeId,
  });
}

export function useSubmitLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      employeeId: UserId;
      leaveType: LeaveType;
      startDate: string;
      endDate: string;
      reason: string;
    }) => {
      // actor.submitLeaveRequest(data) when backend is ready
      return {
        id: Date.now(),
        ...data,
        status: "pending" as const,
        submittedAt: BigInt(Date.now()),
      };
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: ["leave-requests", variables.employeeId],
      });
      qc.invalidateQueries({ queryKey: ["leave-requests", "pending"] });
    },
  });
}

export function useReviewLeaveRequest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      requestId: number;
      reviewerId: UserId;
      status: "approved" | "rejected";
      note?: string;
    }) => {
      // actor.reviewLeaveRequest(data) when backend is ready
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["leave-requests"] });
    },
  });
}
