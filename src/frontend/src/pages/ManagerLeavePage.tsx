import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  MessageSquare,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/EmptyState";
import { PageLoader } from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";
import {
  useAllLeaveRequests,
  usePendingLeaveRequests,
  useReviewLeaveRequest,
} from "../hooks/useLeave";
import type { LeaveRequest, LeaveStatus, LeaveType } from "../types";

const EMPLOYEE_NAMES: Record<string, string> = {
  "principal-emp-1": "Alex Morgan",
  "emp-001": "Caria Andan",
  "emp-002": "Sarah Jenkins",
  "emp-003": "Steve Roman",
  "emp-004": "Anika Patel",
  "emp-005": "Marcus Webb",
};

const LEAVE_TYPE_CONFIG: Record<
  LeaveType,
  { label: string; className: string }
> = {
  annual: {
    label: "Annual Leave",
    className:
      "bg-blue-50 border border-blue-200 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800",
  },
  sick: {
    label: "Sick Leave",
    className:
      "bg-red-50 border border-red-200 text-red-800 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800",
  },
  casual: {
    label: "Casual Leave",
    className:
      "bg-purple-50 border border-purple-200 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",
  },
};

const STATUS_CONFIG: Record<LeaveStatus, { label: string; className: string }> =
  {
    pending: {
      label: "Pending",
      className: "bg-muted text-muted-foreground border border-border",
    },
    approved: {
      label: "Approved",
      className:
        "bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800",
    },
    rejected: {
      label: "Rejected",
      className:
        "bg-red-50 border border-red-200 text-red-800 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800",
    },
  };

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function daysBetween(start: string, end: string) {
  const diff =
    (new Date(end).getTime() - new Date(start).getTime()) /
    (1000 * 60 * 60 * 24);
  return Math.round(diff) + 1;
}

interface ConfirmDialogState {
  requestId: number;
  action: "approved" | "rejected";
}

interface LeaveCardProps {
  req: LeaveRequest;
  onApprove?: (id: number) => void;
  onReject?: (id: number) => void;
  showActions?: boolean;
}

function LeaveCard({
  req,
  onApprove,
  onReject,
  showActions = false,
}: LeaveCardProps) {
  const empName = EMPLOYEE_NAMES[req.employeeId] ?? req.employeeId;
  const typeConfig = LEAVE_TYPE_CONFIG[req.leaveType];
  const statusConfig = STATUS_CONFIG[req.status];
  const days = daysBetween(req.startDate, req.endDate);

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      className="px-5 py-4 border-b border-border last:border-0"
      data-ocid={`leave-request-${req.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <Avatar className="w-9 h-9 flex-shrink-0 mt-0.5">
          <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
            {getInitials(empName)}
          </AvatarFallback>
        </Avatar>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="font-semibold text-sm text-foreground">
              {empName}
            </span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${typeConfig.className}`}
            >
              {typeConfig.label}
            </span>
            {!showActions && (
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig.className}`}
              >
                {statusConfig.label}
              </span>
            )}
          </div>

          {/* Date range */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1.5">
            <CalendarDays className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="font-mono text-xs">
              {formatDate(req.startDate)} → {formatDate(req.endDate)}
            </span>
            <Badge variant="outline" className="text-xs px-1.5 py-0">
              {days} {days === 1 ? "day" : "days"}
            </Badge>
          </div>

          {/* Reason */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {req.reason}
          </p>

          {/* Submitted at */}
          <p className="text-xs text-muted-foreground/70 mt-1.5 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Submitted{" "}
            {new Date(Number(req.submittedAt)).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </p>

          {/* Review note for reviewed requests */}
          {req.reviewNote && (
            <div className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground bg-muted/60 rounded-md px-2.5 py-2">
              <MessageSquare className="w-3 h-3 mt-0.5 flex-shrink-0" />
              <span className="italic">{req.reviewNote}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        {showActions && (
          <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
            <Button
              size="sm"
              variant="outline"
              className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
              onClick={() => onApprove?.(req.id)}
              data-ocid={`approve-btn-${req.id}`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Approve
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-destructive/50 text-destructive hover:bg-red-50 dark:hover:bg-red-950/30"
              onClick={() => onReject?.(req.id)}
              data-ocid={`reject-btn-${req.id}`}
            >
              <XCircle className="w-3.5 h-3.5 mr-1" />
              Reject
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function ManagerLeavePage() {
  const { user } = useAuth();
  const { data: pending, isLoading: loadingPending } =
    usePendingLeaveRequests();
  const { data: allRequests, isLoading: loadingAll } = useAllLeaveRequests();
  const review = useReviewLeaveRequest();

  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(
    null,
  );
  const [reviewNote, setReviewNote] = useState("");

  function handleConfirmReview() {
    if (!confirmDialog) return;
    review.mutate(
      {
        requestId: confirmDialog.requestId,
        reviewerId: user?.employee?.id ?? "",
        status: confirmDialog.action,
        note: reviewNote.trim() || undefined,
      },
      {
        onSuccess: () => {
          toast.success(
            confirmDialog.action === "approved"
              ? "Leave request approved successfully."
              : "Leave request rejected.",
          );
          setConfirmDialog(null);
          setReviewNote("");
        },
        onError: () => {
          toast.error("Failed to update request. Please try again.");
        },
      },
    );
  }

  const reviewed = allRequests?.filter((r) => r.status !== "pending") ?? [];

  if (loadingPending) return <PageLoader />;

  return (
    <div
      className="p-6 space-y-6 max-w-4xl mx-auto"
      data-ocid="manager-leave-page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
      >
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Leave Management
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Review and manage team leave requests
          </p>
        </div>
        {(pending?.length ?? 0) > 0 && (
          <Badge className="bg-amber-500/15 text-amber-700 border-amber-300 dark:text-amber-300 dark:border-amber-700 font-medium self-start sm:self-auto">
            {pending?.length} pending
          </Badge>
        )}
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
      >
        <Tabs defaultValue="pending" data-ocid="leave-tabs">
          <TabsList className="mb-4">
            <TabsTrigger value="pending" data-ocid="tab-pending">
              Pending
              {(pending?.length ?? 0) > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold">
                  {pending?.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="all" data-ocid="tab-all">
              All Requests
            </TabsTrigger>
          </TabsList>

          {/* Pending tab */}
          <TabsContent value="pending">
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  Pending Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {!pending || pending.length === 0 ? (
                  <EmptyState
                    icon={<CheckCircle2 className="w-6 h-6" />}
                    title="All caught up!"
                    description="There are no pending leave requests to review."
                  />
                ) : (
                  <div>
                    {pending.map((req) => (
                      <LeaveCard
                        key={req.id}
                        req={req}
                        showActions
                        onApprove={(id) =>
                          setConfirmDialog({
                            requestId: id,
                            action: "approved",
                          })
                        }
                        onReject={(id) =>
                          setConfirmDialog({
                            requestId: id,
                            action: "rejected",
                          })
                        }
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Requests tab */}
          <TabsContent value="all">
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">
                  All Leave Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {loadingAll ? (
                  <div className="p-5 space-y-3">
                    {[1, 2, 3].map((k) => (
                      <div
                        key={k}
                        className="h-20 bg-muted/40 rounded-lg animate-pulse"
                      />
                    ))}
                  </div>
                ) : (allRequests?.length ?? 0) === 0 ? (
                  <EmptyState
                    icon={<CalendarDays className="w-6 h-6" />}
                    title="No leave requests"
                    description="No requests have been submitted yet."
                  />
                ) : (
                  <div>
                    {/* Pending first */}
                    {pending && pending.length > 0 && (
                      <>
                        <div className="px-5 py-2.5 bg-muted/40 border-b border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Pending · {pending.length}
                          </p>
                        </div>
                        {pending.map((req) => (
                          <LeaveCard
                            key={req.id}
                            req={req}
                            showActions
                            onApprove={(id) =>
                              setConfirmDialog({
                                requestId: id,
                                action: "approved",
                              })
                            }
                            onReject={(id) =>
                              setConfirmDialog({
                                requestId: id,
                                action: "rejected",
                              })
                            }
                          />
                        ))}
                      </>
                    )}
                    {/* Reviewed */}
                    {reviewed.length > 0 && (
                      <>
                        <div className="px-5 py-2.5 bg-muted/40 border-b border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            Reviewed · {reviewed.length}
                          </p>
                        </div>
                        {reviewed.map((req) => (
                          <LeaveCard
                            key={req.id}
                            req={req}
                            showActions={false}
                          />
                        ))}
                      </>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Confirmation dialog */}
      <Dialog
        open={!!confirmDialog}
        onOpenChange={(open) => {
          if (!open) {
            setConfirmDialog(null);
            setReviewNote("");
          }
        }}
      >
        <DialogContent data-ocid="review-confirm-dialog">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {confirmDialog?.action === "approved" ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Approve Leave Request
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-destructive" />
                  Reject Leave Request
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              {confirmDialog?.action === "approved"
                ? "This will approve the leave request. The employee will be notified."
                : "This will reject the leave request. Please add a note explaining the decision."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <label
              htmlFor="review-note"
              className="text-sm font-medium text-foreground"
            >
              Note{" "}
              {confirmDialog?.action === "rejected" && (
                <span className="text-muted-foreground font-normal">
                  (required)
                </span>
              )}
            </label>
            <Textarea
              id="review-note"
              placeholder="Add a note for the employee…"
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              rows={3}
              data-ocid="review-note-input"
            />
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setConfirmDialog(null);
                setReviewNote("");
              }}
              data-ocid="review-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              variant={
                confirmDialog?.action === "approved" ? "default" : "destructive"
              }
              onClick={handleConfirmReview}
              disabled={
                review.isPending ||
                (confirmDialog?.action === "rejected" &&
                  reviewNote.trim() === "")
              }
              data-ocid="review-confirm-btn"
            >
              {review.isPending
                ? "Submitting…"
                : confirmDialog?.action === "approved"
                  ? "Confirm Approve"
                  : "Confirm Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
