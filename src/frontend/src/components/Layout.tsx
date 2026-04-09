import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "@tanstack/react-router";
import { Bell, ChevronDown, HelpCircle, Menu, Moon, Sun } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../types";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Layout({ children }: LayoutProps) {
  const { user, logout, setUserRole } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const roleBadgeColor: Record<Role, string> = {
    employee:
      "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300",
    manager:
      "bg-violet-100 text-violet-800 dark:bg-violet-950/40 dark:text-violet-300",
    admin:
      "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300",
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar via Sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-64">
          <Sidebar mobile onClose={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <header
          className="flex-shrink-0 flex items-center gap-3 px-4 md:px-6 h-14 bg-card border-b border-border shadow-subtle z-10"
          data-ocid="header"
        >
          {/* Mobile menu trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden flex-shrink-0"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
          </Sheet>

          {/* Breadcrumb / page title area */}
          <div className="flex-1 min-w-0" />

          {/* Right actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              aria-label="Notifications"
              data-ocid="notifications-btn"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
            </Button>

            <Button variant="ghost" size="icon" aria-label="Help">
              <HelpCircle className="w-4 h-4" />
            </Button>

            {/* User menu */}
            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2 px-2 h-9"
                    data-ocid="user-menu-trigger"
                  >
                    <Avatar className="w-7 h-7">
                      <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                        {getInitials(user.employee?.name ?? "U")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden sm:flex flex-col items-start min-w-0">
                      <span className="text-sm font-medium leading-none truncate max-w-[120px]">
                        {user.employee?.name}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">
                        {user.role === "manager" ? "HR Manager" : user.role}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="space-y-1">
                      <p className="font-medium">{user.employee?.name}</p>
                      <p className="text-xs text-muted-foreground font-mono truncate">
                        {user.principalId.slice(0, 24)}…
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                    Switch Role (Demo)
                  </DropdownMenuLabel>
                  {(["employee", "manager", "admin"] as Role[]).map((r) => (
                    <DropdownMenuItem
                      key={r}
                      onClick={() => setUserRole(r)}
                      className="capitalize"
                      data-ocid={`role-switch-${r}`}
                    >
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium mr-2 ${roleBadgeColor[r]}`}
                      >
                        {r}
                      </span>
                      {r === user.role && "✓"}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="text-destructive focus:text-destructive"
                    data-ocid="logout-btn"
                  >
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto bg-background"
          data-ocid="main-content"
        >
          {children}
        </main>

        {/* Footer */}
        <footer className="flex-shrink-0 flex items-center justify-center px-6 py-2.5 bg-muted/40 border-t border-border text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
