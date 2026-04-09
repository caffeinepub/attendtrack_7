import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { PageLoader } from "./components/LoadingSpinner";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import LoginPage from "./pages/LoginPage";

// Lazy-loaded pages
const EmployeeDashboard = lazy(() => import("./pages/EmployeeDashboard"));
const ManagerDashboard = lazy(() => import("./pages/ManagerDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const MyAttendancePage = lazy(() => import("./pages/MyAttendancePage"));
const LeaveRequestsPage = lazy(() => import("./pages/LeaveRequestsPage"));
const ManagerLeavePage = lazy(() => import("./pages/ManagerLeavePage"));
const TeamOverviewPage = lazy(() => import("./pages/TeamOverviewPage"));
const EmployeesPage = lazy(() => import("./pages/EmployeesPage"));
const DepartmentsPage = lazy(() => import("./pages/DepartmentsPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));

// Root layout wrapper
function RootLayout() {
  return <Outlet />;
}

// Auth guard: redirect to /login if not authenticated
function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <PageLoader />;
  if (!isAuthenticated) {
    window.location.href = "/login";
    return null;
  }
  return <>{children}</>;
}

function WithLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <Layout>
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
      </Layout>
    </AuthGuard>
  );
}

// Route definitions
const rootRoute = createRootRoute({ component: RootLayout });

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
});

const employeeDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employee/dashboard",
  component: () => (
    <WithLayout>
      <EmployeeDashboard />
    </WithLayout>
  ),
});

const employeeAttendanceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employee/attendance",
  component: () => (
    <WithLayout>
      <MyAttendancePage />
    </WithLayout>
  ),
});

const employeeLeaveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employee/leave",
  component: () => (
    <WithLayout>
      <LeaveRequestsPage />
    </WithLayout>
  ),
});

const managerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/manager/dashboard",
  component: () => (
    <WithLayout>
      <ManagerDashboard />
    </WithLayout>
  ),
});

const managerLeaveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/manager/leave",
  component: () => (
    <WithLayout>
      <ManagerLeavePage />
    </WithLayout>
  ),
});

const managerTeamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/manager/team",
  component: () => (
    <WithLayout>
      <TeamOverviewPage />
    </WithLayout>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/dashboard",
  component: () => (
    <WithLayout>
      <AdminDashboard />
    </WithLayout>
  ),
});

const adminEmployeesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/employees",
  component: () => (
    <WithLayout>
      <EmployeesPage />
    </WithLayout>
  ),
});

const adminDepartmentsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/departments",
  component: () => (
    <WithLayout>
      <DepartmentsPage />
    </WithLayout>
  ),
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: () => (
    <WithLayout>
      <ReportsPage />
    </WithLayout>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  employeeDashboardRoute,
  employeeAttendanceRoute,
  employeeLeaveRoute,
  managerDashboardRoute,
  managerLeaveRoute,
  managerTeamRoute,
  adminDashboardRoute,
  adminEmployeesRoute,
  adminDepartmentsRoute,
  reportsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
    </AuthProvider>
  );
}
