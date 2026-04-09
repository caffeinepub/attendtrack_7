import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type DateKey = Common.DateKey;

  public type SessionState = {
    #checkedIn : Timestamp; // timestamp when checked in
    #checkedOut;
  };

  public type CheckInEvent = {
    employeeId : UserId;
    timestamp : Timestamp;
    note : ?Text;
  };

  public type CheckOutEvent = {
    employeeId : UserId;
    timestamp : Timestamp;
    note : ?Text;
  };

  public type AttendanceStatus = {
    #present;
    #absent;
    #late;
    #halfDay;
    #onLeave;
  };

  public type AttendanceRecord = {
    employeeId : UserId;
    date : DateKey;
    var status : AttendanceStatus;
    var checkInTime : ?Timestamp;
    var checkOutTime : ?Timestamp;
    var totalMinutes : Nat; // total worked minutes for the day
    var note : ?Text;
  };

  // Shared version for API boundary
  public type AttendanceRecordInfo = {
    employeeId : UserId;
    date : DateKey;
    status : AttendanceStatus;
    checkInTime : ?Timestamp;
    checkOutTime : ?Timestamp;
    totalMinutes : Nat;
    note : ?Text;
  };

  public type DailySessionInfo = {
    employeeId : UserId;
    sessionState : SessionState;
    todayMinutes : Nat;
  };

  public type MonthlySummary = {
    employeeId : UserId;
    month : Common.MonthKey;
    presentDays : Nat;
    absentDays : Nat;
    lateDays : Nat;
    halfDays : Nat;
    leaveDays : Nat;
    totalMinutesWorked : Nat;
    attendanceRate : Float; // 0.0 - 1.0
  };
};
