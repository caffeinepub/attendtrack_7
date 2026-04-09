import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  X,
} from "lucide-react";
import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../contexts/AuthContext";
import {
  useMonthlySummary,
  useMyAttendanceMonth,
} from "../hooks/useAttendance";
import type { AttendanceRecord, AttendanceStatus } from "../types";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const STATUS_CELL_COLORS: Record<AttendanceStatus, string> = {
  present:
    "bg-emerald-500 hover:bg-emerald-600 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500",
  absent:
    "bg-red-400 hover:bg-red-500 text-white dark:bg-red-500 dark:hover:bg-red-400",
  late: "bg-amber-400 hover:bg-amber-500 text-white dark:bg-amber-500 dark:hover:bg-amber-400",
  "half-day":
    "bg-orange-400 hover:bg-orange-500 text-white dark:bg-orange-500 dark:hover:bg-orange-400",
  "on-leave":
    "bg-purple-400 hover:bg-purple-500 text-white dark:bg-purple-500 dark:hover:bg-purple-400",
  pending: "bg-muted hover:bg-muted/80 text-muted-foreground",
};

const LEGEND: { status: AttendanceStatus; label: string; dot: string }[] = [
  { status: "present", label: "Present", dot: "bg-emerald-500" },
  { status: "late", label: "Late", dot: "bg-amber-400" },
  { status: "absent", label: "Absent", dot: "bg-red-400" },
  { status: "half-day", label: "Half Day", dot: "bg-orange-400" },
  { status: "on-leave", label: "On Leave", dot: "bg-purple-400" },
];

function formatTime(ts?: bigint) {
  if (!ts) return "—";
  return new Date(Number(ts)).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface DayDetailProps {
  record: AttendanceRecord | null;
  date: string;
  onClose: () => void;
}

function DayDetail({ record, date, onClose }: DayDetailProps) {
  const d = new Date(`${date}T00:00:00`);
  const label = d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <Card className="border-2 border-primary/20 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
      <CardHeader className="pb-2 flex flex-row items-start justify-between">
        <div>
          <CardTitle className="text-sm font-semibold">{label}</CardTitle>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            {date}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="w-7 h-7 -mt-1 -mr-1"
          onClick={onClose}
          aria-label="Close detail"
        >
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent className="pt-0 pb-4">
        {record ? (
          <div className="space-y-3">
            <StatusBadge status={record.status} />
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 rounded-lg bg-muted/40">
                <p className="text-xs text-muted-foreground mb-0.5">Check In</p>
                <p className="text-sm font-semibold font-mono">
                  {formatTime(record.checkInTime)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-muted/40">
                <p className="text-xs text-muted-foreground mb-0.5">
                  Check Out
                </p>
                <p className="text-sm font-semibold font-mono">
                  {formatTime(record.checkOutTime)}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-muted/40">
                <p className="text-xs text-muted-foreground mb-0.5">Duration</p>
                <p className="text-sm font-semibold tabular-nums">
                  {record.totalMinutes > 0
                    ? `${Math.floor(record.totalMinutes / 60)}h ${record.totalMinutes % 60}m`
                    : "—"}
                </p>
              </div>
            </div>
            {record.note && (
              <p className="text-xs text-muted-foreground italic border-l-2 border-border pl-3">
                {record.note}
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No record for this day.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

type CalCell = {
  day: number | null;
  date: string | null;
  cellKey: string;
};

export default function MyAttendancePage() {
  const { user } = useAuth();
  const empId = user?.employee?.id ?? "";
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const month = currentDate.toISOString().slice(0, 7);
  const today = new Date().toISOString().split("T")[0];

  const { data: records, isLoading } = useMyAttendanceMonth(empId, month);
  const { data: summary } = useMonthlySummary(empId, month);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0,
  ).getDate();
  const firstDayOfWeek = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1,
  ).getDay();

  const recordMap: Record<string, AttendanceRecord> = {};
  for (const r of records ?? []) {
    recordMap[r.date] = r;
  }

  const cells: CalCell[] = [];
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
    year: "numeric",
  });

  const selectedRecord = selectedDate
    ? (recordMap[selectedDate] ?? null)
    : null;
  const isPast = (date: string) => date <= today;

  return (
    <div
      className="max-w-4xl mx-auto space-y-6 px-4 py-6 sm:px-6"
      data-ocid="my-attendance-page"
    >
      <div className="flex items-center gap-2">
        <CalendarDays className="w-5 h-5 text-primary" />
        <h1 className="text-2xl font-display font-bold text-foreground">
          My Attendance
        </h1>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          {
            label: "Present",
            value: summary?.presentDays ?? 0,
            color: "text-emerald-700 dark:text-emerald-400",
            bg: "bg-emerald-50 dark:bg-emerald-950/30",
          },
          {
            label: "Late",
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
            color: "text-purple-700 dark:text-purple-400",
            bg: "bg-purple-50 dark:bg-purple-950/30",
          },
          {
            label: "Rate",
            value: `${summary?.attendanceRate ?? 0}%`,
            color: "text-primary",
            bg: "bg-primary/5 dark:bg-primary/10",
          },
        ].map((s) => (
          <Card key={s.label} className={cn("border", s.bg)}>
            <CardContent className="p-4 text-center">
              <p
                className={cn(
                  "text-2xl font-bold font-display tabular-nums",
                  s.color,
                )}
              >
                {s.value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                {s.label}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Calendar heatmap */}
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">
              {monthName}
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="w-8 h-8"
                onClick={prevMonth}
                aria-label="Previous month"
                data-ocid="prev-month-btn"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-3 text-xs"
                onClick={() => {
                  setCurrentDate(new Date());
                  setSelectedDate(null);
                }}
                disabled={isCurrentMonth}
                data-ocid="today-btn"
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="w-8 h-8"
                onClick={nextMonth}
                disabled={isCurrentMonth}
                aria-label="Next month"
                data-ocid="next-month-btn"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-1">
            {DAY_LABELS.map((d) => (
              <div
                key={d}
                className="text-center text-xs text-muted-foreground font-semibold py-1"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Calendar cells */}
          {isLoading ? (
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 35 }, (_, i) => (
                <Skeleton key={`sk-${i + 1}`} className="w-9 h-9 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-1">
              {cells.map((cell) => {
                if (cell.day === null) {
                  return <div key={cell.cellKey} className="w-9 h-9" />;
                }
                const isPastDay = cell.date !== null && isPast(cell.date);
                const record = cell.date ? recordMap[cell.date] : undefined;
                const status: AttendanceStatus | null = isPastDay
                  ? (record?.status ?? "absent")
                  : null;
                const isSelected = cell.date === selectedDate;
                const isToday = cell.date === today;

                return (
                  <button
                    key={cell.cellKey}
                    type="button"
                    onClick={() => {
                      if (cell.date && isPastDay) {
                        setSelectedDate(
                          cell.date === selectedDate ? null : cell.date,
                        );
                      }
                    }}
                    className={cn(
                      "w-9 h-9 rounded-lg flex items-center justify-center text-xs font-mono font-semibold transition-smooth relative",
                      isPastDay && status
                        ? STATUS_CELL_COLORS[status]
                        : "bg-muted/40 text-muted-foreground/40",
                      isSelected && "ring-2 ring-offset-1 ring-foreground",
                      isToday &&
                        !isSelected &&
                        "ring-2 ring-offset-1 ring-primary",
                      !isPastDay && "cursor-default",
                    )}
                    aria-label={
                      cell.date
                        ? `${cell.date}${status ? ` — ${status}` : ""}`
                        : undefined
                    }
                    data-ocid={cell.date ? `cal-day-${cell.date}` : undefined}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          )}

          {/* Legend */}
          <div className="flex items-center gap-3 flex-wrap pt-1">
            {LEGEND.map(({ status, label, dot }) => (
              <div key={status} className="flex items-center gap-1.5">
                <span
                  className={cn("w-2.5 h-2.5 rounded-sm flex-shrink-0", dot)}
                />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Day detail panel */}
      {selectedDate && (
        <DayDetail
          date={selectedDate}
          record={selectedRecord}
          onClose={() => setSelectedDate(null)}
        />
      )}

      {/* Records table */}
      <Card className="shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Recent Records
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {!records || records.length === 0 ? (
            <EmptyState
              icon={<CalendarDays className="w-6 h-6" />}
              title="No records for this month"
              description="Your attendance data will appear here once the month begins."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Date
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Status
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden sm:table-cell">
                      Check In
                    </th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground hidden md:table-cell">
                      Check Out
                    </th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground">
                      Hours
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {records.slice(0, 12).map((record) => (
                    <tr
                      key={record.date}
                      className={cn(
                        "border-b border-border last:border-0 transition-colors cursor-pointer",
                        selectedDate === record.date
                          ? "bg-primary/5"
                          : "hover:bg-muted/30",
                      )}
                      onClick={() =>
                        setSelectedDate(
                          record.date === selectedDate ? null : record.date,
                        )
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setSelectedDate(
                            record.date === selectedDate ? null : record.date,
                          );
                        }
                      }}
                      tabIndex={0}
                      data-ocid={`record-row-${record.date}`}
                    >
                      <td className="px-4 py-3 font-mono text-sm">
                        {record.date}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={record.status} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-muted-foreground font-mono text-xs hidden sm:table-cell">
                        {formatTime(record.checkInTime)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground font-mono text-xs hidden md:table-cell">
                        {formatTime(record.checkOutTime)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-sm tabular-nums">
                        {record.totalMinutes > 0
                          ? `${Math.floor(record.totalMinutes / 60)}h ${record.totalMinutes % 60}m`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
