import ReportTypes "../types/reports";
import AttendanceTypes "../types/attendance";
import EmployeeTypes "../types/employee";
import CommonTypes "../types/common";
import AttendanceLib "../lib/attendance";
import Map "mo:core/Map";
import List "mo:core/List";
import Float "mo:core/Float";

module {

  // Standard work minutes per day (8 hours)
  let STANDARD_WORK_MINUTES : Nat = 480;

  /// Department-level attendance stats for a given month
  public func departmentStats(
    employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
    records : Map.Map<Text, AttendanceTypes.AttendanceRecord>,
    department : Text,
    month : CommonTypes.MonthKey,
  ) : ReportTypes.DepartmentStats {
    var totalEmployees : Nat = 0;
    var totalPresentDays : Nat = 0;
    var totalWorkDays : Nat = 0;
    var totalLateArrivals : Nat = 0;
    var totalAbsences : Nat = 0;
    var totalOvertimeMinutes : Nat = 0;

    // Collect department employees
    let deptEmployees = List.empty<CommonTypes.UserId>();
    for ((empId, emp) in employees.entries()) {
      if (emp.department == department and emp.isActive) {
        deptEmployees.add(empId);
        totalEmployees += 1;
      };
    };

    // Aggregate records for the month
    for ((_, rec) in records.entries()) {
      if (AttendanceLib.monthKeyFromDateKey(rec.date) == month) {
        // Check if this employee is in the department
        let inDept = deptEmployees.find(func(id) { id == rec.employeeId }) != null;
        if (inDept) {
          totalWorkDays += 1;
          switch (rec.status) {
            case (#present) { totalPresentDays += 1 };
            case (#late) { totalPresentDays += 1; totalLateArrivals += 1 };
            case (#absent) { totalAbsences += 1 };
            case (#halfDay) { totalPresentDays += 1 };
            case (#onLeave) {};
          };
          // Overtime: minutes worked beyond standard work day
          if (rec.totalMinutes > STANDARD_WORK_MINUTES) {
            totalOvertimeMinutes += rec.totalMinutes - STANDARD_WORK_MINUTES;
          };
        };
      };
    };

    let avgAttendanceRate : Float = if (totalWorkDays == 0) {
      0.0;
    } else {
      totalPresentDays.toFloat() / totalWorkDays.toFloat();
    };

    {
      department;
      month;
      totalEmployees;
      avgAttendanceRate;
      totalLateArrivals;
      totalAbsences;
      totalOvertimeMinutes;
    };
  };

  /// Individual attendance rates for a given month
  public func individualRates(
    employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
    records : Map.Map<Text, AttendanceTypes.AttendanceRecord>,
    month : CommonTypes.MonthKey,
    department : ?Text,
  ) : [ReportTypes.IndividualAttendanceRate] {
    let result = List.empty<ReportTypes.IndividualAttendanceRate>();

    for ((empId, emp) in employees.entries()) {
      if (emp.isActive) {
        let inScope = switch (department) {
          case (?dept) { emp.department == dept };
          case null { true };
        };

        if (inScope) {
          var presentDays : Nat = 0;
          var totalWorkDays : Nat = 0;

          for ((_, rec) in records.entries()) {
            if (rec.employeeId == empId and AttendanceLib.monthKeyFromDateKey(rec.date) == month) {
              totalWorkDays += 1;
              switch (rec.status) {
                case (#present or #late or #halfDay) { presentDays += 1 };
                case _ {};
              };
            };
          };

          let attendanceRate : Float = if (totalWorkDays == 0) {
            0.0;
          } else {
            presentDays.toFloat() / totalWorkDays.toFloat();
          };

          result.add({
            employeeId = empId;
            employeeName = emp.name;
            month;
            attendanceRate;
            presentDays;
            totalWorkDays;
          });
        };
      };
    };

    result.toArray();
  };

  /// Late arrival trend data by date range
  public func lateTrend(
    employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
    records : Map.Map<Text, AttendanceTypes.AttendanceRecord>,
    startDate : CommonTypes.DateKey,
    endDate : CommonTypes.DateKey,
    department : ?Text,
  ) : [ReportTypes.LateTrend] {
    // Aggregate late records by date
    let dateCounts = Map.empty<CommonTypes.DateKey, List.List<CommonTypes.UserId>>();

    for ((_, rec) in records.entries()) {
      if (rec.date >= startDate and rec.date <= endDate) {
        switch (rec.status) {
          case (#late) {
            // Check department filter
            let inScope = switch (department) {
              case (?dept) {
                switch (employees.get(rec.employeeId)) {
                  case (?emp) { emp.department == dept };
                  case null { false };
                };
              };
              case null { true };
            };

            if (inScope) {
              switch (dateCounts.get(rec.date)) {
                case (?list) { list.add(rec.employeeId) };
                case null {
                  let newList = List.empty<CommonTypes.UserId>();
                  newList.add(rec.employeeId);
                  dateCounts.add(rec.date, newList);
                };
              };
            };
          };
          case _ {};
        };
      };
    };

    let result = List.empty<ReportTypes.LateTrend>();
    for ((date, lateIds) in dateCounts.entries()) {
      result.add({
        date;
        department;
        lateCount = lateIds.size();
        lateEmployeeIds = lateIds.toArray();
      });
    };
    result.toArray();
  };

  /// Overtime trend data by date range
  public func overtimeTrend(
    employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
    records : Map.Map<Text, AttendanceTypes.AttendanceRecord>,
    startDate : CommonTypes.DateKey,
    endDate : CommonTypes.DateKey,
    department : ?Text,
  ) : [ReportTypes.OvertimeTrend] {
    // Aggregate overtime by date
    let dateOt = Map.empty<CommonTypes.DateKey, { var minutes : Nat; var count : Nat }>();

    for ((_, rec) in records.entries()) {
      if (rec.date >= startDate and rec.date <= endDate and rec.totalMinutes > STANDARD_WORK_MINUTES) {
        let inScope = switch (department) {
          case (?dept) {
            switch (employees.get(rec.employeeId)) {
              case (?emp) { emp.department == dept };
              case null { false };
            };
          };
          case null { true };
        };

        if (inScope) {
          let overtime = rec.totalMinutes - STANDARD_WORK_MINUTES;
          switch (dateOt.get(rec.date)) {
            case (?entry) {
              entry.minutes += overtime;
              entry.count += 1;
            };
            case null {
              dateOt.add(rec.date, { var minutes = overtime; var count = 1 });
            };
          };
        };
      };
    };

    let result = List.empty<ReportTypes.OvertimeTrend>();
    for ((date, entry) in dateOt.entries()) {
      result.add({
        date;
        department;
        totalOvertimeMinutes = entry.minutes;
        employeeCount = entry.count;
      });
    };
    result.toArray();
  };
};
