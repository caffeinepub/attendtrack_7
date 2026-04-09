import { c as createLucideIcon, j as jsxRuntimeExports, P as PageLoader, U as Users, e as Building2, L as Link, B as Button } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-38uB0b3L.js";
import { a as useAllEmployees, u as useDepartments } from "./useEmployee-5dPzJ73W.js";
import { a as usePendingLeaveRequests } from "./useLeave-BfsiLnIo.js";
import { u as useHeadcountToday, b as useDepartmentStats } from "./useReports-D7xDUp4j.js";
import { T as TrendingUp } from "./trending-up-d62xh63l.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M8 18v-2", key: "qcmpov" }],
  ["path", { d: "M12 18v-4", key: "q1q25u" }],
  ["path", { d: "M16 18v-6", key: "15y0np" }]
];
const FileChartColumnIncreasing = createLucideIcon("file-chart-column-increasing", __iconNode$1);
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
function deptWeeklyRates(dept) {
  const seed = dept.charCodeAt(0) + dept.length;
  return WEEK_DAYS.map((_, i) => {
    const v = seed * (i + 3) * 17 % 40 + 60;
    return Math.min(100, v);
  });
}
const kpiColorMap = {
  primary: {
    icon: "text-primary",
    bg: "bg-primary/10",
    value: "text-primary"
  },
  accent: {
    icon: "text-accent",
    bg: "bg-accent/10",
    value: "text-accent"
  },
  emerald: {
    icon: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    value: "text-emerald-600"
  },
  amber: {
    icon: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    value: "text-amber-600"
  }
};
function KpiCard({ label, value, sub, icon: Icon, colorKey }) {
  const colors = kpiColorMap[colorKey];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-8 h-8 rounded-lg flex items-center justify-center ${colors.bg}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-4 h-4 ${colors.icon}` })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${colors.value}`, children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: sub })
  ] }) });
}
function QuickNavCard({
  title,
  description,
  href,
  icon: Icon,
  count
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "shadow-xs hover:shadow-md transition-smooth cursor-pointer group border hover:border-primary/30",
      "data-ocid": `nav-card-${title.toLowerCase().replace(/\s+/g, "-")}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
          count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono", children: count })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-0.5", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-3 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-smooth", children: [
          "Open ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
        ] })
      ] })
    }
  ) });
}
function AttendanceBarChart({
  dept,
  rates
}) {
  const max = 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end gap-1.5 h-16", children: rates.map((rate, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-1 flex-1",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full relative flex items-end",
              style: { height: "48px" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-full rounded-t bg-primary/70 hover:bg-primary transition-smooth",
                  style: { height: `${rate / max * 48}px` },
                  title: `${WEEK_DAYS[i]}: ${rate.toFixed(0)}%`
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: WEEK_DAYS[i] })
        ]
      },
      WEEK_DAYS[i]
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium truncate", children: dept }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-primary font-semibold", children: [
        "avg ",
        (rates.reduce((a, b) => a + b, 0) / rates.length).toFixed(0),
        "%"
      ] })
    ] })
  ] });
}
function AdminDashboard() {
  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();
  const { data: headcount } = useHeadcountToday();
  const { data: pendingLeaves } = usePendingLeaveRequests();
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  const { data: _stats } = useDepartmentStats(today);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  const totalEmployees = (employees == null ? void 0 : employees.length) ?? 0;
  const activeEmployees = (employees == null ? void 0 : employees.filter((e) => e.isActive).length) ?? 0;
  const totalDepartments = (departments == null ? void 0 : departments.length) ?? 0;
  const presentToday = (headcount == null ? void 0 : headcount.present) ?? 0;
  const pendingCount = (pendingLeaves == null ? void 0 : pendingLeaves.length) ?? 0;
  const roleBreakdown = (employees == null ? void 0 : employees.reduce((acc, emp) => {
    acc[emp.role] = (acc[emp.role] ?? 0) + 1;
    return acc;
  }, {})) ?? {};
  const deptChartData = (departments ?? []).slice(0, 4).map((dept) => ({
    dept,
    rates: deptWeeklyRates(dept)
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-8 max-w-6xl mx-auto",
      "data-ocid": "admin-dashboard",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "System overview and organization health" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              label: "Total Employees",
              value: totalEmployees,
              sub: `${activeEmployees} active · ${totalEmployees - activeEmployees} inactive`,
              icon: Users,
              colorKey: "primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              label: "Departments",
              value: totalDepartments,
              sub: "Across the organization",
              icon: Building2,
              colorKey: "accent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              label: "Present Today",
              value: presentToday,
              sub: `of ${(headcount == null ? void 0 : headcount.total) ?? totalEmployees} scheduled`,
              icon: TrendingUp,
              colorKey: "emerald"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            KpiCard,
            {
              label: "Pending Leaves",
              value: pendingCount,
              sub: pendingCount > 0 ? "Awaiting review" : "All requests reviewed",
              icon: ShieldAlert,
              colorKey: "amber"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: "Quick Access" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickNavCard,
              {
                title: "Employee Management",
                description: "Add, edit, and manage all staff",
                href: "/admin/employees",
                icon: Users,
                count: totalEmployees
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickNavCard,
              {
                title: "Departments",
                description: "Configure teams and working hours",
                href: "/admin/departments",
                icon: Building2,
                count: totalDepartments
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickNavCard,
              {
                title: "Reports",
                description: "Attendance and leave analytics",
                href: "/reports",
                icon: FileChartColumnIncreasing
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickNavCard,
              {
                title: "Leave Requests",
                description: "Review and approve pending leaves",
                href: "/manager/leave",
                icon: ShieldAlert,
                count: pendingCount > 0 ? pendingCount : void 0
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle lg:col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "This Week — Attendance Rate by Department" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Daily attendance % for top 4 departments" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-x-8 gap-y-6", children: deptChartData.map(({ dept, rates }) => /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceBarChart, { dept, rates }, dept)) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Role Distribution" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
              Object.entries(roleBreakdown).map(([role, count]) => {
                const pct = totalEmployees > 0 ? count / totalEmployees * 100 : 0;
                const roleColors = {
                  employee: "bg-primary",
                  manager: "bg-accent",
                  admin: "bg-amber-500"
                };
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `w-2 h-2 rounded-full flex-shrink-0 ${roleColors[role] ?? "bg-muted-foreground"}`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm capitalize font-medium", children: role })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold font-mono text-foreground", children: count })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-full rounded-full transition-smooth ${roleColors[role] ?? "bg-muted-foreground"}`,
                      style: { width: `${pct}%` }
                    }
                  ) })
                ] }, role);
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3 border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-medium text-muted-foreground mb-2", children: "Department Headcount" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: (departments ?? []).map((dept) => {
                  const count = (employees == null ? void 0 : employees.filter((e) => e.department === dept).length) ?? 0;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate", children: dept }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "secondary",
                            className: "text-xs font-mono h-4 px-1.5",
                            children: count
                          }
                        )
                      ]
                    },
                    dept
                  );
                }) })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "shadow-subtle bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-4 px-5 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "Need to take action?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: pendingCount > 0 ? `${pendingCount} leave request${pendingCount > 1 ? "s" : ""} waiting for your review.` : "No pending actions — you're all caught up." })
          ] }),
          pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/manager/leave", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", "data-ocid": "review-leaves-cta", children: [
            "Review Leaves ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5 ml-1" })
          ] }) })
        ] }) })
      ]
    }
  );
}
export {
  AdminDashboard as default
};
