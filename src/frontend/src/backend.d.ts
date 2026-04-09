import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface OvertimeTrend {
    employeeCount: bigint;
    date: DateKey;
    department?: string;
    totalOvertimeMinutes: bigint;
}
export type Timestamp = bigint;
export interface LeaveRequestInfo {
    id: bigint;
    status: LeaveStatus;
    endDate: DateKey;
    submittedAt: Timestamp;
    reviewNote?: string;
    reviewedAt?: Timestamp;
    reviewedBy?: UserId;
    employeeId: UserId;
    leaveType: LeaveType;
    startDate: DateKey;
    reason: string;
}
export interface ReviewLeaveRequest {
    note?: string;
    leaveRequestId: bigint;
    approved: boolean;
}
export interface IndividualAttendanceRate {
    month: MonthKey;
    employeeName: string;
    totalWorkDays: bigint;
    presentDays: bigint;
    attendanceRate: number;
    employeeId: UserId;
}
export type DateKey = string;
export interface CreateEmployeeRequest {
    name: string;
    role: Role;
    shift: ShiftSchedule;
    department: string;
}
export interface MonthlySummary {
    month: MonthKey;
    halfDays: bigint;
    presentDays: bigint;
    attendanceRate: number;
    employeeId: UserId;
    lateDays: bigint;
    absentDays: bigint;
    leaveDays: bigint;
    totalMinutesWorked: bigint;
}
export interface LateTrend {
    lateEmployeeIds: Array<UserId>;
    date: DateKey;
    lateCount: bigint;
    department?: string;
}
export interface EmployeeInfo {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    role: Role;
    isActive: boolean;
    shift: ShiftSchedule;
    department: string;
}
export type UserId = Principal;
export interface UpdateEmployeeRequest {
    name?: string;
    role?: Role;
    isActive?: boolean;
    shift?: ShiftSchedule;
    department?: string;
}
export interface AttendanceRecordInfo {
    status: AttendanceStatus;
    date: DateKey;
    note?: string;
    checkInTime?: Timestamp;
    employeeId: UserId;
    checkOutTime?: Timestamp;
    totalMinutes: bigint;
}
export interface SubmitLeaveRequest {
    endDate: DateKey;
    leaveType: LeaveType;
    startDate: DateKey;
    reason: string;
}
export interface DepartmentStats {
    totalEmployees: bigint;
    month: MonthKey;
    totalAbsences: bigint;
    totalLateArrivals: bigint;
    avgAttendanceRate: number;
    department: string;
    totalOvertimeMinutes: bigint;
}
export interface ShiftSchedule {
    endHour: bigint;
    endMinute: bigint;
    startMinute: bigint;
    startHour: bigint;
}
export interface DailySessionInfo {
    sessionState: SessionState;
    employeeId: UserId;
    todayMinutes: bigint;
}
export interface LeaveBalance {
    sick: bigint;
    annual: bigint;
    employeeId: UserId;
    casual: bigint;
}
export type SessionState = {
    __kind__: "checkedIn";
    checkedIn: Timestamp;
} | {
    __kind__: "checkedOut";
    checkedOut: null;
};
export type MonthKey = string;
export enum AttendanceStatus {
    onLeave = "onLeave",
    halfDay = "halfDay",
    present = "present",
    late = "late",
    absent = "absent"
}
export enum LeaveStatus {
    cancelled = "cancelled",
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum LeaveType {
    sick = "sick",
    annual = "annual",
    unpaid = "unpaid",
    casual = "casual"
}
export enum Role {
    manager = "manager",
    admin = "admin",
    employee = "employee"
}
export interface backendInterface {
    cancelLeaveRequest(requestId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    checkIn(note: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    checkOut(note: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAllLeaveRequests(month: MonthKey | null): Promise<Array<LeaveRequestInfo>>;
    getDepartmentStats(department: string, month: MonthKey): Promise<DepartmentStats>;
    getEmployee(id: UserId): Promise<{
        __kind__: "ok";
        ok: EmployeeInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getEmployeeAttendance(employeeId: UserId, startDate: DateKey, endDate: DateKey): Promise<{
        __kind__: "ok";
        ok: Array<AttendanceRecordInfo>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getIndividualAttendanceRates(month: MonthKey, department: string | null): Promise<Array<IndividualAttendanceRate>>;
    getLateTrend(startDate: DateKey, endDate: DateKey, department: string | null): Promise<Array<LateTrend>>;
    getMyAttendance(startDate: DateKey, endDate: DateKey): Promise<Array<AttendanceRecordInfo>>;
    getMyLeaveBalance(): Promise<LeaveBalance>;
    getMyLeaveRequests(): Promise<Array<LeaveRequestInfo>>;
    getMyMonthlySummary(month: MonthKey): Promise<MonthlySummary>;
    getMyProfile(): Promise<{
        __kind__: "ok";
        ok: EmployeeInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getMySessionState(): Promise<DailySessionInfo>;
    getOvertimeTrend(startDate: DateKey, endDate: DateKey, department: string | null): Promise<Array<OvertimeTrend>>;
    getPendingLeaveRequests(department: string | null): Promise<Array<LeaveRequestInfo>>;
    getTeamSessionStates(department: string | null): Promise<Array<DailySessionInfo>>;
    listDepartments(): Promise<Array<string>>;
    listEmployees(activeOnly: boolean): Promise<Array<EmployeeInfo>>;
    markAttendance(employeeId: UserId, date: DateKey, status: AttendanceStatus, note: string | null): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerEmployee(req: CreateEmployeeRequest): Promise<{
        __kind__: "ok";
        ok: EmployeeInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    registerEmployeeFor(employeeId: UserId, req: CreateEmployeeRequest): Promise<{
        __kind__: "ok";
        ok: EmployeeInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    reviewLeaveRequest(review: ReviewLeaveRequest): Promise<{
        __kind__: "ok";
        ok: LeaveRequestInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitLeaveRequest(req: SubmitLeaveRequest): Promise<{
        __kind__: "ok";
        ok: LeaveRequestInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
    updateEmployee(id: UserId, req: UpdateEmployeeRequest): Promise<{
        __kind__: "ok";
        ok: EmployeeInfo;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
