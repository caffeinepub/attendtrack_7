import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, b as CalendarDays, a as cn, B as Button, C as Clock, X } from "./index-BkTY_gOB.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-38uB0b3L.js";
import { S as Skeleton } from "./skeleton-3KWMCs3c.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { S as StatusBadge } from "./StatusBadge-CcQq__bZ.js";
import { d as useMyAttendanceMonth, a as useMonthlySummary } from "./useAttendance-D0u8fw_s.js";
import { C as ChevronRight } from "./chevron-right-CdY0kIQA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const STATUS_CELL_COLORS = {
  present: "bg-emerald-500 hover:bg-emerald-600 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500",
  absent: "bg-red-400 hover:bg-red-500 text-white dark:bg-red-500 dark:hover:bg-red-400",
  late: "bg-amber-400 hover:bg-amber-500 text-white dark:bg-amber-500 dark:hover:bg-amber-400",
  "half-day": "bg-orange-400 hover:bg-orange-500 text-white dark:bg-orange-500 dark:hover:bg-orange-400",
  "on-leave": "bg-purple-400 hover:bg-purple-500 text-white dark:bg-purple-500 dark:hover:bg-purple-400",
  pending: "bg-muted hover:bg-muted/80 text-muted-foreground"
};
const LEGEND = [
  { status: "present", label: "Present", dot: "bg-emerald-500" },
  { status: "late", label: "Late", dot: "bg-amber-400" },
  { status: "absent", label: "Absent", dot: "bg-red-400" },
  { status: "half-day", label: "Half Day", dot: "bg-orange-400" },
  { status: "on-leave", label: "On Leave", dot: "bg-purple-400" }
];
function formatTime(ts) {
  if (!ts) return "—";
  return new Date(Number(ts)).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
function DayDetail({ record, date, onClose }) {
  const d = /* @__PURE__ */ new Date(`${date}T00:00:00`);
  const label = d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-2 border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2 flex flex-row items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mt-0.5", children: date })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "w-7 h-7 -mt-1 -mr-1",
          onClick: onClose,
          "aria-label": "Close detail",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 pb-4", children: record ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: record.status }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Check In" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-mono", children: formatTime(record.checkInTime) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Check Out" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold font-mono", children: formatTime(record.checkOutTime) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 rounded-lg bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Duration" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold tabular-nums", children: record.totalMinutes > 0 ? `${Math.floor(record.totalMinutes / 60)}h ${record.totalMinutes % 60}m` : "—" })
        ] })
      ] }),
      record.note && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic border-l-2 border-border pl-3", children: record.note })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No record for this day." }) })
  ] });
}
function MyAttendancePage() {
  var _a;
  const { user } = useAuth();
  const empId = ((_a = user == null ? void 0 : user.employee) == null ? void 0 : _a.id) ?? "";
  const [currentDate, setCurrentDate] = reactExports.useState(/* @__PURE__ */ new Date());
  const [selectedDate, setSelectedDate] = reactExports.useState(null);
  const month = currentDate.toISOString().slice(0, 7);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const { data: records, isLoading } = useMyAttendanceMonth(empId, month);
  const { data: summary } = useMonthlySummary(empId, month);
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfWeek = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();
  const recordMap = {};
  for (const r of records ?? []) {
    recordMap[r.date] = r;
  }
  const cells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push({ day: null, date: null, cellKey: `pad-${i}` });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${month}-${d.toString().padStart(2, "0")}`;
    cells.push({ day: d, date: dateStr, cellKey: dateStr });
  }
  function prevMonth() {
    setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    setSelectedDate(null);
  }
  function nextMonth() {
    setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    setSelectedDate(null);
  }
  const isCurrentMonth = month === today.slice(0, 7);
  const monthName = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });
  const selectedRecord = selectedDate ? recordMap[selectedDate] ?? null : null;
  const isPast = (date) => date <= today;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto space-y-6 px-4 py-6 sm:px-6",
      "data-ocid": "my-attendance-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "My Attendance" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-5 gap-3", children: [
          {
            label: "Present",
            value: (summary == null ? void 0 : summary.presentDays) ?? 0,
            color: "text-emerald-700 dark:text-emerald-400",
            bg: "bg-emerald-50 dark:bg-emerald-950/30"
          },
          {
            label: "Late",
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
            color: "text-purple-700 dark:text-purple-400",
            bg: "bg-purple-50 dark:bg-purple-950/30"
          },
          {
            label: "Rate",
            value: `${(summary == null ? void 0 : summary.attendanceRate) ?? 0}%`,
            color: "text-primary",
            bg: "bg-primary/5 dark:bg-primary/10"
          }
        ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: cn("border", s.bg), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: cn(
                "text-2xl font-bold font-display tabular-nums",
                s.color
              ),
              children: s.value
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 font-medium", children: s.label })
        ] }) }, s.label)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: monthName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "icon",
                  className: "w-8 h-8",
                  onClick: prevMonth,
                  "aria-label": "Previous month",
                  "data-ocid": "prev-month-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "h-8 px-3 text-xs",
                  onClick: () => {
                    setCurrentDate(/* @__PURE__ */ new Date());
                    setSelectedDate(null);
                  },
                  disabled: isCurrentMonth,
                  "data-ocid": "today-btn",
                  children: "Today"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "icon",
                  className: "w-8 h-8",
                  onClick: nextMonth,
                  disabled: isCurrentMonth,
                  "aria-label": "Next month",
                  "data-ocid": "next-month-btn",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: DAY_LABELS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center text-xs text-muted-foreground font-semibold py-1",
                children: d
              },
              d
            )) }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: Array.from({ length: 35 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-9 h-9 rounded-lg" }, `sk-${i + 1}`)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: cells.map((cell) => {
              if (cell.day === null) {
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9" }, cell.cellKey);
              }
              const isPastDay = cell.date !== null && isPast(cell.date);
              const record = cell.date ? recordMap[cell.date] : void 0;
              const status = isPastDay ? (record == null ? void 0 : record.status) ?? "absent" : null;
              const isSelected = cell.date === selectedDate;
              const isToday = cell.date === today;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    if (cell.date && isPastDay) {
                      setSelectedDate(
                        cell.date === selectedDate ? null : cell.date
                      );
                    }
                  },
                  className: cn(
                    "w-9 h-9 rounded-lg flex items-center justify-center text-xs font-mono font-semibold transition-smooth relative",
                    isPastDay && status ? STATUS_CELL_COLORS[status] : "bg-muted/40 text-muted-foreground/40",
                    isSelected && "ring-2 ring-offset-1 ring-foreground",
                    isToday && !isSelected && "ring-2 ring-offset-1 ring-primary",
                    !isPastDay && "cursor-default"
                  ),
                  "aria-label": cell.date ? `${cell.date}${status ? ` — ${status}` : ""}` : void 0,
                  "data-ocid": cell.date ? `cal-day-${cell.date}` : void 0,
                  children: cell.day
                },
                cell.cellKey
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 flex-wrap pt-1", children: LEGEND.map(({ status, label, dot }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn("w-2.5 h-2.5 rounded-sm flex-shrink-0", dot)
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label })
            ] }, status)) })
          ] })
        ] }),
        selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsx(
          DayDetail,
          {
            date: selectedDate,
            record: selectedRecord,
            onClose: () => setSelectedDate(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
            "Recent Records"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: !records || records.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-6 h-6" }),
              title: "No records for this month",
              description: "Your attendance data will appear here once the month begins."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden sm:table-cell", children: "Check In" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden md:table-cell", children: "Check Out" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground", children: "Hours" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: records.slice(0, 12).map((record) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: cn(
                  "border-b border-border last:border-0 transition-colors cursor-pointer",
                  selectedDate === record.date ? "bg-primary/5" : "hover:bg-muted/30"
                ),
                onClick: () => setSelectedDate(
                  record.date === selectedDate ? null : record.date
                ),
                onKeyDown: (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedDate(
                      record.date === selectedDate ? null : record.date
                    );
                  }
                },
                tabIndex: 0,
                "data-ocid": `record-row-${record.date}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-sm", children: record.date }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: record.status, size: "sm" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground font-mono text-xs hidden sm:table-cell", children: formatTime(record.checkInTime) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground font-mono text-xs hidden md:table-cell", children: formatTime(record.checkOutTime) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-sm tabular-nums", children: record.totalMinutes > 0 ? `${Math.floor(record.totalMinutes / 60)}h ${record.totalMinutes % 60}m` : "—" })
                ]
              },
              record.date
            )) })
          ] }) }) })
        ] })
      ]
    }
  );
}
export {
  MyAttendancePage as default
};
