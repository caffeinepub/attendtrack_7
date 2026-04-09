import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Building2,
  CalendarDays,
  Clock,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: Role[];
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    href: "/employee/dashboard",
    icon: LayoutDashboard,
    roles: ["employee"],
  },
  {
    label: "My Attendance",
    href: "/employee/attendance",
    icon: CalendarDays,
    roles: ["employee"],
  },
  {
    label: "Leave Requests",
    href: "/employee/leave",
    icon: FileText,
    roles: ["employee", "manager"],
  },
  {
    label: "Dashboard",
    href: "/manager/dashboard",
    icon: LayoutDashboard,
    roles: ["manager"],
  },
  {
    label: "Team Overview",
    href: "/manager/team",
    icon: Users,
    roles: ["manager"],
  },
  {
    label: "Leave Approvals",
    href: "/manager/leave",
    icon: FileText,
    roles: ["manager"],
    badge: "3",
  },
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
    roles: ["admin"],
  },
  {
    label: "Employees",
    href: "/admin/employees",
    icon: Users,
    roles: ["admin"],
  },
  {
    label: "Departments",
    href: "/admin/departments",
    icon: Building2,
    roles: ["admin"],
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
    roles: ["manager", "admin"],
  },
];

interface SidebarProps {
  onClose?: () => void;
  mobile?: boolean;
}

export function Sidebar({ onClose, mobile = false }: SidebarProps) {
  const { user } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const role = user?.role ?? "employee";

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border",
        mobile ? "w-full" : "w-64",
      )}
      data-ocid="sidebar"
    >
      {/* Logo / Brand */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-sidebar-foreground truncate">
            AttendTrack
          </span>
        </Link>
        {mobile && onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5"
        aria-label="Main navigation"
      >
        {visibleItems.map((item) => {
          const isActive = currentPath.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={mobile ? onClose : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-xs"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
              data-ocid={`nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Icon
                className={cn(
                  "w-4 h-4 flex-shrink-0",
                  isActive
                    ? "text-sidebar-primary-foreground"
                    : "text-muted-foreground group-hover:text-sidebar-accent-foreground",
                )}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="flex-shrink-0 text-xs bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <Separator className="bg-sidebar-border" />

      {/* Role indicator */}
      {user && (
        <div className="px-4 py-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
            Role: {role}
          </p>
        </div>
      )}

      {/* Footer links */}
      <div className="px-3 py-3 space-y-0.5">
        <button
          type="button"
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-smooth"
        >
          <HelpCircle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          Help &amp; Support
        </button>
      </div>
    </aside>
  );
}
