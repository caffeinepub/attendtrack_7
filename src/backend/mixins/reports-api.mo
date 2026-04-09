import ReportTypes "../types/reports";
import AttendanceTypes "../types/attendance";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";
import ReportsLib "../lib/reports";
import Map "mo:core/Map";

mixin (
  employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
  records : Map.Map<Text, AttendanceTypes.AttendanceRecord>,
) {

  /// Check if caller has manager or admin role
  private func isReportManagerOrAdmin(caller : CommonTypes.UserId) : Bool {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#manager or #admin) { true };
          case _ { false };
        };
      };
      case null { false };
    };
  };

  /// Department-level attendance statistics for a month
  public shared query ({ caller }) func getDepartmentStats(department : Text, month : CommonTypes.MonthKey) : async ReportTypes.DepartmentStats {
    ReportsLib.departmentStats(employees, records, department, month);
  };

  /// Individual attendance rates for all employees in a month (optional department filter)
  public shared query ({ caller }) func getIndividualAttendanceRates(month : CommonTypes.MonthKey, department : ?Text) : async [ReportTypes.IndividualAttendanceRate] {
    if (not isReportManagerOrAdmin(caller)) { return [] };
    ReportsLib.individualRates(employees, records, month, department);
  };

  /// Late arrival trend data
  public shared query ({ caller }) func getLateTrend(startDate : CommonTypes.DateKey, endDate : CommonTypes.DateKey, department : ?Text) : async [ReportTypes.LateTrend] {
    if (not isReportManagerOrAdmin(caller)) { return [] };
    ReportsLib.lateTrend(employees, records, startDate, endDate, department);
  };

  /// Overtime trend data
  public shared query ({ caller }) func getOvertimeTrend(startDate : CommonTypes.DateKey, endDate : CommonTypes.DateKey, department : ?Text) : async [ReportTypes.OvertimeTrend] {
    if (not isReportManagerOrAdmin(caller)) { return [] };
    ReportsLib.overtimeTrend(employees, records, startDate, endDate, department);
  };
};
