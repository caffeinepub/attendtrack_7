import CommonTypes "types/common";
import EmployeeTypes "types/employee";
import AttendanceTypes "types/attendance";
import LeaveLib "lib/leave";
import AttendanceLib "lib/attendance";
import Map "mo:core/Map";
import EmployeeApi "mixins/employee-api";
import AttendanceApi "mixins/attendance-api";
import LeaveApi "mixins/leave-api";
import ReportsApi "mixins/reports-api";

actor {
  // --- State ---
  let employees = Map.empty<CommonTypes.UserId, EmployeeTypes.Employee>();
  let sessions = Map.empty<CommonTypes.UserId, AttendanceTypes.SessionState>();
  let attendanceRecords = Map.empty<Text, AttendanceLib.AttendanceRecord>();
  let leaveRequests = Map.empty<Nat, LeaveLib.LeaveRequest>();
  let leaveBalances = Map.empty<CommonTypes.UserId, LeaveLib.LeaveBalance>();

  // --- Mixins ---
  include EmployeeApi(employees);
  include AttendanceApi(employees, sessions, attendanceRecords);
  include LeaveApi(employees, leaveRequests, leaveBalances);
  include ReportsApi(employees, attendanceRecords);
};
