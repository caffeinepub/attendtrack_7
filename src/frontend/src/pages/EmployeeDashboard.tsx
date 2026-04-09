import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CalendarDays,
  Clock,
  LogIn,
  LogOut,
  TrendingUp,
  Umbrella,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../contexts/AuthContext";
import {
  useCheckIn,
  useCheckOut,
  useDailySession,
  useMonthlySummary,
} from "../hooks/useAttendance";
import { useLeaveBalance } from "../hooks/useLeave";
import type { AttendanceStatus } from "../types";

function formatDuration(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function formatMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  highlighted?: boolean;
}

function StatCard({ icon, label, value, sub, highlighted }: StatCardProps) {
  return (
    <Card
      className={cn(
        "border transition-smooth hover:shadow-md",
        highlighted && "border-primary/30 bg-primary/5 dark:bg-primary/10",
      )}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
              {label}
            </p>
            <p
              className={cn(
                "text-2xl font-bold font-display truncate tabular-nums",
                highlighted ? "text-primary" : "text-foreground",
              )}
            >
              {value}
            </p>
            {sub && (
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {sub}
              </p>
            )}
          </div>
          <div
            className={cn(
              "p-2 rounded-lg flex-shrink-0 mt-0.5",
              highlighted
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground",
            )}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const empId = user?.employee?.id ?? "";
  const month = new Date().toISOString().slice(0, 7);

  const { data: session, isLoading: sessionLoading } = useDailySession(empId);
  const { data: summary } = useMonthlySummary(empId, month);
  const { data: balance } = useLeaveBalance(empId);
  const checkInMut = useCheckIn(empId);
  const checkOutMut = useCheckOut(empId);

  const [now, setNow] = useState(new Date());
  const [checkInMs, setCheckInMs] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Live clock every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  // Timer when checked in
  useEffect(() => {
    const isCheckedIn = session?.sessionState === "checked-in";
    if (!isCheckedIn) {
      setElapsedSec((session?.todayMinutes ?? 0) * 60);
      return;
    }
    const startMs =
      checkInMs ?? Date.now() - (session.todayMinutes ?? 0) * 60_000;
    if (!checkInMs) setCheckInMs(startMs);
    const id = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startMs) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [session, checkInMs]);

  const sessionState = session?.sessionState ?? "not-started";
  const isCheckedIn = sessionState === "checked-in";
  const isCheckedOut = sessionState === "checked-out";
  const totalLeaveLeft =
    (balance?.annual ?? 0) + (balance?.sick ?? 0) + (balance?.casual ?? 0);

  const isPending = checkInMut.isPending || checkOutMut.isPending;

  function handleToggle() {
    if (isCheckedIn) {
      checkOutMut.mutate(undefined, {
        onSuccess: () => {
          setCheckInMs(null);
          toast.success("Checked out!", {
            description: `Session: ${formatDuration(elapsedSec)}`,
          });
        },
      });
    } else {
      checkInMut.mutate(undefined, {
        onSuccess: () => {
          setCheckInMs(Date.now());
          toast.success("Checked in!", { description: formatDate(new Date()) });
        },
      });
    }
  }

  const greeting =
    now.getHours() < 12
      ? "morning"
      : now.getHours() < 17
        ? "afternoon"
        : "evening";

  // Today's attendance status for badge
  const todayStatus: AttendanceStatus = isCheckedIn
    ? "present"
    : isCheckedOut
      ? "present"
      : "pending";

  return (
    <div
      className="max-w-4xl mx-auto space-y-8 px-4 py-6 sm:px-6"
      data-ocid="employee-dashboard"
    >
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Good {greeting}, {user?.employee?.name?.split(" ")[0] ?? "there"} 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {formatDate(now)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={todayStatus} />
          <div className="flex items-center gap-2 bg-card border rounded-xl px-4 py-2.5 shadow-sm">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-mono text-lg font-semibold text-foreground tabular-nums">
              {formatTime(now)}
            </span>
          </div>
        </div>
      </div>

      {/* Hero check-in/out */}
      <Card
        className={cn(
          "overflow-hidden border-2 transition-smooth",
          isCheckedIn
            ? "border-red-200 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/20 dark:to-rose-950/20 dark:border-red-800"
            : isCheckedOut
              ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-emerald-950/20 dark:to-teal-950/20 dark:border-emerald-800"
              : "border-primary/20 bg-gradient-to-br from-secondary/40 to-background",
        )}
      >
        <CardContent className="p-8">
          <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-12">
            {/* Status + info */}
            <div className="flex-1 text-center sm:text-left space-y-3">
              <Badge
                className={cn(
                  "text-xs font-semibold border",
                  isCheckedIn
                    ? "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/40 dark:text-red-200 dark:border-red-700"
                    : isCheckedOut
                      ? "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-200 dark:border-emerald-700"
                      : "bg-muted text-muted-foreground border-border",
                )}
              >
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full mr-1.5 inline-block",
                    isCheckedIn
                      ? "bg-red-500 animate-pulse"
                      : isCheckedOut
                        ? "bg-emerald-500"
                        : "bg-muted-foreground",
                  )}
                />
                {isCheckedIn
                  ? "Session Active"
                  : isCheckedOut
                    ? "Checked Out"
                    : "Not Started"}
              </Badge>

              {isCheckedIn && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Session Duration
                  </p>
                  <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums text-red-700 dark:text-red-400">
                    {formatDuration(elapsedSec)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {user?.employee?.shift?.startTime} shift ·{" "}
                    {user?.employee?.department}
                  </p>
                </div>
              )}

              {isCheckedOut && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                    Today's Total
                  </p>
                  <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                    {formatMinutes(session?.todayMinutes ?? 0)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Great work today! See you tomorrow.
                  </p>
                </div>
              )}

              {!isCheckedIn && !isCheckedOut && (
                <div>
                  <p className="text-2xl font-bold font-display text-foreground">
                    Ready to start?
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Tap check-in to begin your{" "}
                    {user?.employee?.shift?.startTime}–
                    {user?.employee?.shift?.endTime} shift.
                  </p>
                </div>
              )}
            </div>

            {/* Big round CTA button */}
            <div className="flex-shrink-0">
              <Button
                data-ocid="check-in-out-btn"
                onClick={handleToggle}
                disabled={isPending || sessionLoading || isCheckedOut}
                className={cn(
                  "w-36 h-36 sm:w-44 sm:h-44 rounded-full flex flex-col items-center justify-center gap-2 font-bold shadow-xl transition-smooth border-4 focus-visible:ring-4",
                  isCheckedIn
                    ? "bg-red-500 hover:bg-red-600 active:bg-red-700 border-red-300 text-white focus-visible:ring-red-200 dark:bg-red-600 dark:hover:bg-red-700 dark:border-red-800"
                    : isCheckedOut
                      ? "bg-muted border-border text-muted-foreground cursor-not-allowed opacity-60"
                      : "bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 border-emerald-300 text-white focus-visible:ring-emerald-200 dark:bg-emerald-600 dark:hover:bg-emerald-700 dark:border-emerald-800",
                )}
                aria-label={isCheckedIn ? "Check out" : "Check in"}
              >
                {isPending ? (
                  <span className="w-8 h-8 border-4 border-white/40 border-t-white rounded-full animate-spin" />
                ) : isCheckedIn ? (
                  <LogOut className="w-9 h-9 sm:w-11 sm:h-11" />
                ) : (
                  <LogIn className="w-9 h-9 sm:w-11 sm:h-11" />
                )}
                <span className="text-sm sm:text-base font-semibold leading-none">
                  {isCheckedIn
                    ? "Check Out"
                    : isCheckedOut
                      ? "Done ✓"
                      : "Check In"}
                </span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Clock className="w-5 h-5" />}
          label="Today's Hours"
          value={
            isCheckedIn
              ? formatDuration(elapsedSec)
              : formatMinutes(session?.todayMinutes ?? 0)
          }
          sub={
            isCheckedIn
              ? "Session active"
              : isCheckedOut
                ? "Session complete"
                : "Not started yet"
          }
          highlighted={isCheckedIn}
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Monthly Attendance"
          value={`${summary?.attendanceRate ?? 0}%`}
          sub={`${summary?.presentDays ?? 0} present · ${summary?.absentDays ?? 0} absent · ${summary?.lateDays ?? 0} late`}
        />
        <StatCard
          icon={<Umbrella className="w-5 h-5" />}
          label="Leave Remaining"
          value={`${totalLeaveLeft} days`}
          sub={`Annual ${balance?.annual ?? 0} · Sick ${balance?.sick ?? 0} · Casual ${balance?.casual ?? 0}`}
        />
      </div>

      {/* Month at a glance */}
      <Card className="border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-primary" />
            {new Date().toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}{" "}
            Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              {
                label: "Present",
                value: summary?.presentDays ?? 0,
                color: "text-emerald-700 dark:text-emerald-400",
                bg: "bg-emerald-50 dark:bg-emerald-950/30",
              },
              {
                label: "Late Arrivals",
                value: summary?.lateDays ?? 0,
                color: "text-amber-700 dark:text-amber-400",
                bg: "bg-amber-50 dark:bg-amber-950/30",
              },
              {
                label: "Absent",
                value: summary?.absentDays ?? 0,
                color: "text-red-700 dark:text-red-400",
                bg: "bg-red-50 dark:bg-red-950/30",
              },
              {
                label: "On Leave",
                value: summary?.leaveDays ?? 0,
                color: "text-blue-700 dark:text-blue-400",
                bg: "bg-blue-50 dark:bg-blue-950/30",
              },
            ].map(({ label, value, color, bg }) => (
              <div
                key={label}
                className={cn(
                  "text-center p-4 rounded-xl transition-smooth",
                  bg,
                )}
              >
                <p
                  className={cn(
                    "text-3xl font-bold font-display tabular-nums",
                    color,
                  )}
                >
                  {value}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* Leave balance mini bar */}
          <div className="mt-5 pt-5 border-t border-border space-y-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Leave Balance
            </p>
            {[
              {
                type: "Annual",
                days: balance?.annual ?? 0,
                max: 15,
                color: "bg-primary",
              },
              {
                type: "Sick",
                days: balance?.sick ?? 0,
                max: 12,
                color: "bg-blue-500",
              },
              {
                type: "Casual",
                days: balance?.casual ?? 0,
                max: 6,
                color: "bg-amber-500",
              },
            ].map(({ type, days, max, color }) => (
              <div key={type} className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-16 shrink-0">
                  {type}
                </span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-smooth",
                      color,
                    )}
                    style={{ width: `${Math.min(100, (days / max) * 100)}%` }}
                  />
                </div>
                <span className="text-sm font-semibold tabular-nums w-10 text-right text-foreground">
                  {days}d
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
