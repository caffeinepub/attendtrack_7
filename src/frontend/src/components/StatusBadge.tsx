import { cn } from "@/lib/utils";
import type { AttendanceStatus } from "../types";

interface StatusBadgeProps {
  status: AttendanceStatus;
  className?: string;
  size?: "sm" | "md";
}

const STATUS_CONFIG: Record<
  AttendanceStatus,
  { label: string; className: string; dot: string }
> = {
  present: {
    label: "Present",
    className:
      "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800",
    dot: "bg-emerald-500",
  },
  absent: {
    label: "Absent",
    className:
      "bg-red-50 text-red-800 border border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-800",
    dot: "bg-red-500",
  },
  late: {
    label: "Late",
    className:
      "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800",
    dot: "bg-amber-500",
  },
  "half-day": {
    label: "Half Day",
    className:
      "bg-orange-50 text-orange-800 border border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800",
    dot: "bg-orange-400",
  },
  "on-leave": {
    label: "On Leave",
    className:
      "bg-blue-50 text-blue-800 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800",
    dot: "bg-blue-500",
  },
  pending: {
    label: "Pending",
    className: "bg-muted text-muted-foreground border border-border",
    dot: "bg-muted-foreground",
  },
};

export function StatusBadge({
  status,
  className,
  size = "md",
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs",
        config.className,
        className,
      )}
      aria-label={config.label}
    >
      <span
        className={cn(
          "rounded-full flex-shrink-0",
          config.dot,
          size === "sm" ? "w-1.5 h-1.5" : "w-2 h-2",
        )}
      />
      {config.label}
    </span>
  );
}

export function AttendanceCalendarCell({
  status,
  date,
}: {
  status: AttendanceStatus | null;
  date: number;
}) {
  const colorMap: Record<AttendanceStatus, string> = {
    present: "bg-emerald-500 hover:bg-emerald-600",
    absent: "bg-red-400 hover:bg-red-500",
    late: "bg-amber-400 hover:bg-amber-500",
    "half-day": "bg-orange-300 hover:bg-orange-400",
    "on-leave": "bg-blue-400 hover:bg-blue-500",
    pending: "bg-muted hover:bg-muted/80",
  };

  if (status === null) {
    return (
      <div className="w-9 h-9 rounded-lg bg-muted/40 flex items-center justify-center text-xs text-muted-foreground/40 font-mono">
        {date}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-9 h-9 rounded-lg flex items-center justify-center text-xs font-mono font-semibold text-white transition-smooth cursor-pointer",
        colorMap[status],
      )}
      title={`${date} — ${STATUS_CONFIG[status].label}`}
    >
      {date}
    </div>
  );
}
