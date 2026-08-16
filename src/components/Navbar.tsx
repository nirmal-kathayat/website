import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

const navItems = [
  { label: "About",      href: "about" },
  { label: "Experience", href: "experience" },
  { label: "Projects",   href: "projects" },
  { label: "Skills",     href: "skills" },
  { label: "Contact",    href: "contact" },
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
      className="p-2 rounded-lg border border-border/50 bg-secondary/30 hover:bg-secondary/70 hover:border-primary/40 transition-all duration-200 text-muted-foreground hover:text-primary"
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
          {isDark ? (
            <Star className="w-4 h-4 fill-primary text-primary" />
          ) : (
            <Sun className="w-4 h-4" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

/* ─── Navbar ───────────────────────────────────────────────────────────────── */
const Navbar = () => {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeSection, setActive]    = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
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

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border/40"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo — same profile cutout as the hero */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2.5 group"
        >
          <img
            src="/profile.png"
            alt=""
            width={32}
            height={32}
            decoding="async"
            className="w-8 h-8 rounded-lg object-cover object-top bg-secondary/40 ring-1 ring-border/60"
          />
          <span className="font-semibold text-foreground hidden sm:block group-hover:text-primary transition-colors duration-200 text-sm">
            Nirmal Kathayat
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <button
                onClick={() => scrollTo(item.href)}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === item.href
                    ? "text-primary bg-primary/8"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {item.label}
                {activeSection === item.href && (
                  <motion.div
                    layoutId="nav-active-dot"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                  />
                )}
              </button>
            </li>
          ))}
          <li className="ml-2">
            <a
              href="/resume_1.pdf"
              target="_blank"
              className="text-sm font-medium px-4 py-2 rounded-lg border border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
            >
              Resume
            </a>
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass border-t border-border/40 overflow-hidden"
          >
            <ul className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeSection === item.href
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-border/40">
                <a
                  href="/resume_1.pdf"
                  target="_blank"
                  className="flex justify-center text-sm font-medium px-4 py-2.5 rounded-lg border border-primary/60 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                >
                  View Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
