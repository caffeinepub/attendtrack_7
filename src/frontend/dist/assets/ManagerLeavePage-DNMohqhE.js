import { c as createLucideIcon, r as reactExports, g as useDirection, h as useControllableState, j as jsxRuntimeExports, i as Primitive, k as useId, R as Root, I as Item, l as composeEventHandlers, m as Presence, n as createRovingFocusGroupScope, o as createContextScope, a as cn, u as useAuth, P as PageLoader, C as Clock, b as CalendarDays, B as Button, d as ue, A as Avatar, p as AvatarFallback } from "./index-BkTY_gOB.js";
import { B as Badge } from "./badge-FqlJ-bSd.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-38uB0b3L.js";
import { D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogDescription, f as DialogFooter } from "./dialog-CG8MKmD6.js";
import { T as Textarea } from "./textarea-Ci-YV4zN.js";
import { E as EmptyState } from "./EmptyState-Ddl60wwO.js";
import { a as usePendingLeaveRequests, d as useAllLeaveRequests, e as useReviewLeaveRequest } from "./useLeave-BfsiLnIo.js";
import { m as motion } from "./proxy-C7QH4017.js";
import { C as CircleCheck } from "./circle-check-CYlVCL3I.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode);
var TABS_NAME = "Tabs";
var [createTabsContext] = createContextScope(TABS_NAME, [
  createRovingFocusGroupScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var [TabsProvider, useTabsContext] = createTabsContext(TABS_NAME);
var Tabs$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeTabs,
      value: valueProp,
      onValueChange,
      defaultValue,
      orientation = "horizontal",
      dir,
      activationMode = "automatic",
      ...tabsProps
    } = props;
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      onChange: onValueChange,
      defaultProp: defaultValue ?? "",
      caller: TABS_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      TabsProvider,
      {
        scope: __scopeTabs,
        baseId: useId(),
        value,
        onValueChange: setValue,
        orientation,
        dir: direction,
        activationMode,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            dir: direction,
            "data-orientation": orientation,
            ...tabsProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
Tabs$1.displayName = TABS_NAME;
var TAB_LIST_NAME = "TabsList";
var TabsList$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, loop = true, ...listProps } = props;
    const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Root,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        orientation: context.orientation,
        dir: context.dir,
        loop,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.div,
          {
            role: "tablist",
            "aria-orientation": context.orientation,
            ...listProps,
            ref: forwardedRef
          }
        )
      }
    );
  }
);
TabsList$1.displayName = TAB_LIST_NAME;
var TRIGGER_NAME = "TabsTrigger";
var TabsTrigger$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
    const context = useTabsContext(TRIGGER_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Item,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !disabled,
        active: isSelected,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": isSelected,
            "aria-controls": contentId,
            "data-state": isSelected ? "active" : "inactive",
            "data-disabled": disabled ? "" : void 0,
            disabled,
            id: triggerId,
            ...triggerProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!disabled && event.button === 0 && event.ctrlKey === false) {
                context.onValueChange(value);
              } else {
                event.preventDefault();
              }
            }),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if ([" ", "Enter"].includes(event.key)) context.onValueChange(value);
            }),
            onFocus: composeEventHandlers(props.onFocus, () => {
              const isAutomaticActivation = context.activationMode !== "manual";
              if (!isSelected && !disabled && isAutomaticActivation) {
                context.onValueChange(value);
              }
            })
          }
        )
      }
    );
  }
);
TabsTrigger$1.displayName = TRIGGER_NAME;
var CONTENT_NAME = "TabsContent";
var TabsContent$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeTabs, value, forceMount, children, ...contentProps } = props;
    const context = useTabsContext(CONTENT_NAME, __scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    const isMountAnimationPreventedRef = reactExports.useRef(isSelected);
    reactExports.useEffect(() => {
      const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
      return () => cancelAnimationFrame(rAF);
    }, []);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Presence, { present: forceMount || isSelected, children: ({ present }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.div,
      {
        "data-state": isSelected ? "active" : "inactive",
        "data-orientation": context.orientation,
        role: "tabpanel",
        "aria-labelledby": triggerId,
        hidden: !present,
        id: contentId,
        tabIndex: 0,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ...props.style,
          animationDuration: isMountAnimationPreventedRef.current ? "0s" : void 0
        },
        children: present && children
      }
    ) });
  }
);
TabsContent$1.displayName = CONTENT_NAME;
function makeTriggerId(baseId, value) {
  return `${baseId}-trigger-${value}`;
}
function makeContentId(baseId, value) {
  return `${baseId}-content-${value}`;
}
var Root2 = Tabs$1;
var List = TabsList$1;
var Trigger = TabsTrigger$1;
var Content = TabsContent$1;
function Tabs({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root2,
    {
      "data-slot": "tabs",
      className: cn("flex flex-col gap-2", className),
      ...props
    }
  );
}
function TabsList({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    List,
    {
      "data-slot": "tabs-list",
      className: cn(
        "bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",
        className
      ),
      ...props
    }
  );
}
function TabsTrigger({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Trigger,
    {
      "data-slot": "tabs-trigger",
      className: cn(
        "data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      ),
      ...props
    }
  );
}
function TabsContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Content,
    {
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}
const EMPLOYEE_NAMES = {
  "principal-emp-1": "Alex Morgan",
  "emp-001": "Caria Andan",
  "emp-002": "Sarah Jenkins",
  "emp-003": "Steve Roman",
  "emp-004": "Anika Patel",
  "emp-005": "Marcus Webb"
};
const LEAVE_TYPE_CONFIG = {
  annual: {
    label: "Annual Leave",
    className: "bg-blue-50 border border-blue-200 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800"
  },
  sick: {
    label: "Sick Leave",
    className: "bg-red-50 border border-red-200 text-red-800 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800"
  },
  casual: {
    label: "Casual Leave",
    className: "bg-purple-50 border border-purple-200 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800"
  }
};
const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border border-border"
  },
  approved: {
    label: "Approved",
    className: "bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
  },
  rejected: {
    label: "Rejected",
    className: "bg-red-50 border border-red-200 text-red-800 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800"
  }
};
function getInitials(name) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}
function formatDate(d) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function daysBetween(start, end) {
  const diff = (new Date(end).getTime() - new Date(start).getTime()) / (1e3 * 60 * 60 * 24);
  return Math.round(diff) + 1;
}
function LeaveCard({
  req,
  onApprove,
  onReject,
  showActions = false
}) {
  const empName = EMPLOYEE_NAMES[req.employeeId] ?? req.employeeId;
  const typeConfig = LEAVE_TYPE_CONFIG[req.leaveType];
  const statusConfig = STATUS_CONFIG[req.status];
  const days = daysBetween(req.startDate, req.endDate);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      className: "px-5 py-4 border-b border-border last:border-0",
      "data-ocid": `leave-request-${req.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-9 h-9 flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "text-xs bg-primary/10 text-primary font-semibold", children: getInitials(empName) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: empName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${typeConfig.className}`,
                children: typeConfig.label
              }
            ),
            !showActions && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig.className}`,
                children: statusConfig.label
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3.5 h-3.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-xs", children: [
              formatDate(req.startDate),
              " → ",
              formatDate(req.endDate)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs px-1.5 py-0", children: [
              days,
              " ",
              days === 1 ? "day" : "days"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: req.reason }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground/70 mt-1.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
            "Submitted",
            " ",
            new Date(Number(req.submittedAt)).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric"
            })
          ] }),
          req.reviewNote && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-start gap-1.5 text-xs text-muted-foreground bg-muted/60 rounded-md px-2.5 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-3 h-3 mt-0.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic", children: req.reviewNote })
          ] })
        ] }),
        showActions && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/40",
              onClick: () => onApprove == null ? void 0 : onApprove(req.id),
              "data-ocid": `approve-btn-${req.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 mr-1" }),
                "Approve"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "border-destructive/50 text-destructive hover:bg-red-50 dark:hover:bg-red-950/30",
              onClick: () => onReject == null ? void 0 : onReject(req.id),
              "data-ocid": `reject-btn-${req.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3.5 h-3.5 mr-1" }),
                "Reject"
              ]
            }
          )
        ] })
      ] })
    }
  );
}
function ManagerLeavePage() {
  const { user } = useAuth();
  const { data: pending, isLoading: loadingPending } = usePendingLeaveRequests();
  const { data: allRequests, isLoading: loadingAll } = useAllLeaveRequests();
  const review = useReviewLeaveRequest();
  const [confirmDialog, setConfirmDialog] = reactExports.useState(
    null
  );
  const [reviewNote, setReviewNote] = reactExports.useState("");
  function handleConfirmReview() {
    var _a;
    if (!confirmDialog) return;
    review.mutate(
      {
        requestId: confirmDialog.requestId,
        reviewerId: ((_a = user == null ? void 0 : user.employee) == null ? void 0 : _a.id) ?? "",
        status: confirmDialog.action,
        note: reviewNote.trim() || void 0
      },
      {
        onSuccess: () => {
          ue.success(
            confirmDialog.action === "approved" ? "Leave request approved successfully." : "Leave request rejected."
          );
          setConfirmDialog(null);
          setReviewNote("");
        },
        onError: () => {
          ue.error("Failed to update request. Please try again.");
        }
      }
    );
  }
  const reviewed = (allRequests == null ? void 0 : allRequests.filter((r) => r.status !== "pending")) ?? [];
  if (loadingPending) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 space-y-6 max-w-4xl mx-auto",
      "data-ocid": "manager-leave-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-semibold text-foreground", children: "Leave Management" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Review and manage team leave requests" })
              ] }),
              ((pending == null ? void 0 : pending.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-500/15 text-amber-700 border-amber-300 dark:text-amber-300 dark:border-amber-700 font-medium self-start sm:self-auto", children: [
                pending == null ? void 0 : pending.length,
                " pending"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.08 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "pending", "data-ocid": "leave-tabs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "pending", "data-ocid": "tab-pending", children: [
                  "Pending",
                  ((pending == null ? void 0 : pending.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold", children: pending == null ? void 0 : pending.length })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "tab-all", children: "All Requests" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "pending", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-amber-500" }),
                  "Pending Requests"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: !pending || pending.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-6 h-6" }),
                    title: "All caught up!",
                    description: "There are no pending leave requests to review."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: pending.map((req) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LeaveCard,
                  {
                    req,
                    showActions: true,
                    onApprove: (id) => setConfirmDialog({
                      requestId: id,
                      action: "approved"
                    }),
                    onReject: (id) => setConfirmDialog({
                      requestId: id,
                      action: "rejected"
                    })
                  },
                  req.id
                )) }) })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "all", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border shadow-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "All Leave Requests" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: loadingAll ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 space-y-3", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-20 bg-muted/40 rounded-lg animate-pulse"
                  },
                  k
                )) }) : ((allRequests == null ? void 0 : allRequests.length) ?? 0) === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  EmptyState,
                  {
                    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-6 h-6" }),
                    title: "No leave requests",
                    description: "No requests have been submitted yet."
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  pending && pending.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-2.5 bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: [
                      "Pending · ",
                      pending.length
                    ] }) }),
                    pending.map((req) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LeaveCard,
                      {
                        req,
                        showActions: true,
                        onApprove: (id) => setConfirmDialog({
                          requestId: id,
                          action: "approved"
                        }),
                        onReject: (id) => setConfirmDialog({
                          requestId: id,
                          action: "rejected"
                        })
                      },
                      req.id
                    ))
                  ] }),
                  reviewed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-2.5 bg-muted/40 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: [
                      "Reviewed · ",
                      reviewed.length
                    ] }) }),
                    reviewed.map((req) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      LeaveCard,
                      {
                        req,
                        showActions: false
                      },
                      req.id
                    ))
                  ] })
                ] }) })
              ] }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Dialog,
          {
            open: !!confirmDialog,
            onOpenChange: (open) => {
              if (!open) {
                setConfirmDialog(null);
                setReviewNote("");
              }
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "review-confirm-dialog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogHeader, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "flex items-center gap-2", children: (confirmDialog == null ? void 0 : confirmDialog.action) === "approved" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-emerald-600" }),
                  "Approve Leave Request"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-5 h-5 text-destructive" }),
                  "Reject Leave Request"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(DialogDescription, { children: (confirmDialog == null ? void 0 : confirmDialog.action) === "approved" ? "This will approve the leave request. The employee will be notified." : "This will reject the leave request. Please add a note explaining the decision." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "review-note",
                    className: "text-sm font-medium text-foreground",
                    children: [
                      "Note",
                      " ",
                      (confirmDialog == null ? void 0 : confirmDialog.action) === "rejected" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(required)" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "review-note",
                    placeholder: "Add a note for the employee…",
                    value: reviewNote,
                    onChange: (e) => setReviewNote(e.target.value),
                    rows: 3,
                    "data-ocid": "review-note-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => {
                      setConfirmDialog(null);
                      setReviewNote("");
                    },
                    "data-ocid": "review-cancel-btn",
                    children: "Cancel"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: (confirmDialog == null ? void 0 : confirmDialog.action) === "approved" ? "default" : "destructive",
                    onClick: handleConfirmReview,
                    disabled: review.isPending || (confirmDialog == null ? void 0 : confirmDialog.action) === "rejected" && reviewNote.trim() === "",
                    "data-ocid": "review-confirm-btn",
                    children: review.isPending ? "Submitting…" : (confirmDialog == null ? void 0 : confirmDialog.action) === "approved" ? "Confirm Approve" : "Confirm Reject"
                  }
                )
              ] })
            ] })
          }
        )
      ]
    }
  );
}
export {
  ManagerLeavePage as default
};
