import Types "../types/attendance";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";
import Map "mo:core/Map";
import List "mo:core/List";
import Int "mo:core/Int";
import Float "mo:core/Float";
import Text "mo:core/Text";

module {
  public type AttendanceRecord = Types.AttendanceRecord;
  public type AttendanceRecordInfo = Types.AttendanceRecordInfo;

  // Nanoseconds per unit (all literal values)
  let NS_PER_SEC : Int = 1_000_000_000;
  let NS_PER_MIN : Int = 60_000_000_000;
  let _NS_PER_HOUR : Int = 3_600_000_000_000;
  let NS_PER_DAY : Int = 86_400_000_000_000;

  /// Convert mutable AttendanceRecord to immutable AttendanceRecordInfo
  public func toInfo(self : AttendanceRecord) : AttendanceRecordInfo {
    {
      employeeId = self.employeeId;
      date = self.date;
      status = self.status;
      checkInTime = self.checkInTime;
      checkOutTime = self.checkOutTime;
      totalMinutes = self.totalMinutes;
      note = self.note;
    };
  };

  /// Compute date key "YYYY-MM-DD" from timestamp (nanoseconds since Unix epoch)
  public func dateKeyFromTimestamp(ts : CommonTypes.Timestamp) : CommonTypes.DateKey {
    // ts is nanoseconds since Unix epoch (1970-01-01)
    let totalDays : Int = ts / NS_PER_DAY;
    // Gregorian calendar computation
    let z : Int = totalDays + 719468;
    let era : Int = (if (z >= 0) z else z - 146096) / 146097;
    let doe : Int = z - era * 146097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let d : Int = doy - (153 * mp + 2) / 5 + 1;
    let m : Int = mp + (if (mp < 10) 3 else -9);
    let finalY : Int = y + (if (m <= 2) 1 else 0);
    padDate(finalY, m, d);
  };

  private func padDate(y : Int, m : Int, d : Int) : Text {
    let ys = y.toText();
    let ms = if (m < 10) "0" # m.toText() else m.toText();
    let ds = if (d < 10) "0" # d.toText() else d.toText();
    ys # "-" # ms # "-" # ds;
  };

  /// Compute month key "YYYY-MM" from a date key
  public func monthKeyFromDateKey(dateKey : CommonTypes.DateKey) : CommonTypes.MonthKey {
    // DateKey is "YYYY-MM-DD", so take first 7 chars
    let chars = dateKey.toArray();
    if (chars.size() < 7) { return dateKey };
    var result = "";
    var i = 0;
    for (c in chars.values()) {
      if (i < 7) { result := result # Text.fromChar(c) };
      i += 1;
    };
    result;
  };

  /// Build composite map key: "employeeId|date"
  public func recordKey(employeeId : CommonTypes.UserId, date : CommonTypes.DateKey) : Text {
    employeeId.toText() # "|" # date;
  };

  /// Check in an employee — updates session state and creates/updates today's record
  public func checkIn(
    sessions : Map.Map<CommonTypes.UserId, Types.SessionState>,
    records : Map.Map<Text, AttendanceRecord>,
    employee : EmployeeTypes.Employee,
    now : CommonTypes.Timestamp,
    note : ?Text,
  ) {
    let employeeId = employee.id;
    let date = dateKeyFromTimestamp(now);
    let key = recordKey(employeeId, date);

    // Set session state to checked in
    sessions.add(employeeId, #checkedIn(now));

    // Create or update attendance record
    switch (records.get(key)) {
      case (?existing) {
        existing.checkInTime := ?now;
        existing.note := note;
        // Determine status based on shift
        existing.status := determineStatus(now, employee.shift, date);
      };
      case null {
        let status = determineStatus(now, employee.shift, date);
        let record : AttendanceRecord = {
          employeeId;
          date;
          var status;
          var checkInTime = ?now;
          var checkOutTime = null;
          var totalMinutes = 0;
          var note;
        };
        records.add(key, record);
      };
    };
  };

  /// Check out an employee — closes session, calculates duration
  public func checkOut(
    sessions : Map.Map<CommonTypes.UserId, Types.SessionState>,
    records : Map.Map<Text, AttendanceRecord>,
    employeeId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
    note : ?Text,
  ) {
    let date = dateKeyFromTimestamp(now);
    let key = recordKey(employeeId, date);

    // Compute minutes worked from session
    let minutesWorked = switch (sessions.get(employeeId)) {
      case (?(#checkedIn(checkInTs))) {
        let diff = now - checkInTs;
        if (diff > 0) { Int.abs(diff) / Int.abs(NS_PER_MIN) } else { 0 };
      };
      case _ { 0 };
    };

    // Clear session state
    sessions.remove(employeeId);

    // Update attendance record
    switch (records.get(key)) {
      case (?rec) {
        rec.checkOutTime := ?now;
        rec.totalMinutes := minutesWorked;
        switch (note) {
          case (?n) { rec.note := ?n };
          case null {};
        };
      };
      case null {
        // Create a record for checkout without check-in
        let record : AttendanceRecord = {
          employeeId;
          date;
          var status = #present;
          var checkInTime = null;
          var checkOutTime = ?now;
          var totalMinutes = minutesWorked;
          var note;
        };
        records.add(key, record);
      };
    };
  };

  /// Get current session state for an employee
  public func getSessionState(
    sessions : Map.Map<CommonTypes.UserId, Types.SessionState>,
    records : Map.Map<Text, AttendanceRecord>,
    employeeId : CommonTypes.UserId,
    now : CommonTypes.Timestamp,
  ) : Types.DailySessionInfo {
    let sessionState = switch (sessions.get(employeeId)) {
      case (?s) { s };
      case null { #checkedOut };
    };

    let date = dateKeyFromTimestamp(now);
    let key = recordKey(employeeId, date);
    let todayMinutes = switch (records.get(key)) {
      case (?rec) {
        switch (sessionState) {
          case (#checkedIn(checkInTs)) {
            // Currently checked in — compute live minutes
            let diff = now - checkInTs;
            if (diff > 0) { Int.abs(diff) / Int.abs(NS_PER_MIN) } else { 0 };
          };
          case (#checkedOut) { rec.totalMinutes };
        };
      };
      case null {
        switch (sessionState) {
          case (#checkedIn(checkInTs)) {
            let diff = now - checkInTs;
            if (diff > 0) { Int.abs(diff) / Int.abs(NS_PER_MIN) } else { 0 };
          };
          case (#checkedOut) { 0 };
        };
      };
    };

    { employeeId; sessionState; todayMinutes };
  };

  /// Query attendance records by employee and date range
  public func queryByEmployeeDateRange(
    records : Map.Map<Text, AttendanceRecord>,
    employeeId : CommonTypes.UserId,
    startDate : CommonTypes.DateKey,
    endDate : CommonTypes.DateKey,
  ) : [AttendanceRecordInfo] {
    let result = List.empty<AttendanceRecordInfo>();
    for ((_, rec) in records.entries()) {
      if (
        rec.employeeId == employeeId and
        rec.date >= startDate and
        rec.date <= endDate
      ) {
        result.add(toInfo(rec));
      };
    };
    result.toArray();
  };

  /// Monthly summary for a single employee
  public func monthlySummary(
    records : Map.Map<Text, AttendanceRecord>,
    employeeId : CommonTypes.UserId,
    month : CommonTypes.MonthKey,
  ) : Types.MonthlySummary {
    var presentDays : Nat = 0;
    var absentDays : Nat = 0;
    var lateDays : Nat = 0;
    var halfDays : Nat = 0;
    var leaveDays : Nat = 0;
    var totalMinutesWorked : Nat = 0;
    var totalDays : Nat = 0;

    for ((_, rec) in records.entries()) {
      if (rec.employeeId == employeeId and monthKeyFromDateKey(rec.date) == month) {
        totalDays += 1;
        totalMinutesWorked += rec.totalMinutes;
        switch (rec.status) {
          case (#present) { presentDays += 1 };
          case (#absent) { absentDays += 1 };
          case (#late) { lateDays += 1; presentDays += 1 };
          case (#halfDay) { halfDays += 1 };
          case (#onLeave) { leaveDays += 1 };
        };
      };
    };

    let attendanceRate : Float = if (totalDays == 0) {
      0.0;
    } else {
      (presentDays + lateDays).toFloat() / totalDays.toFloat();
    };

    {
      employeeId;
      month;
      presentDays;
      absentDays;
      lateDays;
      halfDays;
      leaveDays;
      totalMinutesWorked;
      attendanceRate;
    };
  };

  /// Determine attendance status based on check-in time vs shift
  public func determineStatus(
    checkInTime : CommonTypes.Timestamp,
    shift : EmployeeTypes.ShiftSchedule,
    _date : CommonTypes.DateKey,
  ) : Types.AttendanceStatus {
    // Extract hour and minute from timestamp
    let totalSecs : Int = checkInTime / NS_PER_SEC;
    let secInDay : Int = Int.rem(totalSecs, 86400);
    let checkInHour : Nat = Int.abs(secInDay) / 3600;
    let checkInMin : Nat = (Int.abs(secInDay) % 3600) / 60;

    // Grace period: 15 minutes late
    let shiftStartMins : Nat = shift.startHour * 60 + shift.startMinute;
    let checkInMins : Nat = checkInHour * 60 + checkInMin;

    if (checkInMins <= shiftStartMins + 15) {
      #present;
    } else {
      #late;
    };
  };
};
