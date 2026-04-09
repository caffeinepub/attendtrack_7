import { u as useQuery, d as useMutation } from "./card-38uB0b3L.js";
import { f as useQueryClient } from "./index-BkTY_gOB.js";
const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const MOCK_RECORDS = Array.from({ length: 22 }, (_, i) => {
  const d = /* @__PURE__ */ new Date();
  d.setDate(d.getDate() - i);
  const date = d.toISOString().split("T")[0];
  const statusOptions = [
    "present",
    "present",
    "present",
    "late",
    "absent"
  ];
  return {
    employeeId: "principal-emp-1",
    date,
    status: statusOptions[i % statusOptions.length],
    checkInTime: BigInt(d.setHours(9, i % 3 === 1 ? 15 : 0, 0, 0)),
    checkOutTime: BigInt(d.setHours(18, 0, 0, 0)),
    totalMinutes: 480
  };
});
const MOCK_SESSION = {
  employeeId: "principal-emp-1",
  sessionState: "not-started",
  todayMinutes: 0
};
const MOCK_SUMMARY = {
  employeeId: "principal-emp-1",
  month: today.slice(0, 7),
  presentDays: 17,
  absentDays: 2,
  lateDays: 3,
  halfDays: 1,
  leaveDays: 2,
  totalMinutesWorked: 8160,
  attendanceRate: 85
};
function useMyAttendanceMonth(employeeId, month) {
  return useQuery({
    queryKey: ["attendance", employeeId, month],
    queryFn: async () => MOCK_RECORDS.filter((r) => r.date.startsWith(month)),
    enabled: !!employeeId && !!month
  });
}
function useDailySession(employeeId) {
  return useQuery({
    queryKey: ["session", employeeId],
    queryFn: async () => MOCK_SESSION,
    enabled: !!employeeId,
    refetchInterval: 3e4
  });
}
function useMonthlySummary(employeeId, month) {
  return useQuery({
    queryKey: ["summary", employeeId, month],
    queryFn: async () => MOCK_SUMMARY,
    enabled: !!employeeId && !!month
  });
}
function useCheckIn(employeeId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      return { success: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session", employeeId] });
      qc.invalidateQueries({ queryKey: ["attendance", employeeId] });
    }
  });
}
function useCheckOut(employeeId) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      return { success: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["session", employeeId] });
      qc.invalidateQueries({ queryKey: ["attendance", employeeId] });
    }
  });
}
export {
  useMonthlySummary as a,
  useCheckIn as b,
  useCheckOut as c,
  useMyAttendanceMonth as d,
  useDailySession as u
};
