import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, P as PageLoader, F as FileText, B as Button, a as cn, C as Clock, d as ue } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-38uB0b3L.js";
import { D as Dialog, a as DialogTrigger, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-CG8MKmD6.js";
import { I as Input } from "./input-BExaHavC.js";
import { P as Plus, L as Label } from "./label-yYLAa_MX.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CjI64jd9.js";
import { T as Textarea } from "./textarea-Ci-YV4zN.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { b as useMyLeaveRequests, u as useLeaveBalance, c as useSubmitLeaveRequest } from "./useLeave-BfsiLnIo.js";
import { U as Umbrella } from "./umbrella-DL8Kz7_r.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M17 14h-6", key: "bkmgh3" }],
  ["path", { d: "M13 18H7", key: "bb0bb7" }],
  ["path", { d: "M7 14h.01", key: "1qa3f1" }],
  ["path", { d: "M17 18h.01", key: "1bdyru" }]
];
const CalendarRange = createLucideIcon("calendar-range", __iconNode$1);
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
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ],
  ["path", { d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "1uw2ng" }]
];
const HeartPulse = createLucideIcon("heart-pulse", __iconNode);
const LEAVE_TYPE_CONFIG = {
  annual: {
    label: "Annual Leave",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Umbrella, { className: "w-4 h-4" }),
    color: "text-primary",
    bg: "bg-primary/10 dark:bg-primary/20"
  },
  sick: {
    label: "Sick Leave",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(HeartPulse, { className: "w-4 h-4" }),
    color: "text-blue-700 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30"
  },
  casual: {
    label: "Casual Leave",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4" }),
    color: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30"
  }
};
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    className: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-700"
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-700"
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-700"
  }
};
function formatDateRange(startDate, endDate) {
  const start = /* @__PURE__ */ new Date(`${startDate}T00:00:00`);
  const end = /* @__PURE__ */ new Date(`${endDate}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / 864e5) + 1;
  const s = start.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
  const e = end.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  return { range: startDate === endDate ? s : `${s} – ${e}`, days: diff };
}
function formatSubmittedAt(ts) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function LeaveCard({ request }) {
  const typeConf = LEAVE_TYPE_CONFIG[request.leaveType];
  const statusConf = STATUS_CONFIG[request.status];
  const { range, days } = formatDateRange(request.startDate, request.endDate);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "p-4 sm:p-5 hover:bg-muted/20 transition-colors border-b border-border last:border-0",
      "data-ocid": `leave-req-${request.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "p-2.5 rounded-lg flex-shrink-0",
              typeConf.bg,
              typeConf.color
            ),
            children: typeConf.icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: typeConf.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border capitalize",
                  statusConf.className
                ),
                children: statusConf.label
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarRange, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: range }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/60", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              days,
              " day",
              days !== 1 ? "s" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 leading-relaxed", children: request.reason }),
          request.reviewNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 bg-muted/40 rounded-lg p-2.5 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground shrink-0", children: "Manager note:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: request.reviewNote })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/60", children: [
            "Submitted ",
            formatSubmittedAt(request.submittedAt)
          ] })
        ] })
      ] })
    }
  );
}
function NewLeaveForm({ empId, balance, onClose }) {
  const [form, setForm] = reactExports.useState({
    leaveType: "annual",
    startDate: "",
    endDate: "",
    reason: ""
  });
  const submit = useSubmitLeaveRequest();
  function handleSubmit(e) {
    e.preventDefault();
    if (form.endDate < form.startDate) {
      ue.error("End date must be on or after start date.");
      return;
    }
    submit.mutate(
      { employeeId: empId, ...form },
      {
        onSuccess: () => {
          ue.success("Leave request submitted!", {
            description: "Your manager will review it shortly."
          });
          onClose();
        },
        onError: () => {
          ue.error("Failed to submit. Please try again.");
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "leaveType", children: "Leave Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Select,
        {
          value: form.leaveType,
          onValueChange: (v) => setForm((f) => ({ ...f, leaveType: v })),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "leaveType", "data-ocid": "leave-type-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "annual", children: [
                "Annual Leave — ",
                (balance == null ? void 0 : balance.annual) ?? 0,
                " days remaining"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "sick", children: [
                "Sick Leave — ",
                (balance == null ? void 0 : balance.sick) ?? 0,
                " days remaining"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: "casual", children: [
                "Casual Leave — ",
                (balance == null ? void 0 : balance.casual) ?? 0,
                " days remaining"
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "startDate", children: "Start Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "startDate",
            type: "date",
            value: form.startDate,
            onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
            min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
            required: true,
            "data-ocid": "start-date-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "endDate", children: "End Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "endDate",
            type: "date",
            value: form.endDate,
            onChange: (e) => setForm((f) => ({ ...f, endDate: e.target.value })),
            min: form.startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
            required: true,
            "data-ocid": "end-date-input"
          }
        )
      ] })
    ] }),
    form.startDate && form.endDate && form.endDate >= form.startDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground bg-muted/40 rounded-lg px-3 py-2", children: [
      "Duration:",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
        Math.round(
          ((/* @__PURE__ */ new Date(`${form.endDate}T00:00:00`)).getTime() - (/* @__PURE__ */ new Date(`${form.startDate}T00:00:00`)).getTime()) / 864e5
        ) + 1,
        " ",
        "day(s)"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "reason", children: "Reason" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "reason",
          value: form.reason,
          onChange: (e) => setForm((f) => ({ ...f, reason: e.target.value })),
          required: true,
          placeholder: "Please describe the reason for your leave request…",
          rows: 3,
          "data-ocid": "reason-textarea"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 justify-end pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: submit.isPending,
          "data-ocid": "submit-leave-btn",
          children: submit.isPending ? "Submitting…" : "Submit Request"
        }
      )
    ] })
  ] });
}
function LeaveRequestsPage() {
  var _a;
  const { user } = useAuth();
  const empId = ((_a = user == null ? void 0 : user.employee) == null ? void 0 : _a.id) ?? "";
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const { data: requests, isLoading } = useMyLeaveRequests(empId);
  const { data: balance } = useLeaveBalance(empId);
  const pending = (requests == null ? void 0 : requests.filter((r) => r.status === "pending").length) ?? 0;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-4xl mx-auto space-y-6 px-4 py-6 sm:px-6",
      "data-ocid": "leave-requests-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Leave Requests" }),
            pending > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 text-xs", children: [
              pending,
              " pending"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", "data-ocid": "new-leave-btn", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1.5" }),
              "New Request"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Submit Leave Request" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                NewLeaveForm,
                {
                  empId,
                  balance,
                  onClose: () => setDialogOpen(false)
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
          { type: "annual", key: "annual" },
          { type: "sick", key: "sick" },
          { type: "casual", key: "casual" }
        ].map(({ type, key }) => {
          const conf = LEAVE_TYPE_CONFIG[type];
          const days = (balance == null ? void 0 : balance[key]) ?? 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: cn(
                "border transition-smooth hover:shadow-md",
                conf.bg
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("flex items-center gap-2 mb-2", conf.color), children: [
                  conf.icon,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold", children: conf.label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: cn(
                      "text-3xl font-bold font-display tabular-nums",
                      conf.color
                    ),
                    children: days
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "days remaining" })
              ] })
            },
            type
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
            "Your Requests"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: !requests || requests.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-6 h-6" }),
              title: "No leave requests yet",
              description: "Submit a leave request when you need time off. Your manager will review and approve it.",
              action: {
                label: "Request Leave",
                onClick: () => setDialogOpen(true)
              }
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: requests.map((req) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveCard, { request: req }, req.id)) }) })
        ] })
      ]
    }
  );
}
export {
  LeaveRequestsPage as default
};
