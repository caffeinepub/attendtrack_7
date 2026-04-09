import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useDepartments } from "../hooks/useEmployee";
import { usePendingLeaveRequests } from "../hooks/useLeave";
import {
  useHeadcountToday,
  useTeamMonthlySummaries,
} from "../hooks/useReports";

interface LateArrival {
  id: string;
  name: string;
  time: string;
  dept: string;
}

const LATE_ARRIVALS: LateArrival[] = [
  {
    id: "emp-002",
    name: "Sarah Jenkins",
    time: "09:42",
    dept: "Communication",
  },
  { id: "emp-005", name: "Marcus Webb", time: "10:08", dept: "Sales" },
  { id: "emp-007", name: "Daniel Torres", time: "09:31", dept: "Engineering" },
  { id: "emp-009", name: "Priya Nair", time: "09:55", dept: "Operations" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function ManagerDashboard() {
  const { user } = useAuth();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const today = new Date().toISOString().split("T")[0].slice(0, 7);

  const { data: headcount, isLoading: loadingHead } = useHeadcountToday();
  const { data: departments } = useDepartments();
  const { data: summaries, isLoading: loadingSummaries } =
    useTeamMonthlySummaries(today);
  const { data: pendingLeave } = usePendingLeaveRequests();

  const presentCount = headcount?.present ?? 0;
  const totalCount = headcount?.total ?? 0;
  const attendanceRate =
    totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

  const avgRate =
    summaries && summaries.length > 0
      ? Math.round(
          summaries.reduce((acc, s) => acc + s.attendanceRate, 0) /
            summaries.length,
        )
      : 0;

  const filteredLate =
    selectedDept === "all"
      ? LATE_ARRIVALS
      : LATE_ARRIVALS.filter((e) => e.dept === selectedDept);

  return (
    <div
      className="p-6 space-y-6 max-w-7xl mx-auto"
      data-ocid="manager-dashboard"
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground">
            Manager Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Welcome back, {user?.employee?.name ?? "Manager"} ·{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-primary/10 text-primary border-primary/20 font-medium gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" />
            Live
          </Badge>
          <Select value={selectedDept} onValueChange={setSelectedDept}>
            <SelectTrigger className="w-44 h-8 text-sm" data-ocid="dept-filter">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments?.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Live Headcount */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <Card className="border-border shadow-sm" data-ocid="headcount-card">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Live Headcount
              </CardTitle>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {loadingHead ? (
                <Skeleton className="h-9 w-28" />
              ) : (
                <>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-display font-bold text-foreground">
                      {presentCount}
                    </span>
                    <span className="text-base text-muted-foreground font-medium">
                      / {totalCount}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    employees checked in today
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Attendance Rate with progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card
            className="border-border shadow-sm"
            data-ocid="attendance-rate-card"
          >
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Today's Attendance Rate
              </CardTitle>
              <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              {loadingHead ? (
                <Skeleton className="h-12 w-full" />
              ) : (
                <>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-foreground">
                      {attendanceRate}
                    </span>
                    <span className="text-lg text-muted-foreground">%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${attendanceRate}%` }}
                      transition={{
                        duration: 0.9,
                        delay: 0.35,
                        ease: "easeOut",
                      }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    Monthly avg: {avgRate}%
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Pending Leave */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card
            className="border-border shadow-sm"
            data-ocid="pending-leave-card"
          >
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Leave
              </CardTitle>
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <ClipboardList className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-display font-bold text-foreground">
                  {pendingLeave?.length ?? 0}
                </span>
                <span className="text-sm text-muted-foreground">requests</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                awaiting your review
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-auto py-4 px-4 justify-start gap-3 hover:border-primary/40 transition-smooth group"
            onClick={() => {
              window.location.href = "/manager/leave";
            }}
            data-ocid="quick-action-leave"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
              <ClipboardList className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <p className="font-semibold text-sm text-foreground">
                Leave Approvals
              </p>
              <p className="text-xs text-muted-foreground">
                Review pending requests
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-smooth ml-auto" />
          </Button>

          <Button
            variant="outline"
            className="h-auto py-4 px-4 justify-start gap-3 hover:border-primary/40 transition-smooth group"
            onClick={() => {
              window.location.href = "/manager/team";
            }}
            data-ocid="quick-action-team"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <div className="text-left flex-1 min-w-0">
              <p className="font-semibold text-sm text-foreground">
                Team Overview
              </p>
              <p className="text-xs text-muted-foreground">
                View attendance &amp; status
              </p>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-smooth ml-auto" />
          </Button>
        </div>
      </motion.div>

      {/* Recent Late Arrivals */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <Card
          className="border-border shadow-sm"
          data-ocid="late-arrivals-card"
        >
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Recent Late Arrivals
              </CardTitle>
              <Badge variant="secondary" className="text-xs font-medium">
                Today
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {loadingSummaries ? (
              <div className="space-y-3">
                {[1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-12 w-full" />
                ))}
              </div>
            ) : filteredLate.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                <p className="text-sm font-medium text-foreground">
                  No late arrivals
                </p>
                <p className="text-xs text-muted-foreground">
                  Everyone was on time today!
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {filteredLate.map((emp) => (
                  <li
                    key={emp.id}
                    className="flex items-center justify-between py-3"
                    data-ocid={`late-arrival-row-${emp.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-muted-foreground flex-shrink-0">
                        {getInitials(emp.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {emp.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {emp.dept}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-sm font-mono font-semibold">
                        {emp.time}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
