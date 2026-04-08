import { c as createLucideIcon, j as jsxRuntimeExports, L as LoadingSpinner, b as useInternetIdentity, d as Link } from "./index-Dq2lhLTs.js";
import { u as useProjects, b as useEvents, t as useGallery, a as useTeamMembers, c as useAwards, S as Star, C as Calendar, U as Users, G as GoldCard, A as Award } from "./useTeamMembers-D6iB4MU5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Projects", href: "/admin/projects", icon: Star },
  { label: "Events", href: "/admin/events", icon: Calendar },
  { label: "Gallery", href: "/admin/gallery", icon: Image },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Awards", href: "/admin/awards", icon: Trophy }
];
function AdminSidebar({ active }) {
  const { clear } = useInternetIdentity();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-56 shrink-0 min-h-full bg-card border-r border-primary/30 flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 border-b border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-xs", children: "R" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-xs leading-tight truncate", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-[10px] text-muted-foreground leading-tight", children: "Rotaract KGiSL" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "nav",
      {
        className: "flex-1 p-3 flex flex-col gap-0.5",
        "aria-label": "Admin navigation",
        children: adminNav.map(({ label, href, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: href,
            className: `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-body transition-smooth ${active === href ? "bg-primary text-primary-foreground font-semibold" : "text-muted-foreground hover:text-primary hover:bg-primary/10"}`,
            "data-ocid": `admin-nav-${label.toLowerCase()}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15 }),
              label
            ]
          },
          href
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t border-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => clear(),
        className: "w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-body text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
        "data-ocid": "admin-logout-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 15 }),
          "Sign Out"
        ]
      }
    ) })
  ] });
}
function AdminLayout({
  active,
  title,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-[calc(100vh-4rem)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdminSidebar, { active }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0 bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-5 border-b border-primary/20 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-xl", children: title }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-6", children })
    ] })
  ] });
}
function StatCard({
  label,
  value,
  icon: Icon,
  href
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    GoldCard,
    {
      variant: "highlight",
      padding: "md",
      className: "flex items-center gap-4 cursor-pointer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-full bg-primary/10 border border-primary/30 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-2xl leading-none", children: value ?? "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mt-1", children: label })
        ] })
      ]
    }
  ) });
}
function AdminDashboard() {
  const { data: projects, isLoading: pLoad } = useProjects();
  const { data: events, isLoading: eLoad } = useEvents();
  const { data: gallery, isLoading: gLoad } = useGallery();
  const { data: team, isLoading: tLoad } = useTeamMembers();
  const { data: awards, isLoading: aLoad } = useAwards();
  const isLoading = pLoad || eLoad || gLoad || tLoad || aLoad;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { active: "/admin", title: "Dashboard", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-48", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading stats..." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-xs mb-3 uppercase tracking-widest font-semibold", children: "Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-2 lg:grid-cols-5 gap-4",
          "data-ocid": "dashboard-stats",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Projects",
                value: projects == null ? void 0 : projects.length,
                icon: Star,
                href: "/admin/projects"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Events",
                value: events == null ? void 0 : events.length,
                icon: Calendar,
                href: "/admin/events"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Photos",
                value: gallery == null ? void 0 : gallery.length,
                icon: Image,
                href: "/admin/gallery"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Team Members",
                value: team == null ? void 0 : team.length,
                icon: Users,
                href: "/admin/team"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Awards",
                value: awards == null ? void 0 : awards.length,
                icon: Trophy,
                href: "/admin/awards"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GoldCard, { variant: "featured", padding: "md", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-full bg-primary/20 border border-primary/40 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 22, className: "text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-base mb-1", children: "AURA 2026–2027" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground italic", children: '"Awaken the Power. Unite the People. Reignite the Passion. Achieve the Legacy."' }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-primary mt-2", children: "Rotaract Club of KGiSL Institute of Technology · District 3206" })
      ] })
    ] }) })
  ] }) });
}
const Dashboard = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  AdminLayout,
  AdminSidebar,
  default: AdminDashboard
}, Symbol.toStringTag, { value: "Module" }));
export {
  AdminLayout as A,
  Dashboard as D,
  Image as I,
  Trophy as T
};
