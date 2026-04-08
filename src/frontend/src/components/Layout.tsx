import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";
import type React from "react";
import { SiInstagram } from "react-icons/si";

const INSTAGRAM_URL = "https://www.instagram.com/rotaract_kgisl";
const LINKEDIN_URL = "https://www.linkedin.com/company/rotaract-kgisl";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Leadership", href: "/#leadership" },
  { label: "Projects", href: "/#projects" },
  { label: "Events", href: "/#events" },
  { label: "Achievements", href: "/#achievements" },
];

function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="text-primary hover:text-primary/80 transition-smooth hover:scale-110"
      >
        <SiInstagram size={20} />
      </a>
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="text-primary hover:text-primary/80 transition-smooth hover:scale-110"
      >
        <Linkedin size={20} />
      </a>
    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouterState();
  const isAdmin = router.location.pathname.startsWith("/admin");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-primary/30 shadow-elevated"
      data-ocid="nav"
    >
      <div className="container max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full border-2 border-primary flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-smooth">
            <span className="font-display font-bold text-primary text-sm">
              R
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="font-display font-bold text-foreground text-sm leading-tight">
              Rotaract Club
            </p>
            <p className="font-body text-xs text-muted-foreground leading-tight">
              KGiSL Institute of Technology
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-body text-muted-foreground hover:text-primary transition-smooth relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
            </a>
          ))}
        </nav>

        {/* Right side: social + admin */}
        <div className="flex items-center gap-4">
          <SocialLinks className="hidden sm:flex" />
          {!isAdmin && (
            <Link
              to="/admin"
              className="hidden md:flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-primary transition-smooth border border-primary/20 hover:border-primary/60 px-3 py-1.5 rounded-sm"
              data-ocid="admin-link"
            >
              <Shield size={13} />
              Admin
            </Link>
          )}
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-foreground hover:text-primary transition-smooth p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-primary/20 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-body text-muted-foreground hover:text-primary transition-smooth py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-4 pt-2 border-t border-primary/10">
            <SocialLinks />
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-primary transition-smooth"
            >
              <Shield size={13} />
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="bg-card border-t border-primary/30 mt-auto"
      data-ocid="footer"
    >
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Club Info */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-full border border-primary flex items-center justify-center bg-primary/10">
                <span className="font-display font-bold text-primary text-xs">
                  R
                </span>
              </div>
              <span className="font-display font-semibold text-foreground text-sm">
                Rotaract Club
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-body leading-relaxed">
              KGiSL Institute of Technology
              <br />
              Rotary District 3206
              <br />
              Rotary Year 2026–2027
            </p>
          </div>

          {/* Mission */}
          <div>
            <h4 className="font-display font-semibold text-primary text-sm mb-3 uppercase tracking-wider">
              AURA 2026–2027
            </h4>
            <p className="text-xs text-muted-foreground font-body leading-relaxed italic">
              "Awaken the Power. Unite the People.
              <br />
              Reignite the Passion. Achieve the Legacy."
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-semibold text-primary text-sm mb-3 uppercase tracking-wider">
              Connect
            </h4>
            <div className="flex flex-col gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-smooth"
              >
                <SiInstagram size={14} className="text-primary" />
                @rotaract_kgisl
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-smooth"
              >
                <Linkedin size={14} className="text-primary" />
                Rotaract KGiSL
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-primary/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-body">
            © {year} Rotaract Club of KGiSL Institute of Technology. All rights
            reserved.
          </p>
          <p className="text-xs text-muted-foreground font-body">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  children: React.ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
}

export function Layout({ children, hideHeader, hideFooter }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {!hideHeader && <Header />}
      <main className={cn("flex-1 flex flex-col", !hideHeader && "pt-16")}>
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
