import { r as reactExports, j as jsxRuntimeExports, U as Users, A as Avatar, p as AvatarFallback } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-38uB0b3L.js";
import { I as Input } from "./input-BExaHavC.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CjI64jd9.js";
import { S as Skeleton } from "./skeleton-3KWMCs3c.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { S as StatusBadge } from "./StatusBadge-CcQq__bZ.js";
import { a as useAllEmployees, u as useDepartments } from "./useEmployee-5dPzJ73W.js";
import { m as motion } from "./proxy-C7QH4017.js";
import { S as Search } from "./search-BD0vzw9H.js";
const MOCK_STATUS_MAP = {
  "emp-001": {
    id: "emp-001",
    status: "present",
    checkInTime: "09:02",
    hoursWorked: 4.5
  },
  "emp-002": {
    id: "emp-002",
    status: "on-leave",
    checkInTime: null,
    hoursWorked: null
  },
  "emp-003": {
    id: "emp-003",
    status: "late",
    checkInTime: "09:48",
    hoursWorked: 3.2
  },
  "emp-004": {
    id: "emp-004",
    status: "present",
    checkInTime: "08:58",
    hoursWorked: 4.7
  },
  "emp-005": {
    id: "emp-005",
    status: "absent",
    checkInTime: null,
    hoursWorked: null
  },
  "emp-006": {
    id: "emp-006",
    status: "absent",
    checkInTime: null,
    hoursWorked: null
  }
};
const ROW_BG = {
  present: "hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20",
  late: "hover:bg-amber-50/50 dark:hover:bg-amber-950/20 bg-amber-50/30 dark:bg-amber-950/10",
  absent: "hover:bg-red-50/50 dark:hover:bg-red-950/20 bg-red-50/20 dark:bg-red-950/10",
  "on-leave": "hover:bg-blue-50/50 dark:hover:bg-blue-950/20 bg-blue-50/20 dark:bg-blue-950/10",
  "half-day": "hover:bg-orange-50/50 dark:hover:bg-orange-950/20",
  pending: "hover:bg-muted/40"
};
function getInitials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
function formatHours(h) {
  if (h === null) return "—";
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}h ${mins}m`;
}
function TeamOverviewPage() {
  const [search, setSearch] = reactExports.useState("");
  const [selectedDept, setSelectedDept] = reactExports.useState("all");
  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();
  const active = (employees == null ? void 0 : employees.filter((e) => e.isActive)) ?? [];
  const filtered = active.filter((e) => {
    const matchesDept = selectedDept === "all" || e.department === selectedDept;
    const matchesSearch = search === "" || e.name.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });
  const statusCounts = {
    total: filtered.length,
    present: filtered.filter((e) => {
      var _a;
      return ((_a = MOCK_STATUS_MAP[e.id]) == null ? void 0 : _a.status) === "present";
    }).length,
    late: filtered.filter((e) => {
      var _a;
      return ((_a = MOCK_STATUS_MAP[e.id]) == null ? void 0 : _a.status) === "late";
    }).length,
    absent: filtered.filter((e) => {
      var _a;
      return ((_a = MOCK_STATUS_MAP[e.id]) == null ? void 0 : _a.status) === "absent";
    }).length,
    onLeave: filtered.filter(
      (e) => {
        var _a;
        return ((_a = MOCK_STATUS_MAP[e.id]) == null ? void 0 : _a.status) === "on-leave";
      }
    ).length
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-6xl mx-auto",
      "data-ocid": "team-overview-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Team Overview" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Today's attendance status for all team members" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.05 },
            className: "grid grid-cols-2 sm:grid-cols-4 gap-3",
            children: [
              {
                label: "Total",
                value: statusCounts.total,
                color: "text-primary",
                bg: "bg-primary/10"
              },
              {
                label: "Present",
                value: statusCounts.present,
                color: "text-emerald-700 dark:text-emerald-400",
                bg: "bg-emerald-50 dark:bg-emerald-950/30"
              },
              {
                label: "Late",
                value: statusCounts.late,
                color: "text-amber-700 dark:text-amber-400",
                bg: "bg-amber-50 dark:bg-amber-950/30"
              },
              {
                label: "Absent",
                value: statusCounts.absent,
                color: "text-red-700 dark:text-red-400",
                bg: "bg-red-50 dark:bg-red-950/30"
              }
            ].map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.95 },
                animate: { opacity: 1, scale: 1 },
                transition: { delay: 0.07 + idx * 0.05 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center mb-2`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: `w-4 h-4 ${s.color}` })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-display font-bold ${s.color}`, children: isLoading ? "—" : s.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: s.label })
                ] }) })
              },
              s.label
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 8 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "flex flex-col sm:flex-row gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by name…",
                    value: search,
                    onChange: (e) => setSearch(e.target.value),
                    className: "pl-9 h-9",
                    "data-ocid": "team-search"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedDept, onValueChange: setSelectedDept, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    className: "w-48 h-9 text-sm",
                    "data-ocid": "team-dept-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Departments" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Departments" }),
                  departments == null ? void 0 : departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d))
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold", children: [
                "Team Members",
                selectedDept !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-2 text-xs font-normal", children: selectedDept })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                EmptyState,
                {
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-6 h-6" }),
                  title: "No team members found",
                  description: "Try adjusting your search or department filter."
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Employee" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden md:table-cell", children: "Department" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell", children: "Role" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell", children: "Check-In" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden lg:table-cell", children: "Hours Today" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((emp) => {
                  const info = MOCK_STATUS_MAP[emp.id];
                  const status = (info == null ? void 0 : info.status) ?? "pending";
                  const rowBg = ROW_BG[status] ?? "hover:bg-muted/30";
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: `border-b border-border last:border-0 transition-colors ${rowBg}`,
                      "data-ocid": `team-row-${emp.id}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-8 h-8 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs bg-primary/10 text-primary font-semibold", children: getInitials(emp.name) }) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate max-w-[120px]", children: emp.name })
                        ] }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: emp.department }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "secondary",
                            className: "text-xs capitalize",
                            children: emp.role
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status, size: "sm" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden sm:table-cell", children: (info == null ? void 0 : info.checkInTime) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-semibold text-foreground", children: info.checkInTime }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden lg:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs text-muted-foreground", children: formatHours((info == null ? void 0 : info.hoursWorked) ?? null) }) })
                      ]
                    },
                    emp.id
                  );
                }) })
              ] }) }) })
            ] })
          }
        )
      ]
    }
  );
}
export {
  TeamOverviewPage as default
};
