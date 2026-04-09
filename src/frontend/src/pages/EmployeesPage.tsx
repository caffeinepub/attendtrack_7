import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { Filter, Pencil, Plus, Search, Users, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/EmptyState";
import {
  useAllEmployees,
  useCreateEmployee,
  useDepartments,
  useUpdateEmployee,
} from "../hooks/useEmployee";
import type { Employee, Role, ShiftSchedule } from "../types";

const ROLES: Role[] = ["employee", "manager", "admin"];
const WORK_DAYS = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 0 },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getAvatarColor(name: string): string {
  const colors = [
    "bg-primary/15 text-primary",
    "bg-accent/15 text-accent",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
    "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300",
    "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  ];
  return colors[name.charCodeAt(0) % colors.length];
}

interface EmployeeFormData {
  name: string;
  department: string;
  role: Role;
  shiftStart: string;
  shiftEnd: string;
  workDays: number[];
  isActive: boolean;
}

const DEFAULT_FORM: EmployeeFormData = {
  name: "",
  department: "",
  role: "employee",
  shiftStart: "09:00",
  shiftEnd: "18:00",
  workDays: [1, 2, 3, 4, 5],
  isActive: true,
};

function formToEmployee(
  form: EmployeeFormData,
): Omit<Employee, "id" | "createdAt"> {
  return {
    name: form.name,
    department: form.department,
    role: form.role,
    shift: {
      startTime: form.shiftStart,
      endTime: form.shiftEnd,
      workDays: form.workDays,
    } as ShiftSchedule,
    isActive: form.isActive,
  };
}

function employeeToForm(emp: Employee): EmployeeFormData {
  return {
    name: emp.name,
    department: emp.department,
    role: emp.role,
    shiftStart: emp.shift.startTime,
    shiftEnd: emp.shift.endTime,
    workDays: emp.shift.workDays,
    isActive: emp.isActive,
  };
}

interface EmployeeFormProps {
  form: EmployeeFormData;
  departments: string[];
  onChange: (form: EmployeeFormData) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
  isLoading?: boolean;
  showDeactivate?: boolean;
  onToggleActive?: () => void;
}

function EmployeeForm({
  form,
  departments,
  onChange,
  onSubmit,
  onCancel,
  submitLabel,
  isLoading,
  showDeactivate,
  onToggleActive,
}: EmployeeFormProps) {
  const toggleWorkDay = (day: number) => {
    const next = form.workDays.includes(day)
      ? form.workDays.filter((d) => d !== day)
      : [...form.workDays, day];
    onChange({ ...form, workDays: next });
  };

  return (
    <div className="flex flex-col gap-5 mt-4">
      {/* Name */}
      <div className="space-y-1.5">
        <Label htmlFor="emp-name">Full Name</Label>
        <Input
          id="emp-name"
          placeholder="e.g. Alex Chen"
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
          data-ocid="emp-form-name"
        />
      </div>

      {/* Department */}
      <div className="space-y-1.5">
        <Label htmlFor="emp-dept">Department</Label>
        <Select
          value={form.department}
          onValueChange={(v) => onChange({ ...form, department: v })}
        >
          <SelectTrigger id="emp-dept" data-ocid="emp-form-department">
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            {departments.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Role */}
      <div className="space-y-1.5">
        <Label htmlFor="emp-role">Role</Label>
        <Select
          value={form.role}
          onValueChange={(v) => onChange({ ...form, role: v as Role })}
        >
          <SelectTrigger id="emp-role" data-ocid="emp-form-role">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            {ROLES.map((r) => (
              <SelectItem key={r} value={r} className="capitalize">
                {r}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Shift hours */}
      <div className="space-y-1.5">
        <Label>Shift Hours</Label>
        <div className="flex items-center gap-2">
          <Input
            type="time"
            value={form.shiftStart}
            onChange={(e) => onChange({ ...form, shiftStart: e.target.value })}
            className="font-mono text-sm"
            data-ocid="emp-form-shift-start"
          />
          <span className="text-muted-foreground text-sm">to</span>
          <Input
            type="time"
            value={form.shiftEnd}
            onChange={(e) => onChange({ ...form, shiftEnd: e.target.value })}
            className="font-mono text-sm"
            data-ocid="emp-form-shift-end"
          />
        </div>
      </div>

      {/* Work days */}
      <div className="space-y-1.5">
        <Label>Work Days</Label>
        <div className="flex flex-wrap gap-1.5">
          {WORK_DAYS.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => toggleWorkDay(d.value)}
              className={cn(
                "w-10 h-8 rounded text-xs font-medium border transition-smooth",
                form.workDays.includes(d.value)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/50",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-2 border-t border-border">
        {showDeactivate && onToggleActive && (
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleActive}
            className={
              form.isActive
                ? "text-destructive border-destructive/30 hover:bg-destructive/5"
                : "text-emerald-600 border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
            }
            data-ocid="emp-toggle-active-btn"
          >
            {form.isActive ? "Deactivate" : "Reactivate"}
          </Button>
        )}
        <div className="flex-1" />
        <Button variant="outline" onClick={onCancel} size="sm">
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
          size="sm"
          disabled={!form.name || !form.department || isLoading}
          data-ocid="emp-form-submit"
        >
          {submitLabel}
        </Button>
      </div>
    </div>
  );
}

// Employee detail/edit dialog
function EmployeeDetailDialog({
  employee,
  departments,
  open,
  onClose,
}: {
  employee: Employee | null;
  departments: string[];
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<EmployeeFormData>(
    employee ? employeeToForm(employee) : DEFAULT_FORM,
  );
  const updateMutation = useUpdateEmployee();

  if (!employee) return null;

  const handleSave = () => {
    updateMutation.mutate(
      { id: employee.id, updates: formToEmployee(form) },
      {
        onSuccess: () => {
          toast.success(`${form.name} updated successfully`);
          onClose();
        },
      },
    );
  };

  const handleToggleActive = () => {
    setForm((f) => ({ ...f, isActive: !f.isActive }));
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="employee-detail-dialog">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Avatar className="w-8 h-8">
              <AvatarFallback
                className={`text-xs ${getAvatarColor(employee.name)}`}
              >
                {getInitials(employee.name)}
              </AvatarFallback>
            </Avatar>
            Edit Employee
          </DialogTitle>
        </DialogHeader>
        <EmployeeForm
          form={form}
          departments={departments}
          onChange={setForm}
          onSubmit={handleSave}
          onCancel={onClose}
          submitLabel="Save Changes"
          isLoading={updateMutation.isPending}
          showDeactivate
          onToggleActive={handleToggleActive}
        />
      </DialogContent>
    </Dialog>
  );
}

export default function EmployeesPage() {
  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();
  const createMutation = useCreateEmployee();

  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState<string>("all");
  const [filterRole, setFilterRole] = useState<string>("all");
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState<EmployeeFormData>({ ...DEFAULT_FORM });
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);

  const allDepts = departments ?? [];

  const filtered = (employees ?? []).filter((e) => {
    const matchSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === "all" || e.department === filterDept;
    const matchRole = filterRole === "all" || e.role === filterRole;
    return matchSearch && matchDept && matchRole;
  });

  const hasFilters =
    filterDept !== "all" || filterRole !== "all" || search !== "";

  const handleAddSubmit = () => {
    createMutation.mutate(formToEmployee(addForm), {
      onSuccess: (emp) => {
        toast.success(`${emp.name} added to ${emp.department}`);
        setAddOpen(false);
        setAddForm({ ...DEFAULT_FORM });
      },
    });
  };

  const clearFilters = () => {
    setSearch("");
    setFilterDept("all");
    setFilterRole("all");
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto" data-ocid="employees-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Employee Management
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {employees?.length ?? 0} total ·{" "}
            {employees?.filter((e) => e.isActive).length ?? 0} active
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => setAddOpen(true)}
          data-ocid="add-employee-btn"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Add Employee
        </Button>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by name or department…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="employee-search"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Select value={filterDept} onValueChange={setFilterDept}>
            <SelectTrigger
              className="w-36 h-9 text-sm"
              data-ocid="filter-department"
            >
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {allDepts.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-28 h-9 text-sm" data-ocid="filter-role">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {ROLES.map((r) => (
                <SelectItem key={r} value={r} className="capitalize">
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="gap-1 text-muted-foreground"
              data-ocid="clear-filters-btn"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <Card className="shadow-subtle">
          <CardContent className="p-0">
            {Array.from({ length: 5 }, (_, i) => i + 1).map((i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0"
              >
                <Skeleton className="w-8 h-8 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-3.5 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-16" />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : (
        <Card className="shadow-subtle">
          <CardContent className="p-0">
            {filtered.length === 0 ? (
              <EmptyState
                icon={<Users className="w-6 h-6" />}
                title={hasFilters ? "No matches found" : "No employees yet"}
                description={
                  hasFilters
                    ? "Try adjusting your search or filters."
                    : "Add your first employee to get started."
                }
                action={
                  !hasFilters
                    ? { label: "Add Employee", onClick: () => setAddOpen(true) }
                    : { label: "Clear Filters", onClick: clearFilters }
                }
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Employee
                      </th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                        Department
                      </th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Role
                      </th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden md:table-cell">
                        Shift
                      </th>
                      <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Status
                      </th>
                      <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((emp) => (
                      <tr
                        key={emp.id}
                        className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors cursor-pointer"
                        onClick={() => setEditEmployee(emp)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && setEditEmployee(emp)
                        }
                        tabIndex={0}
                        data-ocid={`employee-row-${emp.id}`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <Avatar className="w-8 h-8 flex-shrink-0">
                              <AvatarFallback
                                className={`text-xs font-semibold ${getAvatarColor(emp.name)}`}
                              >
                                {getInitials(emp.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="font-medium truncate leading-tight">
                                {emp.name}
                              </p>
                              <p className="text-xs text-muted-foreground font-mono truncate hidden sm:block">
                                {emp.id}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">
                          {emp.department}
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "text-xs capitalize",
                              emp.role === "admin" &&
                                "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
                              emp.role === "manager" &&
                                "bg-violet-100 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
                            )}
                          >
                            {emp.role}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground font-mono hidden md:table-cell">
                          {emp.shift.startTime}–{emp.shift.endTime}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
                              emp.isActive
                                ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
                                : "bg-muted text-muted-foreground border-border",
                            )}
                          >
                            <span
                              className={cn(
                                "w-1.5 h-1.5 rounded-full",
                                emp.isActive
                                  ? "bg-emerald-500"
                                  : "bg-muted-foreground",
                              )}
                            />
                            {emp.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-7 h-7"
                            aria-label={`Edit ${emp.name}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditEmployee(emp);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.stopPropagation();
                                setEditEmployee(emp);
                              }
                            }}
                            data-ocid={`edit-emp-${emp.id}`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Showing count when filtered */}
      {hasFilters && filtered.length > 0 && (
        <p className="text-xs text-muted-foreground text-right">
          Showing {filtered.length} of {employees?.length ?? 0} employees
        </p>
      )}

      {/* Add Employee Slide-over */}
      <Sheet open={addOpen} onOpenChange={setAddOpen}>
        <SheetContent
          className="w-full sm:max-w-md overflow-y-auto"
          data-ocid="add-employee-sheet"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="w-3.5 h-3.5 text-primary" />
              </div>
              Add New Employee
            </SheetTitle>
          </SheetHeader>
          <EmployeeForm
            form={addForm}
            departments={allDepts}
            onChange={setAddForm}
            onSubmit={handleAddSubmit}
            onCancel={() => setAddOpen(false)}
            submitLabel="Add Employee"
            isLoading={createMutation.isPending}
          />
        </SheetContent>
      </Sheet>

      {/* Edit Employee Dialog */}
      <EmployeeDetailDialog
        employee={editEmployee}
        departments={allDepts}
        open={editEmployee !== null}
        onClose={() => setEditEmployee(null)}
      />
    </div>
  );
}
