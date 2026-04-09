import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AttendanceRecord,
  AttendanceStatus,
  DailySessionInfo,
  DateKey,
  MonthlySummary,
  UserId,
} from "../types";

// --- Sample / mock data ---
const today = new Date().toISOString().split("T")[0];

const MOCK_RECORDS: AttendanceRecord[] = Array.from({ length: 22 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - i);
  const date = d.toISOString().split("T")[0];
  const statusOptions: AttendanceStatus[] = [
    "present",
    "present",
    "present",
    "late",
    "absent",
  ];
  return {
    employeeId: "principal-emp-1",
    date,
    status: statusOptions[i % statusOptions.length],
    checkInTime: BigInt(d.setHours(9, i % 3 === 1 ? 15 : 0, 0, 0)),
    checkOutTime: BigInt(d.setHours(18, 0, 0, 0)),
    totalMinutes: 480,
  };
});

const MOCK_SESSION: DailySessionInfo = {
  employeeId: "principal-emp-1",
  sessionState: "not-started",
  todayMinutes: 0,
};

const MOCK_SUMMARY: MonthlySummary = {
  employeeId: "principal-emp-1",
  month: today.slice(0, 7),
  presentDays: 17,
  absentDays: 2,
  lateDays: 3,
  halfDays: 1,
  leaveDays: 2,
  totalMinutesWorked: 8160,
  attendanceRate: 85,
};

export function useMyAttendance(employeeId: UserId) {
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", employeeId],
    queryFn: async () => MOCK_RECORDS,
    enabled: !!employeeId,
  });
}

export function useMyAttendanceMonth(employeeId: UserId, month: string) {
  return useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", employeeId, month],
    queryFn: async () => MOCK_RECORDS.filter((r) => r.date.startsWith(month)),
    enabled: !!employeeId && !!month,
  });
}

export function useDailySession(employeeId: UserId) {
  return useQuery<DailySessionInfo>({
    queryKey: ["session", employeeId],
    queryFn: async () => MOCK_SESSION,
    enabled: !!employeeId,
    refetchInterval: 30_000,
  });
}

export function useMonthlySummary(employeeId: UserId, month: string) {
  return useQuery<MonthlySummary>({
    queryKey: ["summary", employeeId, month],
    queryFn: async () => MOCK_SUMMARY,
    enabled: !!employeeId && !!month,
  });
}

export function useCheckIn(employeeId: UserId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      // actor.checkIn() when backend is ready
      return { success: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session", employeeId] });
      qc.invalidateQueries({ queryKey: ["attendance", employeeId] });
    },
  });
}

export function useCheckOut(employeeId: UserId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      // actor.checkOut() when backend is ready
      return { success: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session", employeeId] });
      qc.invalidateQueries({ queryKey: ["attendance", employeeId] });
    },
  });
}

export function useTeamAttendanceToday(department?: string) {
  return useQuery<AttendanceRecord[]>({
    queryKey: ["team-attendance-today", department],
    queryFn: async () => MOCK_RECORDS.slice(0, 10),
    enabled: true,
    refetchInterval: 60_000,
  });
}
