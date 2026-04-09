import AttendanceTypes "../types/attendance";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";
import AttendanceLib "../lib/attendance";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
  sessions : Map.Map<CommonTypes.UserId, AttendanceTypes.SessionState>,
  records : Map.Map<Text, AttendanceLib.AttendanceRecord>,
) {

  /// Employee checks in
  public shared ({ caller }) func checkIn(note : ?Text) : async { #ok; #err : Text } {
    switch (employees.get(caller)) {
      case (?emp) {
        if (not emp.isActive) { return #err("Employee account is inactive") };
        // Check if already checked in
        switch (sessions.get(caller)) {
          case (?(#checkedIn(_))) { return #err("Already checked in for today") };
          case _ {};
        };
        AttendanceLib.checkIn(sessions, records, emp, Time.now(), note);
        #ok;
      };
      case null { #err("Employee not found — please register first") };
    };
  };

  /// Employee checks out
  public shared ({ caller }) func checkOut(note : ?Text) : async { #ok; #err : Text } {
    switch (employees.get(caller)) {
      case (?emp) {
        if (not emp.isActive) { return #err("Employee account is inactive") };
        // Must be checked in first
        switch (sessions.get(caller)) {
          case (?(#checkedIn(_))) {};
          case _ { return #err("Not currently checked in") };
        };
        AttendanceLib.checkOut(sessions, records, caller, Time.now(), note);
        #ok;
      };
      case null { #err("Employee not found — please register first") };
    };
  };

  /// Get current session state (checked in / out, today's minutes)
  public shared query ({ caller }) func getMySessionState() : async AttendanceTypes.DailySessionInfo {
    AttendanceLib.getSessionState(sessions, records, caller, Time.now());
  };

  /// Query own attendance history by date range
  public shared query ({ caller }) func getMyAttendance(startDate : CommonTypes.DateKey, endDate : CommonTypes.DateKey) : async [AttendanceTypes.AttendanceRecordInfo] {
    AttendanceLib.queryByEmployeeDateRange(records, caller, startDate, endDate);
  };

  /// Monthly summary for self
  public shared query ({ caller }) func getMyMonthlySummary(month : CommonTypes.MonthKey) : async AttendanceTypes.MonthlySummary {
    AttendanceLib.monthlySummary(records, caller, month);
  };

  /// Query any employee's attendance history (manager/admin)
  public shared query ({ caller }) func getEmployeeAttendance(employeeId : CommonTypes.UserId, startDate : CommonTypes.DateKey, endDate : CommonTypes.DateKey) : async { #ok : [AttendanceTypes.AttendanceRecordInfo]; #err : Text } {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#manager or #admin) {};
          case _ { return #err("Access denied: manager or admin role required") };
        };
      };
      case null { return #err("Access denied: not a registered employee") };
    };
    #ok(AttendanceLib.queryByEmployeeDateRange(records, employeeId, startDate, endDate));
  };

  /// Admin manual attendance override
  public shared ({ caller }) func markAttendance(
    employeeId : CommonTypes.UserId,
    date : CommonTypes.DateKey,
    status : AttendanceTypes.AttendanceStatus,
    note : ?Text,
  ) : async { #ok; #err : Text } {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#admin) {};
          case _ { return #err("Access denied: admin role required") };
        };
      };
      case null { return #err("Access denied: not a registered employee") };
    };

    switch (employees.get(employeeId)) {
      case null { return #err("Target employee not found") };
      case _ {};
    };

    let key = AttendanceLib.recordKey(employeeId, date);
    switch (records.get(key)) {
      case (?rec) {
        rec.status := status;
        switch (note) { case (?n) { rec.note := ?n }; case null {} };
      };
      case null {
        let rec : AttendanceTypes.AttendanceRecord = {
          employeeId;
          date;
          var status;
          var checkInTime = null;
          var checkOutTime = null;
          var totalMinutes = 0;
          var note;
        };
        records.add(key, rec);
      };
    };
    #ok;
  };

  /// Get team session states (manager/admin)
  public shared query ({ caller }) func getTeamSessionStates(department : ?Text) : async [AttendanceTypes.DailySessionInfo] {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#manager or #admin) {};
          case _ { return [] };
        };
      };
      case null { return [] };
    };

    let now = Time.now();
    let result = List.empty<AttendanceTypes.DailySessionInfo>();
    for ((empId, emp) in employees.entries()) {
      if (emp.isActive) {
        let inScope = switch (department) {
          case (?dept) { emp.department == dept };
          case null { true };
        };
        if (inScope) {
          result.add(AttendanceLib.getSessionState(sessions, records, empId, now));
        };
      };
    };
    result.toArray();
  };
};
