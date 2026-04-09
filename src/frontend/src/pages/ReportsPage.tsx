import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Award,
  Building2,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import { PageLoader } from "../components/LoadingSpinner";
import { useDepartments } from "../hooks/useEmployee";
import { useAllEmployees } from "../hooks/useEmployee";
import {
  useDepartmentStats,
  useTeamMonthlySummaries,
  useWeeklyAttendanceChart,
} from "../hooks/useReports";

// ── Types ────────────────────────────────────────────────────────────────────

interface IndividualAttendanceRate {
  employeeId: string;
  name: string;
  department: string;
  daysPresent: number;
  daysLate: number;
  attendanceRate: number;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const MONTHS = [
  { value: "2026-04", label: "April 2026" },
  { value: "2026-03", label: "March 2026" },
  { value: "2026-02", label: "February 2026" },
  { value: "2026-01", label: "January 2026" },
];

const DEPT_CHART_CONFIG = {
  rate: { label: "Attendance Rate", color: "hsl(var(--primary))" },
};

const LATE_CHART_CONFIG = {
  late: { label: "Late Arrivals", color: "hsl(var(--accent))" },
};

// Sample late trend data (14 days)
const LATE_TREND_DATA = [
  { day: "Apr 1", late: 3 },
  { day: "Apr 2", late: 5 },
  { day: "Apr 3", late: 4 },
  { day: "Apr 4", late: 7 },
  { day: "Apr 7", late: 2 },
  { day: "Apr 8", late: 6 },
  { day: "Apr 9", late: 5 },
  { day: "Apr 10", late: 8 },
  { day: "Apr 11", late: 4 },
  { day: "Apr 14", late: 3 },
  { day: "Apr 15", late: 5 },
  { day: "Apr 16", late: 6 },
  { day: "Apr 17", late: 4 },
  { day: "Apr 18", late: 7 },
];

// ── Rate Badge ────────────────────────────────────────────────────────────────

function RateBadge({ rate }: { rate: number }) {
  if (rate >= 90) {
    return (
      <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 font-semibold tabular-nums">
        {rate}%
      </Badge>
    );
  }
  if (rate >= 75) {
    return (
      <Badge className="bg-amber-50 text-amber-700 border-amber-200 font-semibold tabular-nums">
        {rate}%
      </Badge>
    );
  }
  return (
    <Badge className="bg-red-50 text-red-700 border-red-200 font-semibold tabular-nums">
      {rate}%
    </Badge>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const [month, setMonth] = useState("2026-04");
  const [selectedDept, setSelectedDept] = useState("all");

  const { data: departments } = useDepartments();
  const { data: summaries, isLoading: summariesLoading } =
    useTeamMonthlySummaries(month);
  const { data: deptStats, isLoading: deptLoading } = useDepartmentStats(month);
  const { data: employees } = useAllEmployees();
  useWeeklyAttendanceChart(); // loaded for future backend wiring

  const isLoading = summariesLoading || deptLoading;

  // Build individual attendance rate rows, merged with employee data
  const individualRates = useMemo<IndividualAttendanceRate[]>(() => {
    if (!summaries) return [];
    const rows = summaries.map((s) => {
      const emp = employees?.find((e) => e.id === s.employeeId);
      return {
        employeeId: s.employeeId,
        name: emp?.name ?? s.employeeId,
        department: emp?.department ?? "—",
        daysPresent: s.presentDays,
        daysLate: s.lateDays,
        attendanceRate: s.attendanceRate,
      };
    });
    // Filter by dept
    const filtered =
      selectedDept === "all"
        ? rows
        : rows.filter((r) => r.department === selectedDept);
    // Sort by rate desc
    return [...filtered].sort((a, b) => b.attendanceRate - a.attendanceRate);
  }, [summaries, employees, selectedDept]);

  // Department chart data filtered by selection
  const deptChartData = useMemo(() => {
    if (!deptStats) return [];
    const stats =
      selectedDept === "all"
        ? deptStats
        : deptStats.filter((d) => d.department === selectedDept);
    return stats.map((d) => ({
      dept: d.department,
      rate: d.avgAttendanceRate,
    }));
  }, [deptStats, selectedDept]);

  // KPI computations
  const kpis = useMemo(() => {
    if (!deptStats || !summaries)
      return {
        avgRate: 0,
        mostAbsentDept: "—",
        mostPunctualTeam: "—",
        totalLate: 0,
      };
    const avgRate =
      deptStats.length > 0
        ? Math.round(
            deptStats.reduce((a, d) => a + d.avgAttendanceRate, 0) /
              deptStats.length,
          )
        : 0;
    const mostAbsentDept = deptStats.reduce((prev, curr) =>
      curr.totalAbsences > prev.totalAbsences ? curr : prev,
    ).department;
    const mostPunctualTeam = deptStats.reduce((prev, curr) =>
      curr.avgAttendanceRate > prev.avgAttendanceRate ? curr : prev,
    ).department;
    const totalLate = deptStats.reduce((a, d) => a + d.totalLateArrivals, 0);
    return { avgRate, mostAbsentDept, mostPunctualTeam, totalLate };
  }, [deptStats, summaries]);

  if (isLoading) return <PageLoader />;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto" data-ocid="reports-page">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Attendance Reports
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Analytics, trends, and department breakdowns
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Department selector */}
          <Select value={selectedDept} onValueChange={setSelectedDept}>
            <SelectTrigger className="w-44" data-ocid="dept-filter">
              <Building2 className="w-3.5 h-3.5 mr-1.5 text-muted-foreground" />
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

          {/* Month picker */}
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger className="w-40" data-ocid="month-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m) => (
                <SelectItem key={m.value} value={m.value}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ── KPI Summary Cards ─────────────────────────────────────────── */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="kpi-cards"
      >
        <Card className="shadow-xs border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground leading-tight">
                Avg. Org Attendance
              </p>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-4 h-4 text-primary" />
              </div>
            </div>
            <p className="text-2xl font-bold text-primary tabular-nums">
              {kpis.avgRate}%
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Overall attendance rate
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground leading-tight">
                Most Absent Dept
              </p>
              <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-4 h-4 text-destructive" />
              </div>
            </div>
            <p className="text-lg font-bold text-foreground truncate">
              {kpis.mostAbsentDept}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Highest absence count
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground leading-tight">
                Most Punctual Team
              </p>
              <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                <Award className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <p className="text-lg font-bold text-foreground truncate">
              {kpis.mostPunctualTeam}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Best attendance rate
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-xs border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground leading-tight">
                Total Late Arrivals
              </p>
              <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                <TrendingDown className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-amber-600 tabular-nums">
              {kpis.totalLate}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              This month across org
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ── Charts Row ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Attendance Bar Chart */}
        <Card className="shadow-xs border-border" data-ocid="dept-bar-chart">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <CardTitle className="text-base font-semibold">
                Department Attendance Rates
              </CardTitle>
            </div>
            <p className="text-xs text-muted-foreground">
              % present per department this period
            </p>
          </CardHeader>
          <CardContent className="pt-2">
            <ChartContainer
              config={DEPT_CHART_CONFIG}
              className="h-[220px] w-full"
            >
              <BarChart
                data={deptChartData}
                margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                barSize={28}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="dept"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={40}
                />
                <YAxis
                  domain={[60, 100]}
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => [`${value}%`, "Attendance Rate"]}
                    />
                  }
                />
                <Bar
                  dataKey="rate"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Late Arrivals Trend Line Chart */}
        <Card className="shadow-xs border-border" data-ocid="late-trend-chart">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-accent" />
              <CardTitle className="text-base font-semibold">
                Late Arrivals Trend
              </CardTitle>
            </div>
            <p className="text-xs text-muted-foreground">
              Daily late check-ins over the selected period
            </p>
          </CardHeader>
          <CardContent className="pt-2">
            <ChartContainer
              config={LATE_CHART_CONFIG}
              className="h-[220px] w-full"
            >
              <LineChart
                data={LATE_TREND_DATA}
                margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  interval={2}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  allowDecimals={false}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => [`${value}`, "Late arrivals"]}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="late"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: "hsl(var(--accent))", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* ── Individual Attendance Table ───────────────────────────────── */}
      <Card className="shadow-xs border-border" data-ocid="individual-table">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <CardTitle className="text-base font-semibold">
                Individual Attendance Rates
              </CardTitle>
            </div>
            <Badge variant="secondary" className="text-xs font-medium">
              {individualRates.length} employees
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Sorted by attendance rate — highest first
          </p>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                    Employee
                  </th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                    Department
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                    Days Present
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                    Late
                  </th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                    Rate
                  </th>
                  <th className="px-5 py-3 w-32" />
                </tr>
              </thead>
              <tbody>
                {individualRates.map((row, idx) => (
                  <tr
                    key={row.employeeId}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors"
                    data-ocid={`individual-row-${row.employeeId}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary">
                            {idx + 1}
                          </span>
                        </div>
                        <span className="font-medium text-foreground truncate">
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        variant="outline"
                        className="text-xs font-medium border-border"
                      >
                        {row.department}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums font-medium text-foreground">
                      {row.daysPresent}
                    </td>
                    <td className="px-5 py-3.5 text-right tabular-nums">
                      <span
                        className={
                          row.daysLate > 3
                            ? "text-amber-600 font-semibold"
                            : "text-muted-foreground"
                        }
                      >
                        {row.daysLate}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <RateBadge rate={row.attendanceRate} />
                    </td>
                    <td className="px-5 py-3.5">
                      {/* Mini rate bar */}
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden w-full min-w-16">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            row.attendanceRate >= 90
                              ? "bg-emerald-500"
                              : row.attendanceRate >= 75
                                ? "bg-amber-400"
                                : "bg-red-400"
                          }`}
                          style={{ width: `${row.attendanceRate}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}

                {individualRates.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-10 text-center text-sm text-muted-foreground"
                    >
                      No data available for the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* ── Department Breakdown Detail ───────────────────────────────── */}
      {deptStats && deptStats.length > 0 && (
        <Card className="shadow-xs border-border" data-ocid="dept-breakdown">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              <CardTitle className="text-base font-semibold">
                Department Breakdown
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {(selectedDept === "all"
              ? deptStats
              : deptStats.filter((d) => d.department === selectedDept)
            )
              .slice()
              .sort((a, b) => b.avgAttendanceRate - a.avgAttendanceRate)
              .map((dept) => (
                <div key={dept.department} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-foreground truncate">
                        {dept.department}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {dept.totalEmployees} employees
                      </span>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs text-muted-foreground">
                        <span className="text-amber-600 font-medium">
                          {dept.totalLateArrivals}
                        </span>{" "}
                        late ·{" "}
                        <span className="text-destructive font-medium">
                          {dept.totalAbsences}
                        </span>{" "}
                        absent
                      </span>
                      <RateBadge rate={Math.round(dept.avgAttendanceRate)} />
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        dept.avgAttendanceRate >= 90
                          ? "bg-emerald-500"
                          : dept.avgAttendanceRate >= 75
                            ? "bg-amber-400"
                            : "bg-red-400"
                      }`}
                      style={{ width: `${dept.avgAttendanceRate}%` }}
                    />
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
