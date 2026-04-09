export type UserId = string;
export type DateKey = string; // "YYYY-MM-DD"
export type Timestamp = bigint;

export type Role = "employee" | "manager" | "admin";

export type AttendanceStatus =
  | "present"
  | "absent"
  | "late"
  | "half-day"
  | "on-leave"
  | "pending";

export type SessionState = "not-started" | "checked-in" | "checked-out";

export type LeaveType = "annual" | "sick" | "casual";
export type LeaveStatus = "pending" | "approved" | "rejected";

export interface ShiftSchedule {
  startTime: string; // "HH:MM"
  endTime: string;
  workDays: number[]; // 0=Sun, 6=Sat
}

export interface Employee {
  id: UserId;
  name: string;
  department: string;
  role: Role;
  shift: ShiftSchedule;
  isActive: boolean;
  createdAt: Timestamp;
}

export interface AttendanceRecord {
  employeeId: UserId;
  date: DateKey;
  status: AttendanceStatus;
  checkInTime?: Timestamp;
  checkOutTime?: Timestamp;
  totalMinutes: number;
  note?: string;
}

export interface LeaveRequest {
  id: number;
  employeeId: UserId;
  leaveType: LeaveType;
  startDate: DateKey;
  endDate: DateKey;
  reason: string;
  status: LeaveStatus;
  reviewedBy?: UserId;
  reviewNote?: string;
  submittedAt: Timestamp;
  reviewedAt?: Timestamp;
}

export interface LeaveBalance {
  employeeId: UserId;
  annual: number;
  sick: number;
  casual: number;
}

export interface MonthlySummary {
  employeeId: UserId;
  month: string; // "YYYY-MM"
  presentDays: number;
  absentDays: number;
  lateDays: number;
  halfDays: number;
  leaveDays: number;
  totalMinutesWorked: number;
  attendanceRate: number; // 0-100
}

export interface DailySessionInfo {
  employeeId: UserId;
  sessionState: SessionState;
  todayMinutes: number;
}

export interface DepartmentStats {
  department: string;
  month: string;
  totalEmployees: number;
  avgAttendanceRate: number;
  totalLateArrivals: number;
  totalAbsences: number;
  totalOvertimeMinutes: number;
}

export interface AuthUser {
  principalId: string;
  employee?: Employee;
  role: Role;
}
