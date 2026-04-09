import Types "../types/leave";
import CommonTypes "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

module {
  public type LeaveRequest = Types.LeaveRequest;
  public type LeaveRequestInfo = Types.LeaveRequestInfo;
  public type LeaveBalance = Types.LeaveBalance;

  // Default allocations per year
  let DEFAULT_ANNUAL : Nat = 15;
  let DEFAULT_SICK : Nat = 10;
  let DEFAULT_CASUAL : Nat = 5;

  /// Convert mutable LeaveRequest to immutable LeaveRequestInfo
  public func toInfo(self : LeaveRequest) : LeaveRequestInfo {
    {
      id = self.id;
      employeeId = self.employeeId;
      leaveType = self.leaveType;
      startDate = self.startDate;
      endDate = self.endDate;
      reason = self.reason;
      status = self.status;
      reviewedBy = self.reviewedBy;
      reviewNote = self.reviewNote;
      submittedAt = self.submittedAt;
      reviewedAt = self.reviewedAt;
    };
  };

  /// Create a new leave request
  public func createRequest(
    id : Nat,
    employeeId : CommonTypes.UserId,
    req : Types.SubmitLeaveRequest,
    now : CommonTypes.Timestamp,
  ) : LeaveRequest {
    {
      id;
      employeeId;
      leaveType = req.leaveType;
      startDate = req.startDate;
      endDate = req.endDate;
      reason = req.reason;
      var status = #pending;
      var reviewedBy = null;
      var reviewNote = null;
      submittedAt = now;
      var reviewedAt = null;
    };
  };

  /// Initial leave balance for a new employee
  public func defaultBalance(employeeId : CommonTypes.UserId) : LeaveBalance {
    {
      employeeId;
      annual = DEFAULT_ANNUAL;
      sick = DEFAULT_SICK;
      casual = DEFAULT_CASUAL;
    };
  };

  /// Count days between two date keys (inclusive)
  public func countDays(startDate : CommonTypes.DateKey, endDate : CommonTypes.DateKey) : Nat {
    let startDays = parseDateToDays(startDate);
    let endDays = parseDateToDays(endDate);
    if (endDays >= startDays) {
      endDays - startDays + 1;
    } else {
      1;
    };
  };

  /// Parse "YYYY-MM-DD" to approximate day count for comparison
  private func parseDateToDays(dateKey : CommonTypes.DateKey) : Nat {
    let parts = dateKey.split(#char '-').toArray();
    if (parts.size() < 3) { return 0 };
    let year = switch (parts[0].toNat()) { case (?n) n; case null 1970 };
    let month = switch (parts[1].toNat()) { case (?n) n; case null 1 };
    let day = switch (parts[2].toNat()) { case (?n) n; case null 1 };
    let y = if (month <= 2) (if (year > 0) year - 1 else 0) else year;
    let m = if (month <= 2) month + 9 else month - 3;
    365 * y + y / 4 - y / 100 + y / 400 + (153 * m + 2) / 5 + day;
  };

  /// Check if a dateKey starts with the given month prefix "YYYY-MM"
  private func dateInMonth(dateKey : CommonTypes.DateKey, month : CommonTypes.MonthKey) : Bool {
    dateKey.startsWith(#text month);
  };

  /// Deduct leave days from balance — returns false if insufficient balance
  public func deductBalance(balance : LeaveBalance, leaveType : Types.LeaveType, days : Nat) : Bool {
    switch (leaveType) {
      case (#annual) { balance.annual >= days };
      case (#sick) { balance.sick >= days };
      case (#casual) { balance.casual >= days };
      case (#unpaid) { true };
    };
  };

  /// Compute new balance after deducting leave
  public func balanceAfterDeduct(balance : LeaveBalance, leaveType : Types.LeaveType, days : Nat) : LeaveBalance {
    switch (leaveType) {
      case (#annual) {
        { balance with annual = if (balance.annual >= days) balance.annual - days else 0 };
      };
      case (#sick) {
        { balance with sick = if (balance.sick >= days) balance.sick - days else 0 };
      };
      case (#casual) {
        { balance with casual = if (balance.casual >= days) balance.casual - days else 0 };
      };
      case (#unpaid) { balance };
    };
  };

  /// Compute new balance after restoring leave (for cancellation/rejection)
  public func balanceAfterRestore(balance : LeaveBalance, leaveType : Types.LeaveType, days : Nat) : LeaveBalance {
    switch (leaveType) {
      case (#annual) { { balance with annual = balance.annual + days } };
      case (#sick) { { balance with sick = balance.sick + days } };
      case (#casual) { { balance with casual = balance.casual + days } };
      case (#unpaid) { balance };
    };
  };

  /// Restore leave days to balance (kept for API compatibility)
  public func restoreBalance(_balance : LeaveBalance, _leaveType : Types.LeaveType, _days : Nat) {};

  /// Get leave requests for an employee
  public func getByEmployee(
    requests : Map.Map<Nat, LeaveRequest>,
    employeeId : CommonTypes.UserId,
  ) : [LeaveRequestInfo] {
    let result = List.empty<LeaveRequestInfo>();
    for ((_, req) in requests.entries()) {
      if (req.employeeId == employeeId) {
        result.add(toInfo(req));
      };
    };
    result.toArray();
  };

  /// Get pending leave requests (for manager/admin review)
  public func getPending(requests : Map.Map<Nat, LeaveRequest>) : [LeaveRequestInfo] {
    let result = List.empty<LeaveRequestInfo>();
    for ((_, req) in requests.entries()) {
      switch (req.status) {
        case (#pending) { result.add(toInfo(req)) };
        case _ {};
      };
    };
    result.toArray();
  };

  /// Get all leave requests, optionally filtered by month
  public func getAll(
    requests : Map.Map<Nat, LeaveRequest>,
    month : ?CommonTypes.MonthKey,
  ) : [LeaveRequestInfo] {
    let result = List.empty<LeaveRequestInfo>();
    for ((_, req) in requests.entries()) {
      let shouldInclude = switch (month) {
        case (?m) { dateInMonth(req.startDate, m) };
        case null { true };
      };
      if (shouldInclude) { result.add(toInfo(req)) };
    };
    result.toArray();
  };

  /// Apply review decision to a leave request
  public func applyReview(
    self : LeaveRequest,
    reviewedBy : CommonTypes.UserId,
    approved : Bool,
    note : ?Text,
    now : CommonTypes.Timestamp,
  ) {
    self.status := if (approved) #approved else #rejected;
    self.reviewedBy := ?reviewedBy;
    self.reviewNote := note;
    self.reviewedAt := ?now;
  };
};
