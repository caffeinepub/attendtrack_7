import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { EmptyState } from "../components/EmptyState";
import { StatusBadge } from "../components/StatusBadge";
import { useAllEmployees, useDepartments } from "../hooks/useEmployee";
import type { AttendanceStatus } from "../types";

interface TeamMemberRow {
  id: string;
  status: AttendanceStatus;
  checkInTime: string | null;
  hoursWorked: number | null;
}

const MOCK_STATUS_MAP: Record<string, TeamMemberRow> = {
  "emp-001": {
    id: "emp-001",
    status: "present",
    checkInTime: "09:02",
    hoursWorked: 4.5,
  },
  "emp-002": {
    id: "emp-002",
    status: "on-leave",
    checkInTime: null,
    hoursWorked: null,
  },
  "emp-003": {
    id: "emp-003",
    status: "late",
    checkInTime: "09:48",
    hoursWorked: 3.2,
  },
  "emp-004": {
    id: "emp-004",
    status: "present",
    checkInTime: "08:58",
    hoursWorked: 4.7,
  },
  "emp-005": {
    id: "emp-005",
    status: "absent",
    checkInTime: null,
    hoursWorked: null,
  },
  "emp-006": {
    id: "emp-006",
    status: "absent",
    checkInTime: null,
    hoursWorked: null,
  },
};

const ROW_BG: Record<AttendanceStatus, string> = {
  present: "hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20",
  late: "hover:bg-amber-50/50 dark:hover:bg-amber-950/20 bg-amber-50/30 dark:bg-amber-950/10",
  absent:
    "hover:bg-red-50/50 dark:hover:bg-red-950/20 bg-red-50/20 dark:bg-red-950/10",
  "on-leave":
    "hover:bg-blue-50/50 dark:hover:bg-blue-950/20 bg-blue-50/20 dark:bg-blue-950/10",
  "half-day": "hover:bg-orange-50/50 dark:hover:bg-orange-950/20",
  pending: "hover:bg-muted/40",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatHours(h: number | null) {
  if (h === null) return "—";
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}h ${mins}m`;
}

export default function TeamOverviewPage() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");

  const { data: employees, isLoading } = useAllEmployees();
  const { data: departments } = useDepartments();

  const active = employees?.filter((e) => e.isActive) ?? [];

  const filtered = active.filter((e) => {
    const matchesDept = selectedDept === "all" || e.department === selectedDept;
    const matchesSearch =
      search === "" || e.name.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  const statusCounts = {
    total: filtered.length,
    present: filtered.filter((e) => MOCK_STATUS_MAP[e.id]?.status === "present")
      .length,
    late: filtered.filter((e) => MOCK_STATUS_MAP[e.id]?.status === "late")
      .length,
    absent: filtered.filter((e) => MOCK_STATUS_MAP[e.id]?.status === "absent")
      .length,
    onLeave: filtered.filter(
      (e) => MOCK_STATUS_MAP[e.id]?.status === "on-leave",
    ).length,
  };

  return (
    <div
      className="p-6 space-y-6 max-w-6xl mx-auto"
      data-ocid="team-overview-page"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-display font-semibold text-foreground">
          Team Overview
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Today's attendance status for all team members
        </p>
      </motion.div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {[
          {
            label: "Total",
            value: statusCounts.total,
            color: "text-primary",
            bg: "bg-primary/10",
          },
          {
            label: "Present",
            value: statusCounts.present,
            color: "text-emerald-700 dark:text-emerald-400",
            bg: "bg-emerald-50 dark:bg-emerald-950/30",
          },
          {
            label: "Late",
            value: statusCounts.late,
            color: "text-amber-700 dark:text-amber-400",
            bg: "bg-amber-50 dark:bg-amber-950/30",
          },
          {
            label: "Absent",
            value: statusCounts.absent,
            color: "text-red-700 dark:text-red-400",
            bg: "bg-red-50 dark:bg-red-950/30",
          },
        ].map((s, idx) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.07 + idx * 0.05 }}
          >
            <Card className="border-border shadow-sm">
              <CardContent className="p-4">
                <div
                  className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center mb-2`}
                >
                  <Users className={`w-4 h-4 ${s.color}`} />
                </div>
                <p className={`text-2xl font-display font-bold ${s.color}`}>
                  {isLoading ? "—" : s.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {s.label}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9"
            data-ocid="team-search"
          />
        </div>
        <Select value={selectedDept} onValueChange={setSelectedDept}>
          <SelectTrigger
            className="w-48 h-9 text-sm"
            data-ocid="team-dept-filter"
          >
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
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Team Members
              {selectedDept !== "all" && (
                <Badge variant="secondary" className="ml-2 text-xs font-normal">
                  {selectedDept}
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3, 4].map((k) => (
                  <Skeleton key={k} className="h-12 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <EmptyState
                icon={<Users className="w-6 h-6" />}
                title="No team members found"
                description="Try adjusting your search or department filter."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Employee
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden md:table-cell">
                        Department
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                        Role
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        Status
                      </th>
                      <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                        Check-In
                      </th>
                      <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden lg:table-cell">
                        Hours Today
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((emp) => {
                      const info = MOCK_STATUS_MAP[emp.id];
                      const status: AttendanceStatus =
                        info?.status ?? "pending";
                      const rowBg = ROW_BG[status] ?? "hover:bg-muted/30";
                      return (
                        <tr
                          key={emp.id}
                          className={`border-b border-border last:border-0 transition-colors ${rowBg}`}
                          data-ocid={`team-row-${emp.id}`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2.5">
                              <Avatar className="w-8 h-8 flex-shrink-0">
                                <AvatarFallback className="text-xs bg-primary/10 text-primary font-semibold">
                                  {getInitials(emp.name)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium truncate max-w-[120px]">
                                {emp.name}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                            {emp.department}
                          </td>
                          <td className="px-4 py-3 hidden sm:table-cell">
                            <Badge
                              variant="secondary"
                              className="text-xs capitalize"
                            >
                              {emp.role}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={status} size="sm" />
                          </td>
                          <td className="px-4 py-3 text-right hidden sm:table-cell">
                            {info?.checkInTime ? (
                              <span className="font-mono text-xs font-semibold text-foreground">
                                {info.checkInTime}
                              </span>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                —
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right hidden lg:table-cell">
                            <span className="font-mono text-xs text-muted-foreground">
                              {formatHours(info?.hoursWorked ?? null)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
