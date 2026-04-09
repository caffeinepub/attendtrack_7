import Types "../types/employee";
import CommonTypes "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";

module {
  public type Employee = Types.Employee;
  public type EmployeeInfo = Types.EmployeeInfo;

  /// Convert mutable Employee to immutable EmployeeInfo
  public func toInfo(self : Employee) : EmployeeInfo {
    {
      id = self.id;
      name = self.name;
      department = self.department;
      role = self.role;
      shift = self.shift;
      isActive = self.isActive;
      createdAt = self.createdAt;
    };
  };

  /// Create a new employee record
  public func new(id : CommonTypes.UserId, req : Types.CreateEmployeeRequest, now : CommonTypes.Timestamp) : Employee {
    {
      id;
      var name = req.name;
      var department = req.department;
      var role = req.role;
      var shift = req.shift;
      var isActive = true;
      createdAt = now;
    };
  };

  /// Apply update fields to an existing employee
  public func applyUpdate(self : Employee, req : Types.UpdateEmployeeRequest) {
    switch (req.name) { case (?n) { self.name := n }; case null {} };
    switch (req.department) { case (?d) { self.department := d }; case null {} };
    switch (req.role) { case (?r) { self.role := r }; case null {} };
    switch (req.shift) { case (?s) { self.shift := s }; case null {} };
    switch (req.isActive) { case (?a) { self.isActive := a }; case null {} };
  };

  /// List all active employees
  public func listActive(employees : Map.Map<CommonTypes.UserId, Employee>) : [EmployeeInfo] {
    let result = List.empty<EmployeeInfo>();
    for ((_, emp) in employees.entries()) {
      if (emp.isActive) {
        result.add(toInfo(emp));
      };
    };
    result.toArray();
  };

  /// List all employees (including inactive)
  public func listAll(employees : Map.Map<CommonTypes.UserId, Employee>) : [EmployeeInfo] {
    let result = List.empty<EmployeeInfo>();
    for ((_, emp) in employees.entries()) {
      result.add(toInfo(emp));
    };
    result.toArray();
  };

  /// Get employee by ID
  public func getById(employees : Map.Map<CommonTypes.UserId, Employee>, id : CommonTypes.UserId) : ?EmployeeInfo {
    switch (employees.get(id)) {
      case (?emp) { ?toInfo(emp) };
      case null { null };
    };
  };

  /// Get employees by department
  public func getByDepartment(employees : Map.Map<CommonTypes.UserId, Employee>, department : Text) : [EmployeeInfo] {
    let result = List.empty<EmployeeInfo>();
    for ((_, emp) in employees.entries()) {
      if (emp.isActive and emp.department == department) {
        result.add(toInfo(emp));
      };
    };
    result.toArray();
  };

  /// List all unique department names
  public func listDepartments(employees : Map.Map<CommonTypes.UserId, Employee>) : [Text] {
    let depts = Set.empty<Text>();
    for ((_, emp) in employees.entries()) {
      if (emp.isActive) {
        depts.add(emp.department);
      };
    };
    depts.toArray();
  };
};
