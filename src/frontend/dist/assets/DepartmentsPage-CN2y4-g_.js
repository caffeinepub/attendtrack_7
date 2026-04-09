import { r as reactExports, j as jsxRuntimeExports, P as PageLoader, B as Button, e as Building2, a as cn, C as Clock, d as ue, S as Sheet, q as SheetContent, s as SheetHeader, t as SheetTitle, U as Users } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-38uB0b3L.js";
import { D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-CG8MKmD6.js";
import { I as Input } from "./input-BExaHavC.js";
import { P as Plus, L as Label } from "./label-yYLAa_MX.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { u as useDepartments, a as useAllEmployees } from "./useEmployee-5dPzJ73W.js";
import { b as useDepartmentStats } from "./useReports-D7xDUp4j.js";
import { C as ChevronRight } from "./chevron-right-CdY0kIQA.js";
import { T as TrendingUp } from "./trending-up-d62xh63l.js";
const WORK_DAYS = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 0 }
];
const DEPT_COLORS = [
  "bg-primary/10 text-primary",
  "bg-accent/10 text-accent",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
  "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
  "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
  "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400"
];
function getDeptColor(dept) {
  return DEPT_COLORS[dept.charCodeAt(0) % DEPT_COLORS.length];
}
function getInitials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
const DEFAULT_DEPT_CONFIG = {
  shiftStart: "09:00",
  shiftEnd: "18:00",
  workDays: [1, 2, 3, 4, 5]
};
function useLocalDeptConfigs(departments) {
  const [configs, setConfigs] = reactExports.useState(() => {
    const initial = {};
    for (const dept of departments) {
      initial[dept] = { ...DEFAULT_DEPT_CONFIG };
    }
    return initial;
  });
  const setConfig = (dept, config) => {
    setConfigs((prev) => ({ ...prev, [dept]: config }));
  };
  const getConfig = (dept) => configs[dept] ?? { ...DEFAULT_DEPT_CONFIG };
  return { getConfig, setConfig };
}
function DeptWorkHoursForm({
  dept,
  config,
  onChange,
  onSave,
  onCancel
}) {
  const toggleDay = (day) => {
    const next = config.workDays.includes(day) ? config.workDays.filter((d) => d !== day) : [...config.workDays, day];
    onChange({ ...config, workDays: next });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 mt-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
      "Configure default working hours for ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: dept }),
      ". These hours apply to new employees added to this department."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Working Hours" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "time",
            value: config.shiftStart,
            onChange: (e) => onChange({ ...config, shiftStart: e.target.value }),
            className: "font-mono text-sm",
            "data-ocid": "dept-shift-start"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm flex-shrink-0", children: "to" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "time",
            value: config.shiftEnd,
            onChange: (e) => onChange({ ...config, shiftEnd: e.target.value }),
            className: "font-mono text-sm",
            "data-ocid": "dept-shift-end"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Working Days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => toggleDay(d.value),
          className: cn(
            "w-10 h-8 rounded text-xs font-medium border transition-smooth",
            config.workDays.includes(d.value) ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50"
          ),
          children: d.label
        },
        d.value
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        config.workDays.length,
        " day",
        config.workDays.length !== 1 ? "s" : "",
        " ",
        "per week"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: onCancel, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", onClick: onSave, "data-ocid": "dept-config-save", children: "Save Hours" })
    ] })
  ] });
}
function DeptEmployeesSheet({
  dept,
  employees,
  open,
  onClose
}) {
  const active = employees.filter((e) => e.isActive);
  const inactive = employees.filter((e) => !e.isActive);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SheetContent,
    {
      className: "w-full sm:max-w-md overflow-y-auto",
      "data-ocid": "dept-employees-sheet",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetTitle, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "w-7 h-7 rounded-lg flex items-center justify-center",
                getDeptColor(dept)
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-3.5 h-3.5" })
            }
          ),
          dept
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium", children: [
              employees.length,
              " employee",
              employees.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                active.length,
                " active"
              ] }),
              inactive.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs text-muted-foreground",
                  children: [
                    inactive.length,
                    " inactive"
                  ]
                }
              )
            ] })
          ] }),
          employees.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-6 h-6" }),
              title: "No employees in this department",
              description: "Add employees and assign them to this department."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: employees.map((emp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors",
              "data-ocid": `dept-emp-row-${emp.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0",
                      getDeptColor(emp.name)
                    ),
                    children: getInitials(emp.name)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: emp.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground capitalize", children: emp.role })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "text-xs px-1.5 py-0.5 rounded-full border font-medium",
                        emp.isActive ? "text-emerald-700 border-emerald-200 bg-emerald-50 dark:text-emerald-300 dark:border-emerald-800 dark:bg-emerald-950/40" : "text-muted-foreground border-border bg-muted"
                      ),
                      children: emp.isActive ? "Active" : "Inactive"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
                    emp.shift.startTime,
                    "–",
                    emp.shift.endTime
                  ] })
                ] })
              ]
            },
            emp.id
          )) })
        ] })
      ]
    }
  ) });
}
function AddDeptDialog({
  open,
  onClose,
  onAdd,
  existingNames
}) {
  const [name, setName] = reactExports.useState("");
  const trimmed = name.trim();
  const isDuplicate = existingNames.some(
    (d) => d.toLowerCase() === trimmed.toLowerCase()
  );
  const handleSubmit = () => {
    if (!trimmed || isDuplicate) return;
    onAdd(trimmed);
    setName("");
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", "data-ocid": "add-dept-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add New Department" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dept-name", children: "Department Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "dept-name",
            placeholder: "e.g. Product Design",
            value: name,
            onChange: (e) => setName(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleSubmit(),
            "data-ocid": "add-dept-name-input",
            autoFocus: true
          }
        ),
        isDuplicate && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: "A department with this name already exists." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", size: "sm", onClick: onClose, children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            disabled: !trimmed || isDuplicate,
            onClick: handleSubmit,
            "data-ocid": "add-dept-submit",
            children: "Add Department"
          }
        )
      ] })
    ] })
  ] }) });
}
function DepartmentsPage() {
  const { data: departments, isLoading } = useDepartments();
  const { data: employees } = useAllEmployees();
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  const { data: stats } = useDepartmentStats(today);
  const allDepts = departments ?? [];
  const { getConfig, setConfig } = useLocalDeptConfigs(allDepts);
  const [extraDepts, setExtraDepts] = reactExports.useState([]);
  const [addDeptOpen, setAddDeptOpen] = reactExports.useState(false);
  const [configDept, setConfigDept] = reactExports.useState(null);
  const [configFormValue, setConfigFormValue] = reactExports.useState(DEFAULT_DEPT_CONFIG);
  const [viewDept, setViewDept] = reactExports.useState(null);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  const allDepartments = [...allDepts, ...extraDepts];
  const handleAddDept = (name) => {
    setExtraDepts((prev) => [...prev, name]);
    ue.success(`Department "${name}" created`);
  };
  const openConfig = (dept) => {
    setConfigDept(dept);
    setConfigFormValue(getConfig(dept));
  };
  const saveConfig = () => {
    if (!configDept) return;
    setConfig(configDept, configFormValue);
    ue.success(`Working hours updated for ${configDept}`);
    setConfigDept(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-5xl mx-auto",
      "data-ocid": "departments-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Departments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
              allDepartments.length,
              " departments across the organization"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: () => setAddDeptOpen(true),
              "data-ocid": "add-dept-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
                "Add Department"
              ]
            }
          )
        ] }),
        allDepartments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-6 h-6" }),
            title: "No departments yet",
            description: "Create your first department to start organizing your team.",
            action: {
              label: "Add Department",
              onClick: () => setAddDeptOpen(true)
            }
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: allDepartments.map((dept) => {
          const deptEmployees = (employees ?? []).filter(
            (e) => e.department === dept
          );
          const empCount = deptEmployees.length;
          const activeCount = deptEmployees.filter((e) => e.isActive).length;
          const deptStats = stats == null ? void 0 : stats.find((s) => s.department === dept);
          const cfg = getConfig(dept);
          const colorClass = getDeptColor(dept);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "shadow-subtle hover:shadow-md transition-smooth border hover:border-border/80",
              "data-ocid": `dept-card-${dept}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "flex items-center gap-3 min-w-0 text-left hover:opacity-80 transition-opacity",
                      onClick: () => setViewDept(dept),
                      "data-ocid": `dept-view-btn-${dept}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: cn(
                              "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                              colorClass
                            ),
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-4.5 h-4.5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold truncate flex items-center gap-1", children: [
                            dept,
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-muted-foreground" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                            empCount,
                            " ",
                            empCount === 1 ? "employee" : "employees",
                            " ",
                            empCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                              "· ",
                              activeCount,
                              " active"
                            ] })
                          ] })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "text-xs font-mono flex-shrink-0",
                      children: empCount
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-3", children: [
                  deptStats && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 pb-3 border-b border-border", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 text-emerald-600 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Attendance" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-emerald-600", children: [
                          deptStats.avgAttendanceRate.toFixed(1),
                          "%"
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-amber-600 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground uppercase tracking-wide", children: "Late Arrivals" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-600", children: deptStats.totalLateArrivals })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full bg-primary rounded-full transition-smooth",
                        style: { width: `${deptStats.avgAttendanceRate}%` }
                      }
                    ) }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Default Shift" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-mono font-medium", children: [
                          cfg.shiftStart,
                          "–",
                          cfg.shiftEnd
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5", children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "w-5 h-5 rounded text-[9px] flex items-center justify-center font-medium",
                            cfg.workDays.includes(d.value) ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground/40"
                          ),
                          title: d.label,
                          children: d.label[0]
                        },
                        d.value
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "sm",
                          className: "h-7 px-2 text-xs",
                          onClick: () => openConfig(dept),
                          "data-ocid": `dept-configure-${dept}`,
                          children: "Configure"
                        }
                      )
                    ] })
                  ] }),
                  deptEmployees.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "flex items-center gap-2 w-full text-left hover:opacity-80 transition-opacity",
                      onClick: () => setViewDept(dept),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex -space-x-2", children: [
                          deptEmployees.slice(0, 4).map((emp) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: cn(
                                "w-7 h-7 rounded-full border-2 border-card flex items-center justify-center text-[10px] font-semibold",
                                getDeptColor(emp.name)
                              ),
                              title: emp.name,
                              children: getInitials(emp.name)
                            },
                            emp.id
                          )),
                          deptEmployees.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-7 h-7 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[10px] text-muted-foreground font-medium", children: [
                            "+",
                            deptEmployees.length - 4
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hover:text-foreground transition-colors", children: "View all employees" })
                      ]
                    }
                  )
                ] })
              ]
            },
            dept
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddDeptDialog,
          {
            open: addDeptOpen,
            onClose: () => setAddDeptOpen(false),
            onAdd: handleAddDept,
            existingNames: allDepartments
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: configDept !== null,
            onOpenChange: (v) => !v && setConfigDept(null),
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-sm", "data-ocid": "dept-config-dialog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
                "Configure — ",
                configDept
              ] }) }),
              configDept && /* @__PURE__ */ jsxRuntimeExports.jsx(
                DeptWorkHoursForm,
                {
                  dept: configDept,
                  config: configFormValue,
                  onChange: setConfigFormValue,
                  onSave: saveConfig,
                  onCancel: () => setConfigDept(null)
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DeptEmployeesSheet,
          {
            dept: viewDept ?? "",
            employees: (employees ?? []).filter((e) => e.department === viewDept),
            open: viewDept !== null,
            onClose: () => setViewDept(null)
          }
        )
      ]
    }
  );
}
export {
  DepartmentsPage as default
};
