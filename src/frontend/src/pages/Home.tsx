import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { SectionHeading } from "@/components/SectionHeading";
import { useAwards } from "@/hooks/useAwards";
import { useEvents } from "@/hooks/useEvents";
import { useGalleryByEvent } from "@/hooks/useGallery";
import { useProjects } from "@/hooks/useProjects";
import { useTeamMembers } from "@/hooks/useTeamMembers";
import type { Award, Event, GalleryPhoto, Project, TeamMember } from "@/types";
import {
  Award as AwardIcon,
  Briefcase,
  Calendar,
  ChevronDown,
  Crown,
  Images,
  Search,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Static fallback data ─────────────────────────────────────────────────────

const BOARD_FALLBACK = [
  {
    id: 1,
    name: "Rtr. Gugan Krithik R",
    position: "President",
    displayOrder: 1,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 2,
    name: "Rtr. Manikandan",
    position: "Secretary (Administration)",
    displayOrder: 2,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 3,
    name: "Rtr. Kabilesh",
    position: "Treasurer",
    displayOrder: 3,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 4,
    name: "Rtr. Priyanka",
    position: "Student Mentor",
    displayOrder: 4,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 5,
    name: "Dr. Chidhabaram",
    position: "Staff Coordinator",
    displayOrder: 5,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 6,
    name: "Rtr. PP Naren Krishanan",
    position: "Club Advisor",
    displayOrder: 6,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
  {
    id: 7,
    name: "Rtr. Kishore",
    position: "Charter President (2025–26)",
    displayOrder: 7,
    isCharterMember: true,
    bio: "",
    photo: undefined,
  },
  {
    id: 8,
    name: "Rtr. Abarnesh",
    position: "Editorial Board",
    displayOrder: 8,
    isCharterMember: false,
    bio: "",
    photo: undefined,
  },
] satisfies TeamMember[];

const PROJECTS_FALLBACK: Project[] = [
  {
    id: 1,
    title: "Community Health Drive",
    category: "Health",
    year: "2025",
    description:
      "Free health check-up camps for underprivileged communities across Coimbatore.",
    createdAt: 0n,
  },
  {
    id: 2,
    title: "Youth Leadership Summit",
    category: "Leadership",
    year: "2025",
    description:
      "Annual summit empowering young leaders with skills and vision for the future.",
    createdAt: 0n,
  },
  {
    id: 3,
    title: "Green Campus Initiative",
    category: "Environment",
    year: "2025",
    description:
      "Tree plantation and waste management drives across KGiSL campus.",
    createdAt: 0n,
  },
  {
    id: 4,
    title: "Literacy Outreach",
    category: "Education",
    year: "2025",
    description:
      "Teaching digital literacy to rural school children in partnership with local NGOs.",
    createdAt: 0n,
  },
  {
    id: 5,
    title: "Blood Donation Camp",
    category: "Health",
    year: "2025",
    description:
      "Coordinating with hospitals to organize large-scale blood donation drives.",
    createdAt: 0n,
  },
  {
    id: 6,
    title: "Skill Development Workshop",
    category: "Vocational",
    year: "2026",
    description:
      "Empowering youth with industry-ready skills through hands-on workshops.",
    createdAt: 0n,
  },
  {
    id: 7,
    title: "Environmental Awareness Campaign",
    category: "Environment",
    year: "2026",
    description:
      "Spreading awareness on sustainability and eco-friendly practices campus-wide.",
    createdAt: 0n,
  },
  {
    id: 8,
    title: "Professional Mentorship Program",
    category: "Leadership",
    year: "2026",
    description:
      "Connecting students with industry mentors for career and personal growth.",
    createdAt: 0n,
  },
];

const EVENTS_FALLBACK: Event[] = [
  {
    id: 1,
    title: "Club Installation Ceremony",
    date: "June 2025",
    description:
      "Grand installation event marking the charter year launch of Rotaract Club of KGiSL IT.",
    createdAt: 0n,
  },
  {
    id: 2,
    title: "AURA Launch — RY 2026-27",
    date: "July 2026",
    description:
      "Official launch of the AURA theme: Awaken, Unite, Reignite, Achieve for the new Rotary Year.",
    createdAt: 0n,
  },
  {
    id: 3,
    title: "District 3206 Assembly",
    date: "August 2026",
    description:
      "Participating in the annual Rotaract District 3206 assembly with clubs across the region.",
    createdAt: 0n,
  },
];

const AWARDS_FALLBACK: Award[] = [
  {
    id: 1,
    title: "Editorial Board Recognition",
    recipientName: "Rtr. Abarnesh",
    description:
      "Badge of Excellence awarded by Charter DRR Rtr. MPHF Gogul in recognition of outstanding contributions.",
    year: "2025",
    createdAt: 0n,
  },
  {
    id: 2,
    title: "Outstanding New Club",
    recipientName: "Rotaract Club of KGiSL IT",
    description:
      "Recognized by Rotaract District 3206 for outstanding debut year performance with 20+ projects.",
    year: "2025",
    createdAt: 0n,
  },
  {
    id: 3,
    title: "Best Service Project",
    recipientName: "Club Collective",
    description:
      "Awarded for 20+ impactful community service projects completed during the charter year.",
    year: "2025",
    createdAt: 0n,
  },
];

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, oklch(0.22 0.02 0) 0%, oklch(0.11 0.02 0) 65%)",
      }}
    >
      {/* Hero background image */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "url(/assets/generated/rotaract-hero.dim_1400x700.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Gold shimmer overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,oklch(0.73_0.25_107/0.10)_0%,transparent_70%)] pointer-events-none" />
      {/* Decorative rings */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="w-[700px] h-[700px] rounded-full border border-primary/8 opacity-40" />
        <div className="absolute w-[500px] h-[500px] rounded-full border border-primary/10 opacity-35" />
        <div className="absolute w-[300px] h-[300px] rounded-full border border-primary/15 opacity-25" />
        <div className="absolute w-[150px] h-[150px] rounded-full border border-primary/20 opacity-20" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="inline-block text-[11px] font-body font-semibold tracking-[0.3em] uppercase text-primary border border-primary/40 px-5 py-2 rounded-sm bg-primary/5">
            Rotary Year 2026–2027 · District 3206
          </span>
        </motion.div>

        {/* Club name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body text-sm text-muted-foreground tracking-widest uppercase mb-3"
        >
          Rotaract Club of KGiSL Institute of Technology
        </motion.p>

        {/* AURA title */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-foreground leading-none tracking-tight mb-4"
        >
          AURA
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-display text-2xl sm:text-3xl md:text-4xl text-primary leading-snug mb-6"
        >
          Awaken, Unite, Reignite, Achieve.
        </motion.p>

        {/* Core tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-4 italic"
        >
          "Awaken the Power. Unite the People. Reignite the Passion. Achieve the
          Legacy."
        </motion.p>

        {/* Presidential banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="inline-flex items-center gap-2 text-primary/80 text-xs font-body border border-primary/20 rounded-sm px-4 py-1.5 mb-10 bg-primary/5"
        >
          <Crown size={12} className="text-primary" />
          <span>2026–2027 · President: Rtr. Gugan Krithik R</span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <GoldButton
            variant="hero"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="hero-cta"
          >
            Explore Our Story
          </GoldButton>
          <GoldButton
            variant="outline"
            size="lg"
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </GoldButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
        >
          {[
            { val: "40+", label: "Active Members" },
            { val: "20+", label: "Projects" },
            { val: "2025", label: "Charter Year" },
            { val: "D-3206", label: "District" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
              className="text-center"
            >
              <p className="font-display font-bold text-3xl text-primary leading-none">
                {stat.val}
              </p>
              <p className="text-xs text-muted-foreground mt-1 font-body tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() =>
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary animate-bounce cursor-pointer"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-muted/20">
      <div className="container max-w-7xl mx-auto px-4">
        <SectionHeading
          label="About the Club"
          title="Rotaract Club of KGiSL IT"
          subtitle="A dynamic, student-led service organization chartered in 2025 under Rotaract District 3206, sponsored by the Rotary Club of Coimbatore Elite."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
          {[
            {
              icon: Users,
              val: "40+",
              label: "Active Members",
              desc: "Passionate young leaders committed to community service",
            },
            {
              icon: Briefcase,
              val: "20+",
              label: "Projects Completed",
              desc: "In our very first year — a record for a new club",
            },
            {
              icon: Star,
              val: "2025",
              label: "Charter Year",
              desc: "One of the youngest clubs in Rotaract District 3206",
            },
            {
              icon: AwardIcon,
              val: "D-3206",
              label: "Our District",
              desc: "Sponsored by Rotary Club of Coimbatore Elite",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <GoldCard variant="highlight" className="h-full text-center">
                <div className="p-3 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto mb-3">
                  <item.icon size={22} className="text-primary" />
                </div>
                <p className="font-display font-bold text-3xl text-primary mb-1">
                  {item.val}
                </p>
                <p className="font-display font-semibold text-foreground text-sm mb-2">
                  {item.label}
                </p>
                <p className="text-xs text-muted-foreground font-body leading-relaxed">
                  {item.desc}
                </p>
              </GoldCard>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 max-w-3xl mx-auto"
        >
          <GoldCard variant="featured" className="text-center">
            <p className="font-body text-muted-foreground leading-relaxed text-base">
              We are committed to developing leadership skills, serving our
              community, and fostering international understanding among young
              people. Our projects span health, education, environment, and
              vocational training — making a lasting impact in and around
              Coimbatore.
            </p>
            <div className="mt-6 pt-6 border-t border-primary/20 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-muted-foreground font-body">
              <div>
                <span className="text-primary font-semibold">Chartered:</span>{" "}
                2025
              </div>
              <div>
                <span className="text-primary font-semibold">District:</span>{" "}
                Rotaract 3206
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-primary font-semibold">Sponsor:</span>{" "}
                Rotary Club of Coimbatore Elite
              </div>
            </div>
          </GoldCard>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────

const ALL_CATEGORIES = [
  "All",
  "Health",
  "Education",
  "Environment",
  "Leadership",
  "Vocational",
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
    >
      <GoldCard
        variant="highlight"
        padding="none"
        className="h-full flex flex-col overflow-hidden"
      >
        {project.posterImage ? (
          <img
            src={project.posterImage.getDirectURL()}
            alt={project.title}
            className="w-full h-44 object-cover"
          />
        ) : (
          <div
            className="w-full h-44 flex items-center justify-center border-b border-primary/20"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.18 0.02 0) 0%, oklch(0.22 0.04 107) 50%, oklch(0.15 0.01 0) 100%)",
            }}
          >
            <Briefcase size={32} className="text-primary/50" />
          </div>
        )}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="text-xs font-body font-medium text-primary border border-primary/30 px-2 py-0.5 rounded-sm bg-primary/5">
              {project.category}
            </span>
            <span className="text-xs text-muted-foreground ml-auto font-body">
              {project.year}
            </span>
          </div>
          <h3 className="font-display font-semibold text-foreground mb-2 leading-snug">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground font-body leading-relaxed flex-1">
            {project.description}
          </p>
        </div>
      </GoldCard>
    </motion.div>
  );
}

function ProjectsSection() {
  const { data: projects, isLoading } = useProjects();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const source = projects && projects.length > 0 ? projects : PROJECTS_FALLBACK;
  const filtered = source.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      (search === "" ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())),
  );
  const displayed = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <SectionHeading
          label="Our Work"
          title="Projects & Service Records"
          subtitle="From community health drives to youth empowerment, our projects reflect the spirit of service above self."
        />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 mt-2">
          <div className="relative flex-1 max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              id="project-search"
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-card border border-primary/30 rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body transition-colors"
              data-ocid="project-search"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`text-xs px-3 py-1.5 rounded-sm font-body font-medium transition-smooth border ${filter === cat ? "bg-primary text-primary-foreground border-primary" : "border-primary/30 text-muted-foreground hover:border-primary hover:text-primary"}`}
                data-ocid={`filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16" data-ocid="projects-empty">
            <Briefcase size={40} className="text-primary/30 mx-auto mb-3" />
            <p className="font-display font-semibold text-foreground mb-1">
              No projects found
            </p>
            <p className="text-sm text-muted-foreground font-body">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="projects-grid"
            >
              {displayed.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </div>
            {filtered.length > 6 && (
              <div className="flex justify-center mt-10">
                <GoldButton
                  variant="outline"
                  onClick={() => setShowAll((s) => !s)}
                  data-ocid="projects-toggle"
                >
                  {showAll
                    ? "Show Less"
                    : `View All ${filtered.length} Projects`}
                </GoldButton>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

// ─── Leadership Section ───────────────────────────────────────────────────────

function MemberCard({ member, index }: { member: TeamMember; index: number }) {
  const isPresident = member.displayOrder === 1;
  const isCharter =
    member.isCharterMember || member.position.toLowerCase().includes("charter");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
    >
      <GoldCard
        variant={isPresident ? "featured" : "dark"}
        padding="sm"
        className="text-center h-full relative"
      >
        {isPresident && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-body font-bold px-2 py-0.5 rounded-full shadow-elevated">
              <Crown size={10} /> 2026–27
            </span>
          </div>
        )}
        <div className={`mt-${isPresident ? "3" : "0"}`}>
          {member.photo ? (
            <img
              src={member.photo.getDirectURL()}
              alt={member.name}
              className={`rounded-full object-cover mx-auto mb-3 border-2 ${isPresident ? "w-20 h-20 border-primary" : "w-16 h-16 border-primary/40"}`}
            />
          ) : (
            <div
              className={`rounded-full bg-primary/10 border-2 flex items-center justify-center mx-auto mb-3 ${isPresident ? "w-20 h-20 border-primary" : "w-16 h-16 border-primary/40"}`}
            >
              <span
                className={`font-display font-bold text-primary ${isPresident ? "text-2xl" : "text-lg"}`}
              >
                {member.name.split(" ").pop()?.charAt(0) ??
                  member.name.charAt(0)}
              </span>
            </div>
          )}
        </div>
        <p className="font-display font-semibold text-foreground text-sm leading-snug min-w-0 break-words">
          {member.name}
        </p>
        <p className="text-xs text-primary font-body mt-1 leading-snug">
          {member.position}
        </p>
        {isCharter && !isPresident && (
          <span className="inline-block text-[10px] text-primary/70 border border-primary/25 px-2 py-0.5 rounded-sm mt-2 font-body bg-primary/5">
            Charter President
          </span>
        )}
      </GoldCard>
    </motion.div>
  );
}

function LeadershipSection() {
  const { data: members, isLoading } = useTeamMembers();
  const display =
    members && members.length > 0
      ? [...members].sort((a, b) => a.displayOrder - b.displayOrder)
      : BOARD_FALLBACK;

  return (
    <section id="leadership" className="py-24 bg-muted/20">
      <div className="container max-w-7xl mx-auto px-4">
        <SectionHeading
          label="Leadership Team"
          title="Board of Directors 2026–2027"
          subtitle="Meet the dedicated leaders driving the AURA vision forward for Rotary Year 2026–2027."
        />
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 pt-4"
            data-ocid="team-grid"
          >
            {display.map((m, i) => (
              <MemberCard key={m.id} member={m} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Events & Gallery Section ─────────────────────────────────────────────────

function EventGallery({ eventId }: { eventId: number }) {
  const { data: photos, isLoading } = useGalleryByEvent(eventId);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);

  if (isLoading)
    return (
      <div className="py-4 flex justify-center">
        <LoadingSpinner />
      </div>
    );
  if (!photos || photos.length === 0)
    return (
      <p className="text-xs text-muted-foreground font-body py-3 text-center">
        No gallery photos yet for this event.
      </p>
    );

  return (
    <>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-3">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setLightbox(photo)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="aspect-square overflow-hidden rounded-sm border border-primary/20 hover:border-primary transition-smooth cursor-pointer"
            aria-label={photo.caption || "Gallery photo"}
            data-ocid={`gallery-thumb-${photo.id}`}
          >
            <img
              src={photo.image.getDirectURL()}
              alt={photo.caption}
              className="w-full h-full object-cover"
            />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/95 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            data-ocid="lightbox-overlay"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="absolute -top-10 right-0 text-foreground hover:text-primary transition-colors"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>
              <img
                src={lightbox.image.getDirectURL()}
                alt={lightbox.caption}
                className="w-full max-h-[80vh] object-contain rounded-lg border border-primary/30"
              />
              {lightbox.caption && (
                <p className="mt-3 text-center text-sm text-muted-foreground font-body">
                  {lightbox.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function EventCard({ event, index }: { event: Event; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GoldCard variant="highlight" className="h-full flex flex-col">
        <div className="flex items-start gap-3 mb-3">
          <div className="p-2 rounded-full bg-primary/10 border border-primary/20 flex-shrink-0">
            <Calendar size={15} className="text-primary" />
          </div>
          <span className="text-xs font-body text-primary border border-primary/30 px-2 py-0.5 rounded-sm bg-primary/5">
            {event.date}
          </span>
        </div>
        <h3 className="font-display font-semibold text-foreground mb-2">
          {event.title}
        </h3>
        <p className="text-sm text-muted-foreground font-body leading-relaxed flex-1">
          {event.description}
        </p>
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-4 flex items-center gap-2 text-xs text-primary font-body font-medium hover:text-primary/80 transition-colors"
          data-ocid={`event-gallery-toggle-${event.id}`}
        >
          <Images size={14} />
          {expanded ? "Hide Gallery" : "View Gallery"}
          <ChevronDown
            size={12}
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <EventGallery eventId={event.id} />
            </motion.div>
          )}
        </AnimatePresence>
      </GoldCard>
    </motion.div>
  );
}

function EventsSection() {
  const { data: events, isLoading } = useEvents();
  const display = events && events.length > 0 ? events : EVENTS_FALLBACK;

  return (
    <section id="events" className="py-24 bg-background">
      <div className="container max-w-7xl mx-auto px-4">
        <SectionHeading
          label="Events"
          title="Events & Gallery"
          subtitle="From installation ceremonies to district assemblies — celebrating our moments of impact."
        />
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            data-ocid="events-grid"
          >
            {display.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Achievements Section ─────────────────────────────────────────────────────

function AchievementsSection() {
  const { data: awards, isLoading } = useAwards();
  const display = awards && awards.length > 0 ? awards : AWARDS_FALLBACK;

  return (
    <section id="achievements" className="py-24 bg-muted/20">
      <div className="container max-w-7xl mx-auto px-4">
        <SectionHeading
          label="Recognition"
          title="Achievements & Awards"
          centered
          subtitle="In our very first year, our club has already earned recognition for excellence in service and leadership."
        />
        {isLoading ? (
          <div className="flex justify-center py-16">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            data-ocid="awards-grid"
          >
            {display.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <GoldCard
                  variant="featured"
                  className="text-center h-full flex flex-col items-center"
                >
                  {award.badgeImage ? (
                    <img
                      src={award.badgeImage.getDirectURL()}
                      alt={award.title}
                      className="w-20 h-20 object-contain mx-auto mb-4 rounded-full border-2 border-primary/40"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-4">
                      <AwardIcon size={28} className="text-primary" />
                    </div>
                  )}
                  <h3 className="font-display font-semibold text-foreground mb-1 leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-xs font-body text-primary mb-3 font-semibold">
                    {award.recipientName}
                  </p>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed flex-1">
                    {award.description}
                  </p>
                  <span className="inline-block mt-4 text-[11px] text-primary/60 border border-primary/20 px-2.5 py-0.5 rounded-sm font-body">
                    {award.year}
                  </span>
                </GoldCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Page export ──────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <LeadershipSection />
      <EventsSection />
      <AchievementsSection />
    </>
  );
}
