import Common "common";

module {
  public type UserId = Common.UserId;

  public type Role = {
    #employee;
    #manager;
    #admin;
  };

  public type ShiftSchedule = {
    startHour : Nat; // 0-23
    startMinute : Nat; // 0-59
    endHour : Nat;
    endMinute : Nat;
  };

  public type Employee = {
    id : UserId;
    var name : Text;
    var department : Text;
    var role : Role;
    var shift : ShiftSchedule;
    var isActive : Bool;
    createdAt : Common.Timestamp;
  };

  // Shared (immutable) version for API boundary
  public type EmployeeInfo = {
    id : UserId;
    name : Text;
    department : Text;
    role : Role;
    shift : ShiftSchedule;
    isActive : Bool;
    createdAt : Common.Timestamp;
  };

  public type CreateEmployeeRequest = {
    name : Text;
    department : Text;
    role : Role;
    shift : ShiftSchedule;
  };

  public type UpdateEmployeeRequest = {
    name : ?Text;
    department : ?Text;
    role : ?Role;
    shift : ?ShiftSchedule;
    isActive : ?Bool;
  };
};
