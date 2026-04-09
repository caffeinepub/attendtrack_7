import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  Briefcase,
  CalendarRange,
  Clock,
  FileText,
  HeartPulse,
  Plus,
  Umbrella,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../components/EmptyState";
import { PageLoader } from "../components/LoadingSpinner";
import { useAuth } from "../contexts/AuthContext";
import {
  useLeaveBalance,
  useMyLeaveRequests,
  useSubmitLeaveRequest,
} from "../hooks/useLeave";
import type { LeaveRequest, LeaveStatus, LeaveType } from "../types";

const LEAVE_TYPE_CONFIG: Record<
  LeaveType,
  { label: string; icon: React.ReactNode; color: string; bg: string }
> = {
  annual: {
    label: "Annual Leave",
    icon: <Umbrella className="w-4 h-4" />,
    color: "text-primary",
    bg: "bg-primary/10 dark:bg-primary/20",
  },
  sick: {
    label: "Sick Leave",
    icon: <HeartPulse className="w-4 h-4" />,
    color: "text-blue-700 dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  casual: {
    label: "Casual Leave",
    icon: <Briefcase className="w-4 h-4" />,
    color: "text-amber-700 dark:text-amber-400",
    bg: "bg-amber-50 dark:bg-amber-950/30",
  },
};

const STATUS_CONFIG: Record<LeaveStatus, { label: string; className: string }> =
  {
    pending: {
      label: "Pending",
      className:
        "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-700",
    },
    approved: {
      label: "Approved",
      className:
        "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-700",
    },
    rejected: {
      label: "Rejected",
      className:
        "bg-red-50 text-red-800 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-700",
    },
  };

function formatDateRange(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diff = Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
  const s = start.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const e = end.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return { range: startDate === endDate ? s : `${s} – ${e}`, days: diff };
}

function formatSubmittedAt(ts: bigint) {
  return new Date(Number(ts)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface LeaveCardProps {
  request: LeaveRequest;
}

function LeaveCard({ request }: LeaveCardProps) {
  const typeConf = LEAVE_TYPE_CONFIG[request.leaveType];
  const statusConf = STATUS_CONFIG[request.status];
  const { range, days } = formatDateRange(request.startDate, request.endDate);

  return (
    <div
      className="p-4 sm:p-5 hover:bg-muted/20 transition-colors border-b border-border last:border-0"
      data-ocid={`leave-req-${request.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Type icon */}
        <div
          className={cn(
            "p-2.5 rounded-lg flex-shrink-0",
            typeConf.bg,
            typeConf.color,
          )}
        >
          {typeConf.icon}
        </div>

        {/* Main content */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center flex-wrap gap-2">
            <span className="font-semibold text-sm text-foreground">
              {typeConf.label}
            </span>
            <span
              className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold border capitalize",
                statusConf.className,
              )}
            >
              {statusConf.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarRange className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="font-mono">{range}</span>
            <span className="text-muted-foreground/60">·</span>
            <span>
              {days} day{days !== 1 ? "s" : ""}
            </span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {request.reason}
          </p>

          {request.reviewNote && (
            <div className="flex gap-2 bg-muted/40 rounded-lg p-2.5 mt-2">
              <span className="text-xs font-semibold text-muted-foreground shrink-0">
                Manager note:
              </span>
              <span className="text-xs text-muted-foreground italic">
                {request.reviewNote}
              </span>
            </div>
          )}

          <p className="text-xs text-muted-foreground/60">
            Submitted {formatSubmittedAt(request.submittedAt)}
          </p>
        </div>
      </div>
    </div>
  );
}

interface NewLeaveFormProps {
  empId: string;
  balance: { annual: number; sick: number; casual: number } | undefined;
  onClose: () => void;
}

function NewLeaveForm({ empId, balance, onClose }: NewLeaveFormProps) {
  const [form, setForm] = useState({
    leaveType: "annual" as LeaveType,
    startDate: "",
    endDate: "",
    reason: "",
  });
  const submit = useSubmitLeaveRequest();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.endDate < form.startDate) {
      toast.error("End date must be on or after start date.");
      return;
    }
    submit.mutate(
      { employeeId: empId, ...form },
      {
        onSuccess: () => {
          toast.success("Leave request submitted!", {
            description: "Your manager will review it shortly.",
          });
          onClose();
        },
        onError: () => {
          toast.error("Failed to submit. Please try again.");
        },
      },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-1">
      <div className="space-y-1.5">
        <Label htmlFor="leaveType">Leave Type</Label>
        <Select
          value={form.leaveType}
          onValueChange={(v) =>
            setForm((f) => ({ ...f, leaveType: v as LeaveType }))
          }
        >
          <SelectTrigger id="leaveType" data-ocid="leave-type-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="annual">
              Annual Leave — {balance?.annual ?? 0} days remaining
            </SelectItem>
            <SelectItem value="sick">
              Sick Leave — {balance?.sick ?? 0} days remaining
            </SelectItem>
            <SelectItem value="casual">
              Casual Leave — {balance?.casual ?? 0} days remaining
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="startDate">Start Date</Label>
          <Input
            id="startDate"
            type="date"
            value={form.startDate}
            onChange={(e) =>
              setForm((f) => ({ ...f, startDate: e.target.value }))
            }
            min={new Date().toISOString().split("T")[0]}
            required
            data-ocid="start-date-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="endDate">End Date</Label>
          <Input
            id="endDate"
            type="date"
            value={form.endDate}
            onChange={(e) =>
              setForm((f) => ({ ...f, endDate: e.target.value }))
            }
            min={form.startDate || new Date().toISOString().split("T")[0]}
            required
            data-ocid="end-date-input"
          />
        </div>
      </div>

      {form.startDate && form.endDate && form.endDate >= form.startDate && (
        <p className="text-xs text-muted-foreground bg-muted/40 rounded-lg px-3 py-2">
          Duration:{" "}
          <strong>
            {Math.round(
              (new Date(`${form.endDate}T00:00:00`).getTime() -
                new Date(`${form.startDate}T00:00:00`).getTime()) /
                86400000,
            ) + 1}{" "}
            day(s)
          </strong>
        </p>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="reason">Reason</Label>
        <Textarea
          id="reason"
          value={form.reason}
          onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))}
          required
          placeholder="Please describe the reason for your leave request…"
          rows={3}
          data-ocid="reason-textarea"
        />
      </div>

      <div className="flex gap-2 justify-end pt-1">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={submit.isPending}
          data-ocid="submit-leave-btn"
        >
          {submit.isPending ? "Submitting…" : "Submit Request"}
        </Button>
      </div>
    </form>
  );
}

export default function LeaveRequestsPage() {
  const { user } = useAuth();
  const empId = user?.employee?.id ?? "";
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: requests, isLoading } = useMyLeaveRequests(empId);
  const { data: balance } = useLeaveBalance(empId);

  const pending = requests?.filter((r) => r.status === "pending").length ?? 0;

  if (isLoading) return <PageLoader />;

  return (
    <div
      className="max-w-4xl mx-auto space-y-6 px-4 py-6 sm:px-6"
      data-ocid="leave-requests-page"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          <h1 className="text-2xl font-display font-bold text-foreground">
            Leave Requests
          </h1>
          {pending > 0 && (
            <Badge className="bg-amber-100 text-amber-800 border border-amber-200 dark:bg-amber-900/40 dark:text-amber-300 text-xs">
              {pending} pending
            </Badge>
          )}
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" data-ocid="new-leave-btn">
              <Plus className="w-4 h-4 mr-1.5" />
              New Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Submit Leave Request</DialogTitle>
            </DialogHeader>
            <NewLeaveForm
              empId={empId}
              balance={balance}
              onClose={() => setDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Leave balance cards */}
      <div className="grid grid-cols-3 gap-4">
        {(
          [
            { type: "annual", key: "annual" },
            { type: "sick", key: "sick" },
            { type: "casual", key: "casual" },
          ] as { type: LeaveType; key: keyof typeof balance }[]
        ).map(({ type, key }) => {
          const conf = LEAVE_TYPE_CONFIG[type];
          const days = balance?.[key] ?? 0;
          return (
            <Card
              key={type}
              className={cn(
                "border transition-smooth hover:shadow-md",
                conf.bg,
              )}
            >
              <CardContent className="p-4">
                <div className={cn("flex items-center gap-2 mb-2", conf.color)}>
                  {conf.icon}
                  <span className="text-xs font-semibold">{conf.label}</span>
                </div>
                <p
                  className={cn(
                    "text-3xl font-bold font-display tabular-nums",
                    conf.color,
                  )}
                >
                  {days}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  days remaining
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Requests list */}
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Your Requests
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!requests || requests.length === 0 ? (
            <EmptyState
              icon={<FileText className="w-6 h-6" />}
              title="No leave requests yet"
              description="Submit a leave request when you need time off. Your manager will review and approve it."
              action={{
                label: "Request Leave",
                onClick: () => setDialogOpen(true),
              }}
            />
          ) : (
            <div className="divide-y divide-border">
              {requests.map((req) => (
                <LeaveCard key={req.id} request={req} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
