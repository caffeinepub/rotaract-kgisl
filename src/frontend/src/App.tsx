import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Toaster } from "@/components/ui/sonner";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import type React from "react";

// Lazy-load pages
const HomePage = lazy(() => import("@/pages/Home"));
const AdminDashboard = lazy(() => import("@/pages/admin/Dashboard"));
const AdminProjects = lazy(() => import("@/pages/admin/Projects"));
const AdminEvents = lazy(() => import("@/pages/admin/Events"));
const AdminGallery = lazy(() => import("@/pages/admin/Gallery"));
const AdminTeam = lazy(() => import("@/pages/admin/Team"));
const AdminAwards = lazy(() => import("@/pages/admin/Awards"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" label="Loading..." />
    </div>
  );
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { loginStatus, identity, login } = useInternetIdentity();
  if (loginStatus === "initializing" || loginStatus === "logging-in") {
    return <PageLoader />;
  }
  if (!identity) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/40 flex items-center justify-center mx-auto mb-4">
            <span className="font-display font-bold text-primary text-2xl">
              🔒
            </span>
          </div>
          <h2 className="font-display font-bold text-foreground text-2xl mb-2">
            Admin Access
          </h2>
          <p className="text-muted-foreground font-body text-sm mb-6">
            Sign in with Internet Identity to access the admin panel.
          </p>
          <button
            type="button"
            onClick={login}
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-display font-semibold px-6 py-3 rounded-md hover:bg-primary/90 transition-smooth"
            data-ocid="admin-login-btn"
          >
            Sign In with Internet Identity
          </button>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Public routes with Layout
const publicLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "public-layout",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => publicLayout,
  path: "/",
  component: HomePage,
});

// Admin routes with Layout (no footer for admin)
const adminLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  component: () => (
    <AdminGuard>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Layout>
    </AdminGuard>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin",
  component: AdminDashboard,
});

const adminProjectsRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin/projects",
  component: AdminProjects,
});

const adminEventsRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin/events",
  component: AdminEvents,
});

const adminGalleryRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin/gallery",
  component: AdminGallery,
});

const adminTeamRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin/team",
  component: AdminTeam,
});

const adminAwardsRoute = createRoute({
  getParentRoute: () => adminLayout,
  path: "/admin/awards",
  component: AdminAwards,
});

const routeTree = rootRoute.addChildren([
  publicLayout.addChildren([homeRoute]),
  adminLayout.addChildren([
    adminRoute,
    adminProjectsRoute,
    adminEventsRoute,
    adminGalleryRoute,
    adminTeamRoute,
    adminAwardsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}
