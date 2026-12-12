import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Star, Sun, Menu, X, ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

/* Pill header inspired by floating-glass navbars:
   transparent at the top → frosted dark pill once the page scrolls,
   green underline on hover/active, and an "Explore" mega-menu. */

const EASE = [0.22, 1, 0.36, 1] as const;

const navItems = [
  { label: "About",      href: "about" },
  { label: "Experience", href: "experience" },
  { label: "Projects",   href: "projects" },
  { label: "Skills",     href: "skills" },
  { label: "Contact",    href: "contact" },
];

const exploreCards = [
  { title: "About me",   text: "Who I am and how I work.",          cta: "Read more",        href: "about" },
  { title: "Experience", text: "Teams and products I've built for.", cta: "See timeline",     href: "experience" },
  { title: "Projects",   text: "Selected full-stack work.",          cta: "View projects",    href: "projects" },
  { title: "Skills",     text: "Frontend, backend and tooling.",     cta: "Explore stack",    href: "skills" },
];

const socials = [
  { label: "GitHub",   href: "https://github.com/nirmal-kathayat", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nirmal-kathayat-983899314/", icon: Linkedin },
  { label: "Email",    href: "mailto:nirmalkathayat977@gmail.com", icon: Mail },
];

/* ─── Theme toggle (star = dark, sun = light) ──────────────────────────────── */
const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme.id === "dark";

  return (
    <motion.button
      onClick={() => setTheme(isDark ? "white" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      whileTap={{ scale: 0.88 }}
      className="p-2 rounded-full opacity-90 hover:opacity-100 hover:text-[#00dc78] transition-colors duration-300"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme.id}
          initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex"
        >
          {isDark ? <Star className="w-4 h-4 fill-current" /> : <Sun className="w-4 h-4" />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

/* ─── Link with growing green underline ────────────────────────────────────── */
const NavLink = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    aria-current={active ? "location" : undefined}
    className="group relative py-1 text-sm font-medium transition-colors duration-300"
  >
    {label}
    <span
      aria-hidden
      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#00dc78] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  </button>
);

/* ─── Navbar ───────────────────────────────────────────────────────────────── */
const Navbar = () => {
  const [scrolled, setScrolled]    = useState(false);
  const [menuOpen, setMenuOpen]    = useState(false);
  const [activeSection, setActive] = useState<string>("");
  const headerRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navItems.forEach(({ href }) => {
      const el = document.getElementById(href);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(href); },
        { threshold: 0.35 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close the menu on Escape or a click outside the header
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  // Dark glass pill when scrolled or when the menu is open
  const solid = scrolled || menuOpen;

  return (
    <motion.header
      ref={headerRef}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.215, 0.61, 0.355, 1], delay: 0.15 }}
      className="fixed top-3 md:top-4 inset-x-0 z-50 px-3 md:px-10"
    >
      {/* ── Pill ── */}
      <div
        className={`mx-auto max-w-[1280px] rounded-full flex items-center justify-between gap-4 pl-5 pr-2 md:pl-8 md:pr-2.5 py-2 transition-[background-color,box-shadow,backdrop-filter,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          solid
            ? "bg-[rgba(18,33,52,0.8)] text-white backdrop-blur-[14px] shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_12px_32px_-16px_rgba(0,0,0,0.6)]"
            : "bg-transparent text-white backdrop-blur-[4px] shadow-[0_0_0_1px_rgba(255,255,255,0)]"
        }`}
      >
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img
            src="/profile.png"
            alt=""
            width={32}
            height={32}
            decoding="async"
            className="w-8 h-8 rounded-full object-cover object-top bg-white/10 ring-1 ring-white/20"
          />
          <span className="font-bold tracking-tight text-[15px] hidden sm:block">Nirmal Kathayat</span>
        </a>

        {/* Section links */}
        <nav aria-label="Page sections" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              label={item.label}
              active={activeSection === item.href}
              onClick={() => scrollTo(item.href)}
            />
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 md:gap-2.5">
          <a
            href="/Nirmal-Kathayat-Resume.pdf"
            target="_blank"
            rel="noopener"
            className="hidden md:inline-flex items-center gap-1 px-3 text-sm font-semibold hover:text-[#00dc78] transition-colors duration-300"
          >
            Resume
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
          </a>

          <ThemeToggle />

          <button
            id="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`inline-flex items-center gap-2 rounded-[10px] border px-3.5 md:px-5 h-11 text-sm font-bold transition-colors duration-300 ${
              menuOpen
                ? "bg-white text-[#122134] border-white"
                : "border-white/80 hover:border-white"
            }`}
          >
            <span className="hidden md:inline">Explore</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={reduce ? undefined : { y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center h-11 px-4 md:px-5 rounded-[10px] bg-[#00dc78] text-[#0b1a2b] text-sm font-bold hover:bg-[#1ff08e] transition-colors duration-300"
          >
            Hire me
          </motion.button>
        </div>
      </div>

      {/* ── Mega menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="navbar-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-auto max-w-[1280px] mt-3 rounded-[28px] md:rounded-[32px] bg-[#1b2c47] text-white p-5 md:p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] origin-top max-h-[calc(100vh-110px)] overflow-y-auto"
          >
            <p className="text-xs font-bold tracking-[0.12em] uppercase text-white/90 mb-4">Explore my work</p>

            {/* Section cards */}
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
            >
              {exploreCards.map((card, i) => (
                <motion.li
                  key={card.href}
                  variants={{
                    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 10 },
                    show:   { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
                  }}
                >
                  <button
                    onClick={() => scrollTo(card.href)}
                    className={`group w-full h-full text-left rounded-2xl border p-3 transition-colors duration-300 hover:border-[#8b9cff] ${
                      activeSection === card.href ? "border-[#8b9cff]" : "border-white/15"
                    }`}
                  >
                    <div className="hidden sm:flex h-28 rounded-xl bg-[#14223a] items-center justify-center mb-4 overflow-hidden">
                      <span className="text-5xl font-black tracking-tighter text-white/90 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
                        {String(i + 1).padStart(2, "0")}
                        <span className="text-[#00dc78]">.</span>
                      </span>
                    </div>
                    <span className="block font-bold text-[17px] mb-1">{card.title}</span>
                    <span className="block text-sm text-white/80 mb-3">{card.text}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#00dc78]">
                      {card.cta}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </motion.li>
              ))}
            </motion.ul>

            {/* Wide cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
              <a
                href="/Nirmal-Kathayat-Resume.pdf"
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-2xl border border-white/30 p-4 md:p-5 hover:border-white transition-colors duration-300"
              >
                <span className="shrink-0 rounded-full bg-[#8b9cff] text-[#122134] font-black px-4 py-2 text-sm">CV</span>
                <span className="flex-1">
                  <span className="block font-bold text-[17px]">My resume</span>
                  <span className="block text-sm text-white/80">Full-stack developer · PDF</span>
                </span>
                <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                onClick={() => scrollTo("contact")}
                className="group flex items-center gap-4 text-left rounded-2xl border border-white/30 p-4 md:p-5 hover:border-white transition-colors duration-300"
              >
                <img src="/profile.png" alt="" className="shrink-0 w-11 h-11 rounded-full object-cover object-top ring-1 ring-white/30" />
                <span className="flex-1">
                  <span className="block font-bold text-[17px]">Let's work together</span>
                  <span className="block text-sm text-white/80">Open to freelance and full-time roles</span>
                </span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Footer row */}
            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col md:flex-row md:items-end justify-between gap-5">
              {/* Section links for small screens */}
              <nav aria-label="Sections" className="flex flex-wrap gap-x-5 gap-y-2 lg:hidden">
                {navItems.map((item) => (
                  <button key={item.href} onClick={() => scrollTo(item.href)} className="font-bold hover:text-[#00dc78] transition-colors">
                    {item.label}
                  </button>
                ))}
              </nav>
              <p className="hidden lg:block text-sm text-white/80">
                Based in Nepal · Building web products end to end
              </p>
              <div className="flex items-center gap-5">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener"
                    className="inline-flex items-center gap-2 font-bold hover:text-[#00dc78] transition-colors duration-300"
                  >
                    <Icon className="w-4 h-4" aria-hidden />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
