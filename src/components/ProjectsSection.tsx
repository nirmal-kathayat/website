import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* Projects as a pinned horizontal scroller (reference: "Clear results" section):
   a dark stage with a centred heading, then a light panel that pins while the
   page scrolls and slides its project slides sideways. A blurred backdrop moves
   at 0.35× for depth, a green bar tracks progress, and the active slide's tag
   fills in while its callouts draw. Mobile / reduced motion: native swipe. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;
const PARALLAX = 0.35;

type Callout = { label: string; sub: string; top: string };
type Project = {
  title: string;
  tag: string;
  period: string;
  description: string;
  tech: string[];
  link?: string;
  image?: string;
  callouts: Callout[];
};

const projects: Project[] = [
  {
    title: "BusSewa — Ticketing & CRM",
    tag: "Featured",
    period: "June 2025 – Present",
    description:
      "Production booking and CRM backend for Nepal's real-time bus ticketing platform: concurrent seat reservation, eSewa payment flows with idempotent callbacks, queue-driven refunds, and service analytics used by operations leadership.",
    tech: ["Laravel", "MySQL", "Redis", "Vue.js", "eSewa"],
    link: "https://bussewa.com",
    image: "/projects/bussewa.jpg",
    callouts: [
      { label: "Seat locks", sub: "Redis TTL holds", top: "38%" },
      { label: "eSewa payments", sub: "Idempotent callbacks", top: "66%" },
    ],
  },
  {
    title: "Hamtos Computers",
    tag: "E-commerce",
    period: "Completed",
    description:
      "Responsive React storefront for a Dubai-based IT hardware distributor (Huawei, MikroTik, Ubiquiti, D-Link). Dynamic listing, filtering, and search against REST APIs — cut initial page load from 3.2s to 1.8s with lazy loading and leaner state.",
    tech: ["React.js", "JavaScript", "REST API", "HTML5", "CSS3"],
    link: "https://hamtos.com",
    image: "/projects/hamtos.jpg",
    callouts: [
      { label: "3.2s → 1.8s", sub: "Initial page load", top: "30%" },
      { label: "Search & filters", sub: "REST-powered listing", top: "62%" },
    ],
  },
  {
    title: "Nexuguru Enotes",
    tag: "E-learning",
    period: "May 2024 – Present",
    description:
      "E-learning platform backend and admin for study materials, courses, and entrance prep. Content lifecycle management with scoped permissions and nested multi-category schema so non-technical staff can publish without developers.",
    tech: ["Laravel", "MySQL", "Blade", "REST API"],
    link: "https://nexuguru.com/",
    image: "/projects/nexuguru.jpg",
    callouts: [
      { label: "Nested categories", sub: "Courses, notes, prep", top: "34%" },
      { label: "Scoped permissions", sub: "Staff publish on their own", top: "64%" },
    ],
  },
  {
    title: "Nepal Outdoor Expeditions",
    tag: "Travel",
    period: "July 2024 – Feb 2025",
    description:
      "End-to-end travel platform for a Nepal Tourism Board licensed operator: tour packages, booking inquiries, reviews, blog publishing, and admin workflow tracking.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://nepaloutdoorexpeditions.com/",
    image: "/projects/noe.jpg",
    callouts: [
      { label: "Tour packages", sub: "Search & booking inquiries", top: "40%" },
      { label: "Admin workflow", sub: "Reviews & blog publishing", top: "68%" },
    ],
  },
  {
    title: "Nippon Center",
    tag: "Consultancy",
    period: "Completed",
    description:
      "Web application for a Japanese consultancy in Nepal. Centralizes education, travel, and business services with booking, inquiries, and document management, exposing structured RESTful APIs for future integrations.",
    tech: ["Laravel", "PHP", "MySQL", "RESTful APIs"],
    link: "https://www.sswnipponcenter.com.np/",
    image: "/projects/nippon.jpg",
    callouts: [
      { label: "Bookings & documents", sub: "One place for services", top: "32%" },
      { label: "RESTful APIs", sub: "Ready for integrations", top: "64%" },
    ],
  },
  {
    title: "Hotel Management System",
    tag: "Operations",
    period: "Completed",
    description:
      "Full-stack Laravel application for hotel operations including room booking, table reservations, food ordering (KOT), authentication, and sales/purchase reports for day-to-day use by non-technical staff.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    callouts: [
      { label: "KOT ordering", sub: "Kitchen tickets in real time", top: "36%" },
      { label: "Sales reports", sub: "Daily sales & purchases", top: "66%" },
    ],
  },
];

/* ─── Mockups ─────────────────────────────────────────────────────────────── */

const HotelDashboard = () => (
  <div className="absolute inset-0 flex bg-[#f4f6fb] text-[#15243d]" aria-hidden>
    <div className="w-[18%] bg-[#122948] p-3 space-y-2">
      <div className="h-3 w-3/4 rounded bg-white/70 mb-4" />
      {["Rooms", "Tables", "KOT", "Reports", "Staff"].map((l, i) => (
        <div key={l} className={`rounded px-2 py-1.5 text-[9px] font-semibold ${i === 2 ? "bg-[#00dc78] text-[#0b1a2b]" : "text-white/70"}`}>{l}</div>
      ))}
    </div>
    <div className="flex-1 p-4 space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {[["Rooms booked", "24/30"], ["Open KOTs", "18"], ["Today's sales", "Rs 84k"]].map(([k, v]) => (
          <div key={k} className="rounded-lg bg-white p-2.5 shadow-sm">
            <p className="text-[8px] text-[#4a6478]">{k}</p>
            <p className="text-sm font-bold">{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-white p-3 shadow-sm h-[45%] flex items-end gap-1.5">
        {[40, 62, 48, 75, 58, 88, 70, 95, 66, 80].map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-[#83a6ea]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="rounded-lg bg-white p-2.5 shadow-sm space-y-1.5">
        {["Table 4 · Momo ×2", "Room 203 · Breakfast", "Table 9 · Thakali set"].map((r) => (
          <div key={r} className="flex justify-between text-[8px]">
            <span>{r}</span><span className="text-[#00a85a] font-semibold">Sent</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const BrowserMockup = ({ project, active }: { project: Project; active: boolean }) => (
  <motion.div
    animate={{ scale: active ? 1 : 0.96 }}
    transition={{ duration: 0.6, ease: POWER3_OUT }}
    className="relative w-full rounded-xl md:rounded-2xl bg-[#122948] p-1.5 md:p-2 shadow-[0_30px_60px_-24px_rgba(7,49,80,0.55)]"
  >
    <div className="flex items-center gap-1.5 px-2 pb-1.5 md:pb-2">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 flex-1 truncate rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white/60 font-mono">
        {project.link ? project.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "hotel-admin.local"}
      </span>
    </div>
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
      {project.image ? (
        <img src={project.image} alt={`${project.title} homepage`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
      ) : (
        <HotelDashboard />
      )}
    </div>
  </motion.div>
);

/* Callouts: a dot on the screen, a line, and a label — drawn when the slide is active */
const Callouts = ({ callouts, active }: { callouts: Callout[]; active: boolean }) => (
  <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
    {callouts.map((c, i) => (
      <div key={c.label} className="absolute left-[74%] right-0 flex items-center" style={{ top: c.top }}>
        <motion.span
          animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }}
          transition={{ duration: 0.35, delay: active ? 0.15 + i * 0.15 : 0 }}
          className="relative h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#00c2a8] bg-white/90"
        />
        <motion.span
          animate={{ scaleX: active ? 1 : 0 }}
          transition={{ duration: 0.5, ease: POWER3_OUT, delay: active ? 0.25 + i * 0.15 : 0 }}
          className="h-px w-[18%] shrink-0 origin-left bg-[#00c2a8]"
        />
        <motion.span
          animate={{ opacity: active ? 1 : 0, x: active ? 0 : -8 }}
          transition={{ duration: 0.4, delay: active ? 0.55 + i * 0.15 : 0 }}
          className="pl-3 leading-tight"
        >
          <span className="block font-bold text-foreground">{c.label}</span>
          <span className="block text-sm text-muted-foreground">{c.sub}</span>
        </motion.span>
      </div>
    ))}
  </div>
);

/* ─── One slide ───────────────────────────────────────────────────────────── */

const Slide = ({ project, active, index }: { project: Project; active: boolean; index: number }) => (
  <article
    aria-roledescription="slide"
    aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
    className="relative shrink-0 w-[86vw] sm:w-[78vw] lg:w-[min(1180px,84vw)] h-full grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.5fr)] gap-6 lg:gap-10 items-center snap-start"
  >
    {/* Copy */}
    <div className="order-2 lg:order-1">
      <span
        className={`inline-flex rounded-full px-4 py-1 text-[13px] font-semibold uppercase tracking-[0.08em] border-2 transition-colors duration-300 ${
          active ? "bg-[#00dc78] border-[#00dc78] text-[#0b1a2b]" : "border-[#00c2a8] text-[#00a88f]"
        }`}
      >
        {project.tag}
      </span>
      <h3 className="mt-3 text-[28px] md:text-[40px] xl:text-5xl font-extrabold leading-[1.02] tracking-[-0.02em]">
        {project.title}
      </h3>
      <p className="mt-2 font-mono text-xs text-muted-foreground">{project.period}</p>
      <p className="mt-3 text-[15px] md:text-base leading-relaxed text-muted-foreground line-clamp-5 lg:line-clamp-none">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">{t}</li>
        ))}
      </ul>
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 inline-flex items-center gap-1 font-bold border-b border-current pb-0.5 hover:text-[#00b865] transition-colors"
        >
          Visit live site
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ) : (
        <p className="mt-5 text-sm font-bold">Internal system · not public</p>
      )}
    </div>

    {/* Visual */}
    <div className="order-1 lg:order-2 relative">
      <div className="lg:w-[76%]">
        <BrowserMockup project={project} active={active} />
      </div>
      <Callouts callouts={project.callouts} active={active} />
    </div>
  </article>
);

/* ─── Section ──────────────────────────────────────────────────────────────── */

const ProjectsSection = () => {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const pinned = isDesktop && !reduce;

  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [progress, setProgress] = useState(0);
  const active = Math.min(projects.length - 1, Math.round(progress * (projects.length - 1)));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // How far the track has to travel sideways
  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    if (viewportRef.current) ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, [pinned]);

  // Pinned mode: vertical scroll through the tall wrapper drives the track
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });
  const x = useTransform(smooth, (p) => -p * distance);
  const backdropX = useTransform(smooth, (p) => -p * distance * PARALLAX);
  useMotionValueEvent(smooth, "change", (p) => pinned && setProgress(p));

  // Native mode: horizontal swipe drives the same progress bar
  const onNativeScroll = () => {
    const el = viewportRef.current;
    if (!el || pinned) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: POWER3_OUT } },
  };

  const panel = (
    <div className="relative w-full max-w-[1280px] mx-auto h-full rounded-[24px] md:rounded-[28px] bg-card text-card-foreground overflow-hidden shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
      {/* Blurred backdrop, slower than the slides */}
      <motion.div
        aria-hidden
        style={pinned ? { x: backdropX } : undefined}
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center gap-24 whitespace-nowrap pl-16 text-[18vw] font-black tracking-tighter text-foreground/[0.045] blur-[6px] select-none"
      >
        {projects.map((p) => <span key={p.title}>{p.title.split(" ")[0]}</span>)}
      </motion.div>

      <div
        ref={viewportRef}
        onScroll={onNativeScroll}
        className={`relative h-full ${pinned ? "overflow-hidden" : "overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}`}
      >
        <motion.div
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className="flex h-full w-max gap-8 lg:gap-16 px-5 md:px-8 lg:px-12 py-8 lg:py-10"
        >
          {projects.map((p, i) => (
            <Slide key={p.title} project={p} index={i} active={pinned ? i === active : true} />
          ))}
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-border/60" aria-hidden>
        <div className="h-full origin-left bg-[#00dc78]" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <p className="sr-only" aria-live="polite">Showing project {active + 1} of {projects.length}</p>
    </div>
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-[#122948] text-white">
      {/* Header */}
      <motion.header
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="px-5 md:px-10 pt-20 md:pt-28 pb-10 text-center"
      >
        <motion.p variants={item} className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8fb3f5]">
          Selected work
        </motion.p>
        <motion.h2
          id="projects-title"
          variants={item}
          className="mt-2 text-[34px] md:text-5xl font-extrabold leading-none tracking-[-0.02em]"
        >
          <span className="block">Projects that ship.</span>
          <span className="block">Real users, real traffic.</span>
        </motion.h2>
        <motion.p variants={item} className="mt-4 text-white/70 text-sm md:text-base">
          {pinned ? "Keep scrolling to move through them." : "Swipe to see more."}
        </motion.p>
      </motion.header>

      <div
        ref={outerRef}
        style={pinned ? { height: `calc(100vh + ${Math.round(distance * 0.85)}px)` } : undefined}
        className="relative px-4 md:px-10"
      >
        {pinned ? (
          <div className="sticky top-0 h-screen pt-[104px] pb-8 flex">{panel}</div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            variants={item}
          >
            {panel}
          </motion.div>
        )}
      </div>
      <div className="h-16 md:h-24" />
    </section>
  );
};

export default ProjectsSection;
