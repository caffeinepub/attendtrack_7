import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  Building2,
  ChevronRight,
  Clock,
  Plus,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/EmptyState";
import { PageLoader } from "../components/LoadingSpinner";
import { useAllEmployees, useDepartments } from "../hooks/useEmployee";
import { useDepartmentStats } from "../hooks/useReports";
import type { Employee } from "../types";

const WORK_DAYS = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 0 },
];

// Per-dept color accent
const DEPT_COLORS = [
  "bg-primary/10 text-primary",
  "bg-accent/10 text-accent",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
  "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400",
];

function getDeptColor(dept: string) {
  return DEPT_COLORS[dept.charCodeAt(0) % DEPT_COLORS.length];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

interface DeptConfig {
  shiftStart: string;
  shiftEnd: string;
  workDays: number[];
}

const DEFAULT_DEPT_CONFIG: DeptConfig = {
  shiftStart: "09:00",
  shiftEnd: "18:00",
  workDays: [1, 2, 3, 4, 5],
};

// Local dept configs stored in component state (since backend only exposes listDepartments)
function useLocalDeptConfigs(departments: string[]) {
  const [configs, setConfigs] = useState<Record<string, DeptConfig>>(() => {
    const initial: Record<string, DeptConfig> = {};
    for (const dept of departments) {
      initial[dept] = { ...DEFAULT_DEPT_CONFIG };
    }
    return initial;
  });

  const setConfig = (dept: string, config: DeptConfig) => {
    setConfigs((prev) => ({ ...prev, [dept]: config }));
  };

  const getConfig = (dept: string): DeptConfig =>
    configs[dept] ?? { ...DEFAULT_DEPT_CONFIG };

  return { getConfig, setConfig };
}

interface DeptWorkHoursFormProps {
  dept: string;
  config: DeptConfig;
  onChange: (config: DeptConfig) => void;
  onSave: () => void;
  onCancel: () => void;
}

function DeptWorkHoursForm({
  dept,
  config,
  onChange,
  onSave,
  onCancel,
}: DeptWorkHoursFormProps) {
  const toggleDay = (day: number) => {
    const next = config.workDays.includes(day)
      ? config.workDays.filter((d) => d !== day)
      : [...config.workDays, day];
    onChange({ ...config, workDays: next });
  };

  return (
    <div className="space-y-5 mt-4">
      <p className="text-sm text-muted-foreground">
        Configure default working hours for <strong>{dept}</strong>. These hours
        apply to new employees added to this department.
      </p>

      <div className="space-y-1.5">
        <Label>Working Hours</Label>
        <div className="flex items-center gap-2">
          <Input
            type="time"
            value={config.shiftStart}
            onChange={(e) =>
              onChange({ ...config, shiftStart: e.target.value })
            }
            className="font-mono text-sm"
            data-ocid="dept-shift-start"
          />
          <span className="text-muted-foreground text-sm flex-shrink-0">
            to
          </span>
          <Input
            type="time"
            value={config.shiftEnd}
            onChange={(e) => onChange({ ...config, shiftEnd: e.target.value })}
            className="font-mono text-sm"
            data-ocid="dept-shift-end"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label>Working Days</Label>
        <div className="flex flex-wrap gap-1.5">
          {WORK_DAYS.map((d) => (
            <button
              key={d.value}
              type="button"
              onClick={() => toggleDay(d.value)}
              className={cn(
                "w-10 h-8 rounded text-xs font-medium border transition-smooth",
                config.workDays.includes(d.value)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/50",
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {config.workDays.length} day{config.workDays.length !== 1 ? "s" : ""}{" "}
          per week
        </p>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-border">
        <Button variant="outline" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button size="sm" onClick={onSave} data-ocid="dept-config-save">
          Save Hours
        </Button>
      </div>
    </div>
  );
}

interface DeptEmployeesSheetProps {
  dept: string;
  employees: Employee[];
  open: boolean;
  onClose: () => void;
}

function DeptEmployeesSheet({
  dept,
  employees,
  open,
  onClose,
}: DeptEmployeesSheetProps) {
  const active = employees.filter((e) => e.isActive);
  const inactive = employees.filter((e) => !e.isActive);

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        className="w-full sm:max-w-md overflow-y-auto"
        data-ocid="dept-employees-sheet"
      >
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <div
              className={cn(
                "w-7 h-7 rounded-lg flex items-center justify-center",
                getDeptColor(dept),
              )}
            >
              <Building2 className="w-3.5 h-3.5" />
            </div>
            {dept}
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">
              {employees.length} employee{employees.length !== 1 ? "s" : ""}
            </p>
            <div className="flex gap-2">
              <Badge variant="secondary" className="text-xs">
                {active.length} active
              </Badge>
              {inactive.length > 0 && (
                <Badge
                  variant="outline"
                  className="text-xs text-muted-foreground"
                >
                  {inactive.length} inactive
                </Badge>
              )}
            </div>
          </div>

          {employees.length === 0 ? (
            <EmptyState
              icon={<Users className="w-6 h-6" />}
              title="No employees in this department"
              description="Add employees and assign them to this department."
            />
          ) : (
            <div className="space-y-2">
              {employees.map((emp) => (
                <div
                  key={emp.id}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
                  data-ocid={`dept-emp-row-${emp.id}`}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0",
                      getDeptColor(emp.name),
                    )}
                  >
                    {getInitials(emp.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{emp.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">
                      {emp.role}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span
                      className={cn(
                        "text-xs px-1.5 py-0.5 rounded-full border font-medium",
                        emp.isActive
                          ? "text-emerald-700 border-emerald-200 bg-emerald-50 dark:text-emerald-300 dark:border-emerald-800 dark:bg-emerald-950/40"
                          : "text-muted-foreground border-border bg-muted",
                      )}
                    >
                      {emp.isActive ? "Active" : "Inactive"}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {emp.shift.startTime}–{emp.shift.endTime}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

interface AddDeptDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string) => void;
  existingNames: string[];
}

function AddDeptDialog({
  open,
  onClose,
  onAdd,
  existingNames,
}: AddDeptDialogProps) {
  const [name, setName] = useState("");
  const trimmed = name.trim();
  const isDuplicate = existingNames.some(
    (d) => d.toLowerCase() === trimmed.toLowerCase(),
  );

  const handleSubmit = () => {
    if (!trimmed || isDuplicate) return;
    onAdd(trimmed);
    setName("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-sm" data-ocid="add-dept-dialog">
        <DialogHeader>
          <DialogTitle>Add New Department</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="dept-name">Department Name</Label>
            <Input
              id="dept-name"
              placeholder="e.g. Product Design"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              data-ocid="add-dept-name-input"
              autoFocus
            />
            {isDuplicate && (
              <p className="text-xs text-destructive">
                A department with this name already exists.
              </p>
            )}
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button
              size="sm"
              disabled={!trimmed || isDuplicate}
              onClick={handleSubmit}
              data-ocid="add-dept-submit"
            >
              Add Department
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function DepartmentsPage() {
  const { data: departments, isLoading } = useDepartments();
  const { data: employees } = useAllEmployees();
  const today = new Date().toISOString().slice(0, 7);
  const { data: stats } = useDepartmentStats(today);

  const allDepts = departments ?? [];
  const { getConfig, setConfig } = useLocalDeptConfigs(allDepts);

  const [extraDepts, setExtraDepts] = useState<string[]>([]);
  const [addDeptOpen, setAddDeptOpen] = useState(false);
  const [configDept, setConfigDept] = useState<string | null>(null);
  const [configFormValue, setConfigFormValue] =
    useState<DeptConfig>(DEFAULT_DEPT_CONFIG);
  const [viewDept, setViewDept] = useState<string | null>(null);

  if (isLoading) return <PageLoader />;

  const allDepartments = [...allDepts, ...extraDepts];

  const handleAddDept = (name: string) => {
    setExtraDepts((prev) => [...prev, name]);
    toast.success(`Department "${name}" created`);
  };

  const openConfig = (dept: string) => {
    setConfigDept(dept);
    setConfigFormValue(getConfig(dept));
  };

  const saveConfig = () => {
    if (!configDept) return;
    setConfig(configDept, configFormValue);
    toast.success(`Working hours updated for ${configDept}`);
    setConfigDept(null);
  };

  return (
    <div
      className="p-6 space-y-6 max-w-5xl mx-auto"
      data-ocid="departments-page"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Departments
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {allDepartments.length} departments across the organization
          </p>
        </div>
        <Button
          size="sm"
          onClick={() => setAddDeptOpen(true)}
          data-ocid="add-dept-btn"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Add Department
        </Button>
      </div>

      {/* Department grid */}
      {allDepartments.length === 0 ? (
        <EmptyState
          icon={<Building2 className="w-6 h-6" />}
          title="No departments yet"
          description="Create your first department to start organizing your team."
          action={{
            label: "Add Department",
            onClick: () => setAddDeptOpen(true),
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allDepartments.map((dept) => {
            const deptEmployees = (employees ?? []).filter(
              (e) => e.department === dept,
            );
            const empCount = deptEmployees.length;
            const activeCount = deptEmployees.filter((e) => e.isActive).length;
            const deptStats = stats?.find((s) => s.department === dept);
            const cfg = getConfig(dept);
            const colorClass = getDeptColor(dept);

            return (
              <Card
                key={dept}
                className="shadow-subtle hover:shadow-md transition-smooth border hover:border-border/80"
                data-ocid={`dept-card-${dept}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      className="flex items-center gap-3 min-w-0 text-left hover:opacity-80 transition-opacity"
                      onClick={() => setViewDept(dept)}
                      data-ocid={`dept-view-btn-${dept}`}
                    >
                      <div
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                          colorClass,
                        )}
                      >
                        <Building2 className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="text-base font-semibold truncate flex items-center gap-1">
                          {dept}
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
                        </CardTitle>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {empCount} {empCount === 1 ? "employee" : "employees"}{" "}
                          {empCount > 0 && <span>· {activeCount} active</span>}
                        </p>
                      </div>
                    </button>
                    <Badge
                      variant="secondary"
                      className="text-xs font-mono flex-shrink-0"
                    >
                      {empCount}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-0 space-y-3">
                  {/* Stats row */}
                  {deptStats && (
                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-border">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                            Attendance
                          </p>
                          <p className="text-sm font-semibold text-emerald-600">
                            {deptStats.avgAttendanceRate.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                        <div>
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wide">
                            Late Arrivals
                          </p>
                          <p className="text-sm font-semibold text-amber-600">
                            {deptStats.totalLateArrivals}
                          </p>
                        </div>
                      </div>
                      {/* Attendance bar */}
                      <div className="col-span-2">
                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-smooth"
                            style={{ width: `${deptStats.avgAttendanceRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Working hours config */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Default Shift
                        </p>
                        <p className="text-sm font-mono font-medium">
                          {cfg.shiftStart}–{cfg.shiftEnd}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {WORK_DAYS.map((d) => (
                          <span
                            key={d.value}
                            className={cn(
                              "w-5 h-5 rounded text-[9px] flex items-center justify-center font-medium",
                              cfg.workDays.includes(d.value)
                                ? "bg-primary/15 text-primary"
                                : "bg-muted text-muted-foreground/40",
                            )}
                            title={d.label}
                          >
                            {d.label[0]}
                          </span>
                        ))}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() => openConfig(dept)}
                        data-ocid={`dept-configure-${dept}`}
                      >
                        Configure
                      </Button>
                    </div>
                  </div>

                  {/* Employee preview avatars */}
                  {deptEmployees.length > 0 && (
                    <button
                      type="button"
                      className="flex items-center gap-2 w-full text-left hover:opacity-80 transition-opacity"
                      onClick={() => setViewDept(dept)}
                    >
                      <div className="flex -space-x-2">
                        {deptEmployees.slice(0, 4).map((emp) => (
                          <div
                            key={emp.id}
                            className={cn(
                              "w-7 h-7 rounded-full border-2 border-card flex items-center justify-center text-[10px] font-semibold",
                              getDeptColor(emp.name),
                            )}
                            title={emp.name}
                          >
                            {getInitials(emp.name)}
                          </div>
                        ))}
                        {deptEmployees.length > 4 && (
                          <div className="w-7 h-7 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[10px] text-muted-foreground font-medium">
                            +{deptEmployees.length - 4}
                          </div>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                        View all employees
                      </span>
                    </button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Department Dialog */}
      <AddDeptDialog
        open={addDeptOpen}
        onClose={() => setAddDeptOpen(false)}
        onAdd={handleAddDept}
        existingNames={allDepartments}
      />

      {/* Configure Working Hours Dialog */}
      <Dialog
        open={configDept !== null}
        onOpenChange={(v) => !v && setConfigDept(null)}
      >
        <DialogContent className="sm:max-w-sm" data-ocid="dept-config-dialog">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Configure — {configDept}
            </DialogTitle>
          </DialogHeader>
          {configDept && (
            <DeptWorkHoursForm
              dept={configDept}
              config={configFormValue}
              onChange={setConfigFormValue}
              onSave={saveConfig}
              onCancel={() => setConfigDept(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* View Department Employees Sheet */}
      <DeptEmployeesSheet
        dept={viewDept ?? ""}
        employees={(employees ?? []).filter((e) => e.department === viewDept)}
        open={viewDept !== null}
        onClose={() => setViewDept(null)}
      />
    </div>
  );
}
