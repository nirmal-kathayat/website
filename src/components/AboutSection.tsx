import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";

/* About, built from three reference patterns:
   1. an endless ticker of cards (48s loop, pauses on hover)
   2. an "essentials" block: eyebrow, two-tone heading, lead, a centred figure
   3. a timeline whose green line fills as you scroll and lights each step
   Everything reveals with fade-up 32px, 1s, power3.out, 0.1s stagger. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;

const revealGroup: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const revealItem = (reduce: boolean | null): Variants => ({
  hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: POWER3_OUT } },
});
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ─── Data ─────────────────────────────────────────────────────────────────── */

const impact = [
  { metric: "50,000+", text: "Daily seats handled with row-level locking and Redis holds. No double-booking at peak.", by: "BusSewa", ctx: "Seat reservation" },
  { metric: "1,000+",  text: "Payments a month through idempotent eSewa callbacks, with zero duplicate charges.",         by: "BusSewa", ctx: "Payments" },
  { metric: "~70%",    text: "Fewer manual support actions after moving refunds and alerts onto Laravel Queues.",          by: "BusSewa", ctx: "Automation" },
  { metric: "300+",    text: "Bus operators running on the booking and CRM modules I own.",                               by: "BusSewa", ctx: "Scale" },
  { metric: "5",       text: "Laravel apps shipped end to end, about 7 weeks from kickoff to launch.",                    by: "Ftech",   ctx: "Client work" },
  { metric: "8",       text: "Roles with granular, per-client permissions in a multi-tenant auth system.",                by: "Ftech",   ctx: "RBAC" },
  { metric: "4",       text: "Custom CMS platforms handed to non-technical teams who run them on their own.",             by: "Ftech",   ctx: "CMS" },
];

const stats = [
  { value: 3,  suffix: "+", label: "years" },
  { value: 6,  suffix: "+", label: "projects" },
  { value: 15, suffix: "+", label: "technologies" },
  { value: 2,  suffix: "",  label: "companies" },
];

const journey = [
  {
    title: "Learned the craft.",
    text: "BCA at Kathford International College, plus certificates in React.js, JavaScript and UI design with Figma.",
  },
  {
    title: "Shipped for clients.",
    text: "PHP / Laravel Developer at Ftech (Dec 2023 – May 2025): database, APIs, frontend and deployment.",
  },
  {
    title: "Own systems at scale.",
    text: "Laravel Backend Developer at Diyalo (Jun 2025 – now): booking, payments and CRM for BusSewa.",
  },
];

/* ─── Ticker ───────────────────────────────────────────────────────────────── */

const ImpactCard = ({ item }: { item: (typeof impact)[number] }) => (
  <article className="shrink-0 w-[300px] md:w-[372px] rounded-xl bg-card border border-border/60 pt-6 px-6 pb-5 flex flex-col">
    <p className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <span className="h-2.5 w-2.5 rounded-full bg-[#00dc78]" aria-hidden />
      {item.metric}
    </p>
    <p className="mt-4 italic leading-relaxed text-foreground/90 flex-1">“{item.text}”</p>
    <p className="mt-5 pt-4 border-t border-border text-sm">
      <span className="font-semibold">{item.by}</span>
      <span className="mx-2 text-muted-foreground" aria-hidden>·</span>
      <span className="text-muted-foreground">{item.ctx}</span>
    </p>
  </article>
);

const ImpactTicker = () => {
  const reduce = useReducedMotion();
  return (
    <div className="ticker-mask overflow-hidden" aria-label="Impact highlights">
      <div
        className={`flex w-max gap-5 ${reduce ? "" : "animate-[ticker_48s_linear_infinite] hover:[animation-play-state:paused]"}`}
      >
        {[...impact, ...impact].map((item, i) => (
          <div key={i} aria-hidden={i >= impact.length || undefined}>
            <ImpactCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── Count-up number (1.6s, power3.out, once in view) ────────────────────── */

const CountUp = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.6, ease: POWER3_OUT, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{n}{suffix}</span>;
};

/* ─── Code card: lines "type" in one by one ───────────────────────────────── */

type Tok = [string, string?];
const codeLines: Tok[][] = [
  [["const ", "text-[#c792ea]"], ["developer", "text-[#82aaff]"], [" = {"]],
  [["  name: "], ['"Nirmal Kathayat"', "text-[#00dc78]"], [","]],
  [["  role: "], ['"Full-Stack Developer"', "text-[#00dc78]"], [","]],
  [["  location: "], ['"Kathmandu, Nepal"', "text-[#00dc78]"], [","]],
  [["  backend: "], ["["], ['"Laravel"', "text-[#00dc78]"], [", "], ['"PHP"', "text-[#00dc78]"], [", "], ['"MySQL"', "text-[#00dc78]"], [", "], ['"Redis"', "text-[#00dc78]"], ["],"]],
  [["  frontend: "], ["["], ['"React"', "text-[#00dc78]"], [", "], ['"Vue.js"', "text-[#00dc78]"], [", "], ['"Tailwind"', "text-[#00dc78]"], ["],"]],
  [["  loves: "], ['"reliable systems & polished UIs"', "text-[#00dc78]"], [","]],
  [["  available: "], ["true", "text-[#f78c6c]"], [","]],
  [["};"]],
];

const CodeCard = () => {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      {/* soft glow, like the product shot's LED */}
      <div aria-hidden className="absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(ellipse_at_center,rgba(0,220,120,0.18),transparent_65%)] blur-2xl" />
      <div className="rounded-2xl bg-[#122948] text-white shadow-[0_30px_60px_-24px_rgba(7,49,80,0.55)] ring-1 ring-white/10 overflow-hidden text-left">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/60">nirmal.ts</span>
        </div>
        <motion.pre
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={{ show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.3 } } }}
          className="font-mono text-[12px] sm:text-[13px] md:text-sm leading-7 px-5 py-5 overflow-x-auto"
        >
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: reduce ? { opacity: 0 } : { opacity: 0, x: -8 },
                show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
              }}
              className="whitespace-pre"
            >
              <span className="inline-block w-6 text-white/25 select-none">{i + 1}</span>
              {line.map(([t, cls], j) => (
                <span key={j} className={cls}>{t}</span>
              ))}
              {i === codeLines.length - 1 && (
                <span aria-hidden className="ml-1 inline-block w-2 h-4 align-middle bg-[#00dc78] animate-pulse" />
              )}
            </motion.div>
          ))}
        </motion.pre>
      </div>
    </div>
  );
};

/* ─── Scroll-filled timeline ──────────────────────────────────────────────── */

const Timeline = () => {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Fill from when the timeline enters the lower part of the screen until it reaches the upper third
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.35"] });
  const eased = useTransform(scrollYProgress, [0.08, 0.88], [0, 1], { clamp: true });
  useMotionValueEvent(eased, "change", setProgress);

  const isStatic = reduce || !isDesktop;
  const p = isStatic ? 1 : progress;
  const n = journey.length;

  return (
    <ol ref={ref} className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-14">
      {/* track + fill run between the first and last dot */}
      <li aria-hidden className="hidden md:block absolute top-[5px] left-[16.66%] right-[16.66%] h-px bg-border">
        <span
          className="absolute inset-0 bg-[#00dc78] origin-left"
          style={{ transform: `scaleX(${p})`, transition: isStatic ? undefined : "transform 0.2s linear" }}
        />
      </li>
      {journey.map((step, i) => {
        const active = p >= (n > 1 ? i / (n - 1) : 0) - 0.001;
        return (
          <li key={step.title} className="relative flex md:flex-col items-start md:items-center gap-4 md:gap-0 text-left md:text-center">
            <span
              aria-hidden
              className={`relative z-10 mt-1.5 md:mt-0 h-2.5 w-2.5 shrink-0 rounded-full transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                active ? "bg-[#00dc78] scale-125" : "bg-muted-foreground/60"
              }`}
            />
            <div className="md:mt-6">
              <h3
                className={`text-lg font-semibold transition-colors duration-300 ${active ? "text-foreground" : "text-muted-foreground/50"}`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-1 text-sm leading-relaxed max-w-xs md:mx-auto transition-colors duration-300 ${
                  active ? "text-muted-foreground" : "text-muted-foreground/40"
                }`}
              >
                {step.text}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

/* ─── Section ──────────────────────────────────────────────────────────────── */

const AboutSection = () => {
  const reduce = useReducedMotion();
  const item = revealItem(reduce);

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-background">
      {/* 1 ─ Impact ticker */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={item}
        className="pt-16"
      >
        <ImpactTicker />
      </motion.div>

      <div className="px-5 md:px-10">
        <div className="max-w-[1280px] mx-auto border-t border-border mt-16" />
      </div>

      {/* 2 ─ Essentials */}
      <div className="px-5 md:px-10 pt-20 md:pt-28 pb-20 md:pb-24">
        <div className="max-w-[1100px] mx-auto text-center">
          <motion.header initial="hidden" whileInView="show" viewport={VIEWPORT} variants={revealGroup}>
            <motion.p variants={item} className="text-[13px] font-semibold uppercase tracking-[0.08em]">
              About me
            </motion.p>
            <motion.h2
              id="about-title"
              variants={item}
              className="mt-3 text-[34px] md:text-5xl font-extrabold leading-none tracking-[-0.02em]"
            >
              <span className="block">Backend depth,</span>
              <span className="block text-[#83a6ea] mt-1">frontend polish.</span>
            </motion.h2>
            <motion.p variants={item} className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-[720px] mx-auto">
              I'm a full-stack developer in Kathmandu with about 3 years of building production systems for
              transport, e-commerce, education and tourism. Reliable APIs and money flows underneath, clean
              interfaces on top.
            </motion.p>
          </motion.header>

          <motion.figure
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={item}
            className="mt-14"
          >
            <CodeCard />
            <figcaption className="mt-6 text-sm font-semibold">
              Currently building BusSewa at Diyalo Technologies.
            </figcaption>
          </motion.figure>

          <motion.div initial="hidden" whileInView="show" viewport={VIEWPORT} variants={item}>
            <p className="mt-3 text-muted-foreground flex flex-wrap justify-center gap-x-2 gap-y-1">
              {stats.map((s, i) => (
                <span key={s.label} className="whitespace-nowrap">
                  <strong className="text-foreground font-bold">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </strong>{" "}
                  {s.label}
                  {i < stats.length - 1 && <span className="ml-2" aria-hidden>·</span>}
                </span>
              ))}
            </p>
            <Timeline />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
