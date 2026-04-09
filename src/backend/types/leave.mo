import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type DateKey = Common.DateKey;

  public type LeaveType = {
    #annual;
    #sick;
    #casual;
    #unpaid;
  };

  public type LeaveStatus = {
    #pending;
    #approved;
    #rejected;
    #cancelled;
  };

  public type LeaveRequest = {
    id : Nat;
    employeeId : UserId;
    leaveType : LeaveType;
    startDate : DateKey;
    endDate : DateKey;
    reason : Text;
    var status : LeaveStatus;
    var reviewedBy : ?UserId;
    var reviewNote : ?Text;
    submittedAt : Timestamp;
    var reviewedAt : ?Timestamp;
  };

  // Shared version for API boundary
  public type LeaveRequestInfo = {
    id : Nat;
    employeeId : UserId;
    leaveType : LeaveType;
    startDate : DateKey;
    endDate : DateKey;
    reason : Text;
    status : LeaveStatus;
    reviewedBy : ?UserId;
    reviewNote : ?Text;
    submittedAt : Timestamp;
    reviewedAt : ?Timestamp;
  };

  public type LeaveBalance = {
    employeeId : UserId;
    annual : Nat;
    sick : Nat;
    casual : Nat;
  };

  public type SubmitLeaveRequest = {
    leaveType : LeaveType;
    startDate : DateKey;
    endDate : DateKey;
    reason : Text;
  };

  public type ReviewLeaveRequest = {
    leaveRequestId : Nat;
    approved : Bool;
    note : ?Text;
  };
};
