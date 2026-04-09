import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, X, U as Users, A as Avatar, p as AvatarFallback, a as cn, S as Sheet, q as SheetContent, s as SheetHeader, t as SheetTitle, d as ue } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, a as CardContent } from "./card-38uB0b3L.js";
import { D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-CG8MKmD6.js";
import { I as Input } from "./input-BExaHavC.js";
import { P as Plus, L as Label } from "./label-yYLAa_MX.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CjI64jd9.js";
import { S as Skeleton } from "./skeleton-3KWMCs3c.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { a as useAllEmployees, u as useDepartments, b as useCreateEmployee, c as useUpdateEmployee } from "./useEmployee-5dPzJ73W.js";
import { S as Search } from "./search-BD0vzw9H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
const ROLES = ["employee", "manager", "admin"];
const WORK_DAYS = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 0 }
];
function getInitials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
function getAvatarColor(name) {
  const colors = [
    "bg-primary/15 text-primary",
    "bg-accent/15 text-accent",
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
    "bg-violet-100 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300",
    "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
  ];
  return colors[name.charCodeAt(0) % colors.length];
}
const DEFAULT_FORM = {
  name: "",
  department: "",
  role: "employee",
  shiftStart: "09:00",
  shiftEnd: "18:00",
  workDays: [1, 2, 3, 4, 5],
  isActive: true
};
function formToEmployee(form) {
  return {
    name: form.name,
    department: form.department,
    role: form.role,
    shift: {
      startTime: form.shiftStart,
      endTime: form.shiftEnd,
      workDays: form.workDays
    },
    isActive: form.isActive
  };
}
function employeeToForm(emp) {
  return {
    name: emp.name,
    department: emp.department,
    role: emp.role,
    shiftStart: emp.shift.startTime,
    shiftEnd: emp.shift.endTime,
    workDays: emp.shift.workDays,
    isActive: emp.isActive
  };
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
  onToggleActive
}) {
  const toggleWorkDay = (day) => {
    const next = form.workDays.includes(day) ? form.workDays.filter((d) => d !== day) : [...form.workDays, day];
    onChange({ ...form, workDays: next });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 mt-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "emp-name", children: "Full Name" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "emp-name",
          placeholder: "e.g. Alex Chen",
          value: form.name,
          onChange: (e) => onChange({ ...form, name: e.target.value }),
          "data-ocid": "emp-form-name"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "emp-dept", children: "Department" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: form.department,
          onValueChange: (v) => onChange({ ...form, department: v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "emp-dept", "data-ocid": "emp-form-department", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select department" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d)) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "emp-role", children: "Role" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: form.role,
          onValueChange: (v) => onChange({ ...form, role: v }),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "emp-role", "data-ocid": "emp-form-role", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select role" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ROLES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r, className: "capitalize", children: r }, r)) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Shift Hours" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "time",
            value: form.shiftStart,
            onChange: (e) => onChange({ ...form, shiftStart: e.target.value }),
            className: "font-mono text-sm",
            "data-ocid": "emp-form-shift-start"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "to" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "time",
            value: form.shiftEnd,
            onChange: (e) => onChange({ ...form, shiftEnd: e.target.value }),
            className: "font-mono text-sm",
            "data-ocid": "emp-form-shift-end"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Work Days" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: WORK_DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => toggleWorkDay(d.value),
          className: cn(
            "w-10 h-8 rounded text-xs font-medium border transition-smooth",
            form.workDays.includes(d.value) ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50"
          ),
          children: d.label
        },
        d.value
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-2 border-t border-border", children: [
      showDeactivate && onToggleActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: onToggleActive,
          className: form.isActive ? "text-destructive border-destructive/30 hover:bg-destructive/5" : "text-emerald-600 border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/20",
          "data-ocid": "emp-toggle-active-btn",
          children: form.isActive ? "Deactivate" : "Reactivate"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", onClick: onCancel, size: "sm", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: onSubmit,
          size: "sm",
          disabled: !form.name || !form.department || isLoading,
          "data-ocid": "emp-form-submit",
          children: submitLabel
        }
      )
    ] })
  ] });
}
function EmployeeDetailDialog({
  employee,
  departments,
  open,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    employee ? employeeToForm(employee) : DEFAULT_FORM
  );
  const updateMutation = useUpdateEmployee();
  if (!employee) return null;
  const handleSave = () => {
    updateMutation.mutate(
      { id: employee.id, updates: formToEmployee(form) },
      {
        onSuccess: () => {
          ue.success(`${form.name} updated successfully`);
          onClose();
        }
      }
    );
  };
  const handleToggleActive = () => {
    setForm((f) => ({ ...f, isActive: !f.isActive }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "employee-detail-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-8 h-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        AvatarFallback,
        {
          className: `text-xs ${getAvatarColor(employee.name)}`,
          children: getInitials(employee.name)
        }
      ) }),
      "Edit Employee"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeForm,
      {
        form,
        departments,
        onChange: setForm,
        onSubmit: handleSave,
        onCancel: onClose,
        submitLabel: "Save Changes",
        isLoading: updateMutation.isPending,
        showDeactivate: true,
        onToggleActive: handleToggleActive
      }
    )
  ] }) });
}
function EmployeesPage() {
  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();
  const createMutation = useCreateEmployee();
  const [search, setSearch] = reactExports.useState("");
  const [filterDept, setFilterDept] = reactExports.useState("all");
  const [filterRole, setFilterRole] = reactExports.useState("all");
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const [addForm, setAddForm] = reactExports.useState({ ...DEFAULT_FORM });
  const [editEmployee, setEditEmployee] = reactExports.useState(null);
  const allDepts = departments ?? [];
  const filtered = (employees ?? []).filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.department.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === "all" || e.department === filterDept;
    const matchRole = filterRole === "all" || e.role === filterRole;
    return matchSearch && matchDept && matchRole;
  });
  const hasFilters = filterDept !== "all" || filterRole !== "all" || search !== "";
  const handleAddSubmit = () => {
    createMutation.mutate(formToEmployee(addForm), {
      onSuccess: (emp) => {
        ue.success(`${emp.name} added to ${emp.department}`);
        setAddOpen(false);
        setAddForm({ ...DEFAULT_FORM });
      }
    });
  };
  const clearFilters = () => {
    setSearch("");
    setFilterDept("all");
    setFilterRole("all");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-6xl mx-auto", "data-ocid": "employees-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Employee Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
          (employees == null ? void 0 : employees.length) ?? 0,
          " total ·",
          " ",
          (employees == null ? void 0 : employees.filter((e) => e.isActive).length) ?? 0,
          " active"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: () => setAddOpen(true),
          "data-ocid": "add-employee-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
            "Add Employee"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px] max-w-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search by name or department…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9",
            "data-ocid": "employee-search"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterDept, onValueChange: setFilterDept, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "w-36 h-9 text-sm",
              "data-ocid": "filter-department",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Department" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Departments" }),
            allDepts.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterRole, onValueChange: setFilterRole, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-28 h-9 text-sm", "data-ocid": "filter-role", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Role" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Roles" }),
            ROLES.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: r, className: "capitalize", children: r }, r))
          ] })
        ] }),
        hasFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: clearFilters,
            className: "gap-1 text-muted-foreground",
            "data-ocid": "clear-filters-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
              "Clear"
            ]
          }
        )
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: Array.from({ length: 5 }, (_, i) => i + 1).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 px-4 py-3 border-b border-border last:border-0",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16" })
        ]
      },
      i
    )) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-6 h-6" }),
        title: hasFilters ? "No matches found" : "No employees yet",
        description: hasFilters ? "Try adjusting your search or filters." : "Add your first employee to get started.",
        action: !hasFilters ? { label: "Add Employee", onClick: () => setAddOpen(true) } : { label: "Clear Filters", onClick: clearFilters }
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Employee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell", children: "Department" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden md:table-cell", children: "Shift" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((emp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors cursor-pointer",
          onClick: () => setEditEmployee(emp),
          onKeyDown: (e) => e.key === "Enter" && setEditEmployee(emp),
          tabIndex: 0,
          "data-ocid": `employee-row-${emp.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-8 h-8 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                AvatarFallback,
                {
                  className: `text-xs font-semibold ${getAvatarColor(emp.name)}`,
                  children: getInitials(emp.name)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium truncate leading-tight", children: emp.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono truncate hidden sm:block", children: emp.id })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell", children: emp.department }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: cn(
                  "text-xs capitalize",
                  emp.role === "admin" && "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
                  emp.role === "manager" && "bg-violet-100 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300"
                ),
                children: emp.role
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono hidden md:table-cell", children: [
              emp.shift.startTime,
              "–",
              emp.shift.endTime
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
                  emp.isActive ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800" : "bg-muted text-muted-foreground border-border"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "w-1.5 h-1.5 rounded-full",
                        emp.isActive ? "bg-emerald-500" : "bg-muted-foreground"
                      )
                    }
                  ),
                  emp.isActive ? "Active" : "Inactive"
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "w-7 h-7",
                "aria-label": `Edit ${emp.name}`,
                onClick: (e) => {
                  e.stopPropagation();
                  setEditEmployee(emp);
                },
                onKeyDown: (e) => {
                  if (e.key === "Enter") {
                    e.stopPropagation();
                    setEditEmployee(emp);
                  }
                },
                "data-ocid": `edit-emp-${emp.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
              }
            ) })
          ]
        },
        emp.id
      )) })
    ] }) }) }) }),
    hasFilters && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
      "Showing ",
      filtered.length,
      " of ",
      (employees == null ? void 0 : employees.length) ?? 0,
      " employees"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open: addOpen, onOpenChange: setAddOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      SheetContent,
      {
        className: "w-full sm:max-w-md overflow-y-auto",
        "data-ocid": "add-employee-sheet",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetTitle, { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 text-primary" }) }),
            "Add New Employee"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmployeeForm,
            {
              form: addForm,
              departments: allDepts,
              onChange: setAddForm,
              onSubmit: handleAddSubmit,
              onCancel: () => setAddOpen(false),
              submitLabel: "Add Employee",
              isLoading: createMutation.isPending
            }
          )
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmployeeDetailDialog,
      {
        employee: editEmployee,
        departments: allDepts,
        open: editEmployee !== null,
        onClose: () => setEditEmployee(null)
      }
    )
  ] });
}
export {
  EmployeesPage as default
};
