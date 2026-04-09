import Types "../types/employee";
import CommonTypes "../types/common";
import EmployeeLib "../lib/employee";
import Map "mo:core/Map";
import Time "mo:core/Time";

mixin (employees : Map.Map<CommonTypes.UserId, EmployeeLib.Employee>) {

  /// Check caller role, return error text if not admin
  private func checkAdmin(caller : CommonTypes.UserId) : ?Text {
    switch (employees.get(caller)) {
      case (?emp) {
        switch (emp.role) {
          case (#admin) { null };
          case _ { ?"Access denied: admin role required" };
        };
      };
      case null {
        if (employees.size() == 0) { null } // bootstrap
        else { ?"Access denied: not a registered employee" };
      };
    };
  };

  /// Register a new employee for a given principal (admin only, or bootstrap)
  public shared ({ caller }) func registerEmployee(req : Types.CreateEmployeeRequest) : async { #ok : Types.EmployeeInfo; #err : Text } {
    // Self-registration: employee registers themselves
    // First registration bootstraps as admin
    let isBootstrap = employees.size() == 0;

    if (not isBootstrap) {
      switch (checkAdmin(caller)) {
        case (?err) { return #err(err) };
        case null {};
      };
    };

    if (employees.containsKey(caller)) {
      return #err("Employee already registered with this principal");
    };

    let newEmp = EmployeeLib.new(caller, req, Time.now());
    if (isBootstrap) {
      newEmp.role := #admin;
    };
    employees.add(caller, newEmp);
    #ok(newEmp.toInfo());
  };

  /// Admin registers an employee for a specific principal
  public shared ({ caller }) func registerEmployeeFor(employeeId : CommonTypes.UserId, req : Types.CreateEmployeeRequest) : async { #ok : Types.EmployeeInfo; #err : Text } {
    let isBootstrap = employees.size() == 0;

    if (not isBootstrap) {
      switch (checkAdmin(caller)) {
        case (?err) { return #err(err) };
        case null {};
      };
    };

    if (employees.containsKey(employeeId)) {
      return #err("Employee already exists with this ID");
    };

    let newEmp = EmployeeLib.new(employeeId, req, Time.now());
    if (isBootstrap) {
      newEmp.role := #admin;
    };
    employees.add(employeeId, newEmp);
    #ok(newEmp.toInfo());
  };

  /// Update employee profile
  public shared ({ caller }) func updateEmployee(id : CommonTypes.UserId, req : Types.UpdateEmployeeRequest) : async { #ok : Types.EmployeeInfo; #err : Text } {
    switch (employees.get(caller)) {
      case (?callerEmp) {
        switch (callerEmp.role) {
          case (#admin) {};
          case (#manager) {
            switch (req.role) {
              case (?_) { return #err("Access denied: only admin can change roles") };
              case null {};
            };
          };
          case (#employee) {
            if (id != caller) { return #err("Access denied: can only update own profile") };
            switch (req.role) {
              case (?_) { return #err("Access denied: cannot change own role") };
              case null {};
            };
            switch (req.department) {
              case (?_) { return #err("Access denied: cannot change own department") };
              case null {};
            };
          };
        };
      };
      case null { return #err("Access denied: not a registered employee") };
    };

    switch (employees.get(id)) {
      case (?emp) {
        emp.applyUpdate(req);
        #ok(emp.toInfo());
      };
      case null { #err("Employee not found") };
    };
  };

  /// Get own employee profile
  public shared query ({ caller }) func getMyProfile() : async { #ok : Types.EmployeeInfo; #err : Text } {
    switch (EmployeeLib.getById(employees, caller)) {
      case (?info) { #ok(info) };
      case null { #err("Employee profile not found") };
    };
  };

  /// Get any employee's profile
  public shared query ({ caller }) func getEmployee(id : CommonTypes.UserId) : async { #ok : Types.EmployeeInfo; #err : Text } {
    switch (employees.get(caller)) {
      case null { return #err("Access denied: not a registered employee") };
      case _ {};
    };
    switch (EmployeeLib.getById(employees, id)) {
      case (?info) { #ok(info) };
      case null { #err("Employee not found") };
    };
  };

  /// List employees — activeOnly=true returns only active, false returns all
  public shared query ({ caller }) func listEmployees(activeOnly : Bool) : async [Types.EmployeeInfo] {
    switch (employees.get(caller)) {
      case null { return [] };
      case _ {};
    };
    if (activeOnly) {
      EmployeeLib.listActive(employees);
    } else {
      EmployeeLib.listAll(employees);
    };
  };

  /// List all unique department names
  public shared query ({ caller }) func listDepartments() : async [Text] {
    EmployeeLib.listDepartments(employees);
  };
};
