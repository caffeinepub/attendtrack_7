import LeaveTypes "../types/leave";
import CommonTypes "../types/common";
import EmployeeTypes "../types/employee";
import LeaveLib "../lib/leave";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  employees : Map.Map<CommonTypes.UserId, EmployeeTypes.Employee>,
  leaveRequests : Map.Map<Nat, LeaveLib.LeaveRequest>,
  leaveBalances : Map.Map<CommonTypes.UserId, LeaveLib.LeaveBalance>,
) {
  // Mixin-owned counter for leave request IDs
  var leaveIdCounter : Nat = 0;

  /// Check if caller is manager or admin
  private func isManagerOrAdmin(caller : CommonTypes.UserId) : Bool {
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

  /// Ensure leave balance exists for employee
  private func ensureBalance(employeeId : CommonTypes.UserId) {
    if (leaveBalances.get(employeeId) == null) {
      leaveBalances.add(employeeId, LeaveLib.defaultBalance(employeeId));
    };
  };

  /// Submit a leave request
  public shared ({ caller }) func submitLeaveRequest(req : LeaveTypes.SubmitLeaveRequest) : async { #ok : LeaveTypes.LeaveRequestInfo; #err : Text } {
    switch (employees.get(caller)) {
      case (?emp) {
        if (not emp.isActive) { return #err("Employee account is inactive") };
      };
      case null { return #err("Employee not found — please register first") };
    };

    ensureBalance(caller);

    let balance = switch (leaveBalances.get(caller)) {
      case (?b) { b };
      case null { LeaveLib.defaultBalance(caller) };
    };

    let days = LeaveLib.countDays(req.startDate, req.endDate);

    if (not LeaveLib.deductBalance(balance, req.leaveType, days)) {
      return #err("Insufficient leave balance");
    };

    // Deduct balance immediately on submission
    let newBalance = LeaveLib.balanceAfterDeduct(balance, req.leaveType, days);
    leaveBalances.add(caller, newBalance);

    let id = leaveIdCounter;
    leaveIdCounter += 1;

    let request = LeaveLib.createRequest(id, caller, req, Time.now());
    leaveRequests.add(id, request);

    #ok(request.toInfo());
  };

  /// Get own leave requests
  public shared query ({ caller }) func getMyLeaveRequests() : async [LeaveTypes.LeaveRequestInfo] {
    LeaveLib.getByEmployee(leaveRequests, caller);
  };

  /// Get own leave balance
  public shared query ({ caller }) func getMyLeaveBalance() : async LeaveTypes.LeaveBalance {
    switch (leaveBalances.get(caller)) {
      case (?b) { b };
      case null { LeaveLib.defaultBalance(caller) };
    };
  };

  /// Review (approve/reject) a leave request (manager/admin)
  public shared ({ caller }) func reviewLeaveRequest(review : LeaveTypes.ReviewLeaveRequest) : async { #ok : LeaveTypes.LeaveRequestInfo; #err : Text } {
    if (not isManagerOrAdmin(caller)) {
      return #err("Access denied: manager or admin role required");
    };

    switch (leaveRequests.get(review.leaveRequestId)) {
      case (?req) {
        switch (req.status) {
          case (#pending) {};
          case _ { return #err("Leave request is not in pending status") };
        };

        // If rejected, restore balance
        if (not review.approved) {
          switch (leaveBalances.get(req.employeeId)) {
            case (?balance) {
              let days = LeaveLib.countDays(req.startDate, req.endDate);
              let newBalance = LeaveLib.balanceAfterRestore(balance, req.leaveType, days);
              leaveBalances.add(req.employeeId, newBalance);
            };
            case null {};
          };
        };

        req.applyReview(caller, review.approved, review.note, Time.now());
        #ok(req.toInfo());
      };
      case null { #err("Leave request not found") };
    };
  };

  /// Get pending leave requests filtered by department (manager/admin)
  public shared query ({ caller }) func getPendingLeaveRequests(department : ?Text) : async [LeaveTypes.LeaveRequestInfo] {
    if (not isManagerOrAdmin(caller)) { return [] };

    switch (department) {
      case (?dept) {
        let result = List.empty<LeaveTypes.LeaveRequestInfo>();
        for ((_, req) in leaveRequests.entries()) {
          switch (req.status) {
            case (#pending) {
              switch (employees.get(req.employeeId)) {
                case (?emp) {
                  if (emp.department == dept) {
                    result.add(req.toInfo());
                  };
                };
                case null {};
              };
            };
            case _ {};
          };
        };
        result.toArray();
      };
      case null {
        LeaveLib.getPending(leaveRequests);
      };
    };
  };

  /// Get all leave requests (admin only), optionally filtered by month
  public shared query ({ caller }) func getAllLeaveRequests(month : ?CommonTypes.MonthKey) : async [LeaveTypes.LeaveRequestInfo] {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#admin) {};
          case _ { return [] };
        };
      };
      case null { return [] };
    };
    LeaveLib.getAll(leaveRequests, month);
  };

  /// Cancel own pending leave request
  public shared ({ caller }) func cancelLeaveRequest(requestId : Nat) : async { #ok; #err : Text } {
    switch (leaveRequests.get(requestId)) {
      case (?req) {
        if (req.employeeId != caller) {
          return #err("Access denied: can only cancel own requests");
        };
        switch (req.status) {
          case (#pending) {};
          case _ { return #err("Only pending requests can be cancelled") };
        };
        // Restore balance
        switch (leaveBalances.get(caller)) {
          case (?balance) {
            let days = LeaveLib.countDays(req.startDate, req.endDate);
            let newBalance = LeaveLib.balanceAfterRestore(balance, req.leaveType, days);
            leaveBalances.add(caller, newBalance);
          };
          case null {};
        };
        req.status := #cancelled;
        #ok;
      };
      case null { #err("Leave request not found") };
    };
  };
};
