import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, C as Clock, a as cn, B as Button, b as CalendarDays, d as ue } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-38uB0b3L.js";
import { S as StatusBadge } from "./StatusBadge-CcQq__bZ.js";
import { u as useDailySession, a as useMonthlySummary, b as useCheckIn, c as useCheckOut } from "./useAttendance-D0u8fw_s.js";
import { u as useLeaveBalance } from "./useLeave-BfsiLnIo.js";
import { T as TrendingUp } from "./trending-up-d62xh63l.js";
import { U as Umbrella } from "./umbrella-DL8Kz7_r.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode);
function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor(seconds % 3600 / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function formatMinutes(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}
function formatTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
}
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function StatCard({ icon, label, value, sub, highlighted }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: cn(
        "border transition-smooth hover:shadow-md",
        highlighted && "border-primary/30 bg-primary/5 dark:bg-primary/10"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "text-2xl font-bold font-display truncate tabular-nums",
                highlighted ? "text-primary" : "text-foreground"
              ),
              children: value
            }
          ),
          sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: sub })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "p-2 rounded-lg flex-shrink-0 mt-0.5",
              highlighted ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            ),
            children: icon
          }
        )
      ] }) })
    }
  );
}
function EmployeeDashboard() {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const { user } = useAuth();
  const empId = ((_a = user == null ? void 0 : user.employee) == null ? void 0 : _a.id) ?? "";
  const month = (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
  const { data: session, isLoading: sessionLoading } = useDailySession(empId);
  const { data: summary } = useMonthlySummary(empId, month);
  const { data: balance } = useLeaveBalance(empId);
  const checkInMut = useCheckIn(empId);
  const checkOutMut = useCheckOut(empId);
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  const [checkInMs, setCheckInMs] = reactExports.useState(null);
  const [elapsedSec, setElapsedSec] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(id);
  }, []);
  reactExports.useEffect(() => {
    const isCheckedIn2 = (session == null ? void 0 : session.sessionState) === "checked-in";
    if (!isCheckedIn2) {
      setElapsedSec(((session == null ? void 0 : session.todayMinutes) ?? 0) * 60);
      return;
    }
    const startMs = checkInMs ?? Date.now() - (session.todayMinutes ?? 0) * 6e4;
    if (!checkInMs) setCheckInMs(startMs);
    const id = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startMs) / 1e3));
    }, 1e3);
    return () => clearInterval(id);
  }, [session, checkInMs]);
  const sessionState = (session == null ? void 0 : session.sessionState) ?? "not-started";
  const isCheckedIn = sessionState === "checked-in";
  const isCheckedOut = sessionState === "checked-out";
  const totalLeaveLeft = ((balance == null ? void 0 : balance.annual) ?? 0) + ((balance == null ? void 0 : balance.sick) ?? 0) + ((balance == null ? void 0 : balance.casual) ?? 0);
  const isPending = checkInMut.isPending || checkOutMut.isPending;
  function handleToggle() {
    if (isCheckedIn) {
      checkOutMut.mutate(void 0, {
        onSuccess: () => {
          setCheckInMs(null);
          ue.success("Checked out!", {
            description: `Session: ${formatDuration(elapsedSec)}`
          });
        }
      });
    } else {
      checkInMut.mutate(void 0, {
        onSuccess: () => {
          setCheckInMs(Date.now());
          ue.success("Checked in!", { description: formatDate(/* @__PURE__ */ new Date()) });
        }
      });
    }
  }
  const greeting = now.getHours() < 12 ? "morning" : now.getHours() < 17 ? "afternoon" : "evening";
  const todayStatus = isCheckedIn ? "present" : isCheckedOut ? "present" : "pending";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto space-y-8 px-4 py-6 sm:px-6",
      "data-ocid": "employee-dashboard",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
              "Good ",
              greeting,
              ", ",
              ((_c = (_b = user == null ? void 0 : user.employee) == null ? void 0 : _b.name) == null ? void 0 : _c.split(" ")[0]) ?? "there",
              " 👋"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: formatDate(now) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: todayStatus }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-card border rounded-xl px-4 py-2.5 shadow-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg font-semibold text-foreground tabular-nums", children: formatTime(now) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: cn(
              "overflow-hidden border-2 transition-smooth",
              isCheckedIn ? "border-red-200 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20 dark:border-red-800" : isCheckedOut ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 dark:border-emerald-800" : "border-primary/20 bg-gradient-to-br from-secondary/40 to-background"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-8 sm:gap-12", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    className: cn(
                      "text-xs font-semibold border",
                      isCheckedIn ? "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/40 dark:text-red-200 dark:border-red-700" : isCheckedOut ? "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200 dark:border-emerald-700" : "bg-muted text-muted-foreground border-border"
                    ),
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: cn(
                            "w-1.5 h-1.5 rounded-full mr-1.5 inline-block",
                            isCheckedIn ? "bg-red-500 animate-pulse" : isCheckedOut ? "bg-emerald-500" : "bg-muted-foreground"
                          )
                        }
                      ),
                      isCheckedIn ? "Session Active" : isCheckedOut ? "Checked Out" : "Not Started"
                    ]
                  }
                ),
                isCheckedIn && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Session Duration" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-4xl sm:text-5xl font-bold tabular-nums text-red-700 dark:text-red-400", children: formatDuration(elapsedSec) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-2", children: [
                    (_e = (_d = user == null ? void 0 : user.employee) == null ? void 0 : _d.shift) == null ? void 0 : _e.startTime,
                    " shift ·",
                    " ",
                    (_f = user == null ? void 0 : user.employee) == null ? void 0 : _f.department
                  ] })
                ] }),
                isCheckedOut && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide mb-1", children: "Today's Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-4xl sm:text-5xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400", children: formatMinutes((session == null ? void 0 : session.todayMinutes) ?? 0) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Great work today! See you tomorrow." })
                ] }),
                !isCheckedIn && !isCheckedOut && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground", children: "Ready to start?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
                    "Tap check-in to begin your",
                    " ",
                    (_h = (_g = user == null ? void 0 : user.employee) == null ? void 0 : _g.shift) == null ? void 0 : _h.startTime,
                    "–",
                    (_j = (_i = user == null ? void 0 : user.employee) == null ? void 0 : _i.shift) == null ? void 0 : _j.endTime,
                    " shift."
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  "data-ocid": "check-in-out-btn",
                  onClick: handleToggle,
                  disabled: isPending || sessionLoading || isCheckedOut,
                  className: cn(
                    "w-36 h-36 sm:w-44 sm:h-44 rounded-full flex flex-col items-center justify-center gap-2 font-bold shadow-xl transition-smooth border-4 focus-visible:ring-4",
                    isCheckedIn ? "bg-red-500 hover:bg-red-600 active:bg-red-700 border-red-300 text-white focus-visible:ring-red-200 dark:bg-red-600 dark:hover:bg-red-700 dark:border-red-800" : isCheckedOut ? "bg-muted border-border text-muted-foreground cursor-not-allowed opacity-60" : "bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 border-emerald-300 text-white focus-visible:ring-emerald-200 dark:bg-emerald-600 dark:hover:bg-emerald-700 dark:border-emerald-800"
                  ),
                  "aria-label": isCheckedIn ? "Check out" : "Check in",
                  children: [
                    isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-8 h-8 border-4 border-white/40 border-t-white rounded-full animate-spin" }) : isCheckedIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-9 h-9 sm:w-11 sm:h-11" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "w-9 h-9 sm:w-11 sm:h-11" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm sm:text-base font-semibold leading-none", children: isCheckedIn ? "Check Out" : isCheckedOut ? "Done ✓" : "Check In" })
                  ]
                }
              ) })
            ] }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-5 h-5" }),
              label: "Today's Hours",
              value: isCheckedIn ? formatDuration(elapsedSec) : formatMinutes((session == null ? void 0 : session.todayMinutes) ?? 0),
              sub: isCheckedIn ? "Session active" : isCheckedOut ? "Session complete" : "Not started yet",
              highlighted: isCheckedIn
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5" }),
              label: "Monthly Attendance",
              value: `${(summary == null ? void 0 : summary.attendanceRate) ?? 0}%`,
              sub: `${(summary == null ? void 0 : summary.presentDays) ?? 0} present · ${(summary == null ? void 0 : summary.absentDays) ?? 0} absent · ${(summary == null ? void 0 : summary.lateDays) ?? 0} late`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Umbrella, { className: "w-5 h-5" }),
              label: "Leave Remaining",
              value: `${totalLeaveLeft} days`,
              sub: `Annual ${(balance == null ? void 0 : balance.annual) ?? 0} · Sick ${(balance == null ? void 0 : balance.sick) ?? 0} · Casual ${(balance == null ? void 0 : balance.casual) ?? 0}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4 text-primary" }),
            (/* @__PURE__ */ new Date()).toLocaleString("default", {
              month: "long",
              year: "numeric"
            }),
            " ",
            "Summary"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
              {
                label: "Present",
                value: (summary == null ? void 0 : summary.presentDays) ?? 0,
                color: "text-emerald-700 dark:text-emerald-400",
                bg: "bg-emerald-50 dark:bg-emerald-950/30"
              },
              {
                label: "Late Arrivals",
                value: (summary == null ? void 0 : summary.lateDays) ?? 0,
                color: "text-amber-700 dark:text-amber-400",
                bg: "bg-amber-50 dark:bg-amber-950/30"
              },
              {
                label: "Absent",
                value: (summary == null ? void 0 : summary.absentDays) ?? 0,
                color: "text-red-700 dark:text-red-400",
                bg: "bg-red-50 dark:bg-red-950/30"
              },
              {
                label: "On Leave",
                value: (summary == null ? void 0 : summary.leaveDays) ?? 0,
                color: "text-blue-700 dark:text-blue-400",
                bg: "bg-blue-50 dark:bg-blue-950/30"
              }
            ].map(({ label, value, color, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: cn(
                  "text-center p-4 rounded-xl transition-smooth",
                  bg
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: cn(
                        "text-3xl font-bold font-display tabular-nums",
                        color
                      ),
                      children: value
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 font-medium", children: label })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 pt-5 border-t border-border space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Leave Balance" }),
              [
                {
                  type: "Annual",
                  days: (balance == null ? void 0 : balance.annual) ?? 0,
                  max: 15,
                  color: "bg-primary"
                },
                {
                  type: "Sick",
                  days: (balance == null ? void 0 : balance.sick) ?? 0,
                  max: 12,
                  color: "bg-blue-500"
                },
                {
                  type: "Casual",
                  days: (balance == null ? void 0 : balance.casual) ?? 0,
                  max: 6,
                  color: "bg-amber-500"
                }
              ].map(({ type, days, max, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground w-16 shrink-0", children: type }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: cn(
                      "h-full rounded-full transition-smooth",
                      color
                    ),
                    style: { width: `${Math.min(100, days / max * 100)}%` }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold tabular-nums w-10 text-right text-foreground", children: [
                  days,
                  "d"
                ] })
              ] }, type))
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  EmployeeDashboard as default
};
