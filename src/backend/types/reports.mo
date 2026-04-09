import Common "common";

module {
  public type DateKey = Common.DateKey;
  public type MonthKey = Common.MonthKey;

  public type DepartmentStats = {
    department : Text;
    month : MonthKey;
    totalEmployees : Nat;
    avgAttendanceRate : Float;
    totalLateArrivals : Nat;
    totalAbsences : Nat;
    totalOvertimeMinutes : Nat;
  };

  public type IndividualAttendanceRate = {
    employeeId : Common.UserId;
    employeeName : Text;
    month : MonthKey;
    attendanceRate : Float;
    presentDays : Nat;
    totalWorkDays : Nat;
  };

  public type LateTrend = {
    date : DateKey;
    department : ?Text;
    lateCount : Nat;
    lateEmployeeIds : [Common.UserId];
  };

  public type OvertimeTrend = {
    date : DateKey;
    department : ?Text;
    totalOvertimeMinutes : Nat;
    employeeCount : Nat;
  };
};
