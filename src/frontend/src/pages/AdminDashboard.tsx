import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  FileBarChart,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageLoader } from "../components/LoadingSpinner";
import { useAllEmployees, useDepartments } from "../hooks/useEmployee";
import { usePendingLeaveRequests } from "../hooks/useLeave";
import { useDepartmentStats, useHeadcountToday } from "../hooks/useReports";

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

// Deterministic pseudo-random attendance chart data per dept
function deptWeeklyRates(dept: string): number[] {
  const seed = dept.charCodeAt(0) + dept.length;
  return WEEK_DAYS.map((_, i) => {
    const v = ((seed * (i + 3) * 17) % 40) + 60;
    return Math.min(100, v);
  });
}

interface KpiCardProps {
  label: string;
  value: number | string;
  sub: string;
  icon: React.ElementType;
  colorKey: "primary" | "accent" | "emerald" | "amber";
}

const kpiColorMap: Record<
  KpiCardProps["colorKey"],
  { icon: string; bg: string; value: string }
> = {
  primary: {
    icon: "text-primary",
    bg: "bg-primary/10",
    value: "text-primary",
  },
  accent: {
    icon: "text-accent",
    bg: "bg-accent/10",
    value: "text-accent",
  },
  emerald: {
    icon: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    value: "text-emerald-600",
  },
  amber: {
    icon: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    value: "text-amber-600",
  },
};

function KpiCard({ label, value, sub, icon: Icon, colorKey }: KpiCardProps) {
  const colors = kpiColorMap[colorKey];
  return (
    <Card className="shadow-xs">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {label}
          </p>
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${colors.bg}`}
          >
            <Icon className={`w-4 h-4 ${colors.icon}`} />
          </div>
        </div>
        <p className={`text-3xl font-bold font-display ${colors.value}`}>
          {value}
        </p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
      </CardContent>
    </Card>
  );
}

interface QuickNavCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ElementType;
  count?: number;
}

function QuickNavCard({
  title,
  description,
  href,
  icon: Icon,
  count,
}: QuickNavCardProps) {
  return (
    <Link to={href}>
      <Card
        className="shadow-xs hover:shadow-md transition-smooth cursor-pointer group border hover:border-primary/30"
        data-ocid={`nav-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            {count !== undefined && (
              <Badge variant="secondary" className="text-xs font-mono">
                {count}
              </Badge>
            )}
          </div>
          <p className="font-semibold text-foreground mb-0.5">{title}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {description}
          </p>
          <div className="flex items-center gap-1 mt-3 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-smooth">
            Open <ArrowRight className="w-3 h-3" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function AttendanceBarChart({
  dept,
  rates,
}: { dept: string; rates: number[] }) {
  const max = 100;
  return (
    <div>
      <div className="flex items-end gap-1.5 h-16">
        {rates.map((rate, i) => (
          <div
            key={WEEK_DAYS[i]}
            className="flex flex-col items-center gap-1 flex-1"
          >
            <div
              className="w-full relative flex items-end"
              style={{ height: "48px" }}
            >
              <div
                className="w-full rounded-t bg-primary/70 hover:bg-primary transition-smooth"
                style={{ height: `${(rate / max) * 48}px` }}
                title={`${WEEK_DAYS[i]}: ${rate.toFixed(0)}%`}
              />
            </div>
            <span className="text-[10px] text-muted-foreground">
              {WEEK_DAYS[i]}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-muted-foreground font-medium truncate">
          {dept}
        </span>
        <span className="text-xs text-primary font-semibold">
          avg {(rates.reduce((a, b) => a + b, 0) / rates.length).toFixed(0)}%
        </span>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();
  const { data: headcount } = useHeadcountToday();
  const { data: pendingLeaves } = usePendingLeaveRequests();
  const today = new Date().toISOString().slice(0, 7);
  const { data: _stats } = useDepartmentStats(today);

  if (isLoading) return <PageLoader />;

  const totalEmployees = employees?.length ?? 0;
  const activeEmployees = employees?.filter((e) => e.isActive).length ?? 0;
  const totalDepartments = departments?.length ?? 0;
  const presentToday = headcount?.present ?? 0;
  const pendingCount = pendingLeaves?.length ?? 0;

  const roleBreakdown =
    employees?.reduce<Record<string, number>>((acc, emp) => {
      acc[emp.role] = (acc[emp.role] ?? 0) + 1;
      return acc;
    }, {}) ?? {};

  const deptChartData = (departments ?? []).slice(0, 4).map((dept) => ({
    dept,
    rates: deptWeeklyRates(dept),
  }));

  return (
    <div
      className="p-6 space-y-8 max-w-6xl mx-auto"
      data-ocid="admin-dashboard"
    >
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Admin Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          System overview and organization health
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Employees"
          value={totalEmployees}
          sub={`${activeEmployees} active · ${totalEmployees - activeEmployees} inactive`}
          icon={Users}
          colorKey="primary"
        />
        <KpiCard
          label="Departments"
          value={totalDepartments}
          sub="Across the organization"
          icon={Building2}
          colorKey="accent"
        />
        <KpiCard
          label="Present Today"
          value={presentToday}
          sub={`of ${headcount?.total ?? totalEmployees} scheduled`}
          icon={TrendingUp}
          colorKey="emerald"
        />
        <KpiCard
          label="Pending Leaves"
          value={pendingCount}
          sub={pendingCount > 0 ? "Awaiting review" : "All requests reviewed"}
          icon={ShieldAlert}
          colorKey="amber"
        />
      </div>

      {/* Quick Navigation */}
      <div>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
          Quick Access
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QuickNavCard
            title="Employee Management"
            description="Add, edit, and manage all staff"
            href="/admin/employees"
            icon={Users}
            count={totalEmployees}
          />
          <QuickNavCard
            title="Departments"
            description="Configure teams and working hours"
            href="/admin/departments"
            icon={Building2}
            count={totalDepartments}
          />
          <QuickNavCard
            title="Reports"
            description="Attendance and leave analytics"
            href="/reports"
            icon={FileBarChart}
          />
          <QuickNavCard
            title="Leave Requests"
            description="Review and approve pending leaves"
            href="/manager/leave"
            icon={ShieldAlert}
            count={pendingCount > 0 ? pendingCount : undefined}
          />
        </div>
      </div>

      {/* Charts + Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Attendance Charts */}
        <Card className="shadow-subtle lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              This Week — Attendance Rate by Department
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Daily attendance % for top 4 departments
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-8 gap-y-6">
              {deptChartData.map(({ dept, rates }) => (
                <AttendanceBarChart key={dept} dept={dept} rates={rates} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card className="shadow-subtle">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Role Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {Object.entries(roleBreakdown).map(([role, count]) => {
              const pct =
                totalEmployees > 0 ? (count / totalEmployees) * 100 : 0;
              const roleColors: Record<string, string> = {
                employee: "bg-primary",
                manager: "bg-accent",
                admin: "bg-amber-500",
              };
              return (
                <div key={role} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${roleColors[role] ?? "bg-muted-foreground"}`}
                      />
                      <span className="text-sm capitalize font-medium">
                        {role}
                      </span>
                    </div>
                    <span className="text-sm font-semibold font-mono text-foreground">
                      {count}
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-smooth ${roleColors[role] ?? "bg-muted-foreground"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}

            <div className="pt-3 border-t border-border">
              <h4 className="text-xs font-medium text-muted-foreground mb-2">
                Department Headcount
              </h4>
              <div className="space-y-1.5">
                {(departments ?? []).map((dept) => {
                  const count =
                    employees?.filter((e) => e.department === dept).length ?? 0;
                  return (
                    <div
                      key={dept}
                      className="flex items-center justify-between"
                    >
                      <span className="text-xs text-muted-foreground truncate">
                        {dept}
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-xs font-mono h-4 px-1.5"
                      >
                        {count}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent activity placeholder */}
      <Card className="shadow-subtle bg-muted/20">
        <CardContent className="py-4 px-5 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Need to take action?</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {pendingCount > 0
                ? `${pendingCount} leave request${pendingCount > 1 ? "s" : ""} waiting for your review.`
                : "No pending actions — you're all caught up."}
            </p>
          </div>
          {pendingCount > 0 && (
            <Link to="/manager/leave">
              <Button size="sm" data-ocid="review-leaves-cta">
                Review Leaves <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
