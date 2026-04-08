import { GoldCard } from "@/components/GoldCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useAwards } from "@/hooks/useAwards";
import { useEvents } from "@/hooks/useEvents";
import { useGallery } from "@/hooks/useGallery";
import { useProjects } from "@/hooks/useProjects";
import { useTeamMembers } from "@/hooks/useTeamMembers";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Award,
  Calendar,
  Image,
  LayoutDashboard,
  LogOut,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import type React from "react";

const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: Star },
  { label: "Events", href: "/admin/events", icon: Calendar },
  { label: "Gallery", href: "/admin/gallery", icon: Image },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Awards", href: "/admin/awards", icon: Trophy },
];

export function AdminSidebar({ active }: { active: string }) {
  const { clear } = useInternetIdentity();
  return (
    <aside className="w-56 shrink-0 min-h-full bg-card border-r border-primary/30 flex flex-col">
      <div className="p-5 border-b border-primary/20">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center shrink-0">
            <span className="font-display font-bold text-primary text-xs">
              R
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-foreground text-xs leading-tight truncate">
              Admin Panel
            </p>
            <p className="font-body text-[10px] text-muted-foreground leading-tight">
              Rotaract KGiSL
            </p>
          </div>
        </div>
      </div>
      <nav
        className="flex-1 p-3 flex flex-col gap-0.5"
        aria-label="Admin navigation"
      >
        {adminNav.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            to={href}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-body transition-smooth ${
              active === href
                ? "bg-primary text-primary-foreground font-semibold"
                : "text-muted-foreground hover:text-primary hover:bg-primary/10"
            }`}
            data-ocid={`admin-nav-${label.toLowerCase()}`}
          >
            <Icon size={15} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-primary/20">
        <button
          type="button"
          onClick={() => clear()}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
          data-ocid="admin-logout-btn"
        >
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

export function AdminLayout({
  active,
  title,
  children,
}: {
  active: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AdminSidebar active={active} />
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        <div className="px-6 py-5 border-b border-primary/20 bg-card">
          <h1 className="font-display font-bold text-foreground text-xl">
            {title}
          </h1>
        </div>
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  href,
}: {
  label: string;
  value: number | undefined;
  icon: React.ElementType;
  href: string;
}) {
  return (
    <Link to={href}>
      <GoldCard
        variant="highlight"
        padding="md"
        className="flex items-center gap-4 cursor-pointer"
      >
        <div className="p-2.5 rounded-full bg-primary/10 border border-primary/30 shrink-0">
          <Icon size={20} className="text-primary" />
        </div>
        <div>
          <p className="font-display font-bold text-foreground text-2xl leading-none">
            {value ?? "—"}
          </p>
          <p className="font-body text-xs text-muted-foreground mt-1">
            {label}
          </p>
        </div>
      </GoldCard>
    </Link>
  );
}

export default function AdminDashboard() {
  const { data: projects, isLoading: pLoad } = useProjects();
  const { data: events, isLoading: eLoad } = useEvents();
  const { data: gallery, isLoading: gLoad } = useGallery();
  const { data: team, isLoading: tLoad } = useTeamMembers();
  const { data: awards, isLoading: aLoad } = useAwards();
  const isLoading = pLoad || eLoad || gLoad || tLoad || aLoad;

  return (
    <AdminLayout active="/admin" title="Dashboard">
      {isLoading ? (
        <div className="flex items-center justify-center h-48">
          <LoadingSpinner size="lg" label="Loading stats..." />
        </div>
      ) : (
        <div className="space-y-8">
          <div>
            <p className="font-body text-muted-foreground text-xs mb-3 uppercase tracking-widest font-semibold">
              Overview
            </p>
            <div
              className="grid grid-cols-2 lg:grid-cols-5 gap-4"
              data-ocid="dashboard-stats"
            >
              <StatCard
                label="Projects"
                value={projects?.length}
                icon={Star}
                href="/admin/projects"
              />
              <StatCard
                label="Events"
                value={events?.length}
                icon={Calendar}
                href="/admin/events"
              />
              <StatCard
                label="Photos"
                value={gallery?.length}
                icon={Image}
                href="/admin/gallery"
              />
              <StatCard
                label="Team Members"
                value={team?.length}
                icon={Users}
                href="/admin/team"
              />
              <StatCard
                label="Awards"
                value={awards?.length}
                icon={Trophy}
                href="/admin/awards"
              />
            </div>
          </div>

          <GoldCard variant="featured" padding="md">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-full bg-primary/20 border border-primary/40 shrink-0">
                <Award size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-base mb-1">
                  AURA 2026–2027
                </h3>
                <p className="font-body text-sm text-muted-foreground italic">
                  "Awaken the Power. Unite the People. Reignite the Passion.
                  Achieve the Legacy."
                </p>
                <p className="font-body text-xs text-primary mt-2">
                  Rotaract Club of KGiSL Institute of Technology · District 3206
                </p>
              </div>
            </div>
          </GoldCard>
        </div>
      )}
    </AdminLayout>
  );
}
