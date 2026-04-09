import { u as useQuery } from "./card-38uB0b3L.js";
const MOCK_DEPT_STATS = [
  {
    department: "Engineering",
    month: "2026-04",
    totalEmployees: 32,
    avgAttendanceRate: 91.5,
    totalLateArrivals: 12,
    totalAbsences: 8,
    totalOvertimeMinutes: 4800
  },
  {
    department: "Sales",
    month: "2026-04",
    totalEmployees: 18,
    avgAttendanceRate: 87.2,
    totalLateArrivals: 19,
    totalAbsences: 14,
    totalOvertimeMinutes: 1920
  },
  {
    department: "HR",
    month: "2026-04",
    totalEmployees: 8,
    avgAttendanceRate: 96,
    totalLateArrivals: 3,
    totalAbsences: 2,
    totalOvertimeMinutes: 960
  },
  {
    department: "Finance",
    month: "2026-04",
    totalEmployees: 12,
    avgAttendanceRate: 93.8,
    totalLateArrivals: 5,
    totalAbsences: 4,
    totalOvertimeMinutes: 2160
  },
  {
    department: "Operations",
    month: "2026-04",
    totalEmployees: 24,
    avgAttendanceRate: 89.4,
    totalLateArrivals: 17,
    totalAbsences: 11,
    totalOvertimeMinutes: 3360
  }
];
const MOCK_TEAM_SUMMARIES = [
  {
    employeeId: "emp-001",
    month: "2026-04",
    presentDays: 19,
    absentDays: 1,
    lateDays: 2,
    halfDays: 0,
    leaveDays: 0,
    totalMinutesWorked: 9120,
    attendanceRate: 95
  },
  {
    employeeId: "emp-002",
    month: "2026-04",
    presentDays: 16,
    absentDays: 2,
    lateDays: 4,
    halfDays: 1,
    leaveDays: 1,
    totalMinutesWorked: 7680,
    attendanceRate: 80
  },
  {
    employeeId: "emp-003",
    month: "2026-04",
    presentDays: 18,
    absentDays: 1,
    lateDays: 1,
    halfDays: 1,
    leaveDays: 1,
    totalMinutesWorked: 8640,
    attendanceRate: 90
  },
  {
    employeeId: "emp-004",
    month: "2026-04",
    presentDays: 20,
    absentDays: 0,
    lateDays: 2,
    halfDays: 0,
    leaveDays: 0,
    totalMinutesWorked: 9600,
    attendanceRate: 100
  },
  {
    employeeId: "emp-005",
    month: "2026-04",
    presentDays: 15,
    absentDays: 3,
    lateDays: 3,
    halfDays: 0,
    leaveDays: 1,
    totalMinutesWorked: 7200,
    attendanceRate: 75
  }
];
const MOCK_WEEKLY_DATA = [
  { day: "Mon", present: 37, late: 4, absent: 2 },
  { day: "Tue", present: 6, late: 8, absent: 3 },
  { day: "Wed", present: 12, late: 5, absent: 4 },
  { day: "Thu", present: 3, late: 2, absent: 6 },
  { day: "Fri", present: 0, late: 0, absent: 0 }
];
function useTeamMonthlySummaries(month) {
  return useQuery({
    queryKey: ["report-team-summaries", month],
    queryFn: async () => MOCK_TEAM_SUMMARIES,
    enabled: !!month
  });
}
function useDepartmentStats(month) {
  return useQuery({
    queryKey: ["dept-stats", month],
    queryFn: async () => MOCK_DEPT_STATS,
    enabled: !!month
  });
}
function useWeeklyAttendanceChart() {
  return useQuery({
    queryKey: ["weekly-chart"],
    queryFn: async () => MOCK_WEEKLY_DATA
  });
}
function useHeadcountToday() {
  return useQuery({
    queryKey: ["headcount-today"],
    queryFn: async () => ({ present: 142, total: 150 }),
    refetchInterval: 6e4
  });
}
export {
  useTeamMonthlySummaries as a,
  useDepartmentStats as b,
  useWeeklyAttendanceChart as c,
  useHeadcountToday as u
};
