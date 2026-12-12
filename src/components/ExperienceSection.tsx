import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/* Experience as a stack of sticky cards (reference: a "Prep. Play. Check." stack):
   each card sticks 20px below the previous one, slides in from y 48 / opacity .85,
   and the card underneath eases down to scale .95 as the next one arrives.
   Mobile and reduced motion get a plain list with fade-up reveals. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;
const STACK_TOP = 104;   // floating navbar (16 top + 72 high) + 16 gap
const STACK_OFFSET = 20; // each card peeks out 20px under the next

const experiences = [
  {
    company: "Diyalo Technologies Pvt. Ltd.",
    subtitle: "BusSewa — Nepal's real-time bus ticketing platform",
    role: "Laravel Backend Developer",
    period: "Jun 2025 – Present",
    current: true,
    points: [
      "Engineered concurrent seat reservation with row-level locking and Redis TTL holds across 50,000+ daily seat inventory and 300+ operators — eliminating double-booking at peak.",
      "Integrated eSewa end to end with idempotent callback verification and automated reconciliation — 1000+ transactions per month with zero duplicate charges from repeated gateway callbacks.",
      "Moved refunds, complaint escalation, and notifications onto Laravel Queues with retry/backoff, cutting manual support actions by roughly 70%.",
      "Refactored core modules into a service-repository architecture, added PHPUnit/Pest coverage for payment and seat-locking flows, and automated CI/CD with Docker and GitHub Actions.",
    ],
    stack: ["Laravel", "MySQL", "Redis", "Queues", "eSewa", "Pest", "Docker"],
    widget: { label: "Seat inventory", value: 50000, suffix: "+", note: "locked safely, every day", bar: 1 },
  },
  {
    company: "Ftech Business and Solutions Pvt. Ltd.",
    subtitle: "Tourism, hospitality, e-commerce and SMB clients",
    role: "PHP / Laravel Developer",
    period: "Dec 2023 – May 2025",
    current: false,
    points: [
      "Shipped 5 Laravel applications end to end for tourism, hospitality, e-commerce, and SMB clients — averaging about 7 weeks from kickoff to production launch.",
      "Designed custom CMS platforms for tours, education, blogs, and bookings; handed 4 of them to non-technical client teams who manage content without developer support.",
      "Built multi-tenant authentication and granular RBAC with per-client business rules across 8 distinct roles and permission sets.",
      "Owned full-stack delivery: requirements, database design, REST APIs, frontend, deployment, and production support.",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Blade", "Vue.js", "REST APIs"],
    widget: { label: "Apps shipped", value: 5, suffix: "", note: "about 7 weeks each, kickoff to launch", bar: 0.72 },
  },
];

type Experience = (typeof experiences)[number];

/* ─── Count-up used inside the floating widget ────────────────────────────── */

const CountUp = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease: POWER3_OUT, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, reduce, value]);

  return <span ref={ref}>{n.toLocaleString("en-US")}{suffix}</span>;
};

/* ─── Media panel: navy stage + glass widget (like the app widgets on photos) ─ */

const MediaPanel = ({ exp }: { exp: Experience }) => {
  const reduce = useReducedMotion();
  return (
    <figure className="relative h-full min-h-[440px] lg:min-h-[300px] rounded-2xl overflow-hidden bg-[#122948] text-white isolate">
      <div aria-hidden className="absolute inset-0 hero-grid opacity-70" />
      <div aria-hidden className="absolute -right-16 -top-16 w-72 aspect-square rounded-full bg-[radial-gradient(circle,rgba(0,220,120,0.28),transparent_65%)] blur-2xl" />
      <div aria-hidden className="absolute -left-10 bottom-0 w-64 aspect-square rounded-full bg-[radial-gradient(circle,rgba(131,166,234,0.25),transparent_65%)] blur-2xl" />

      {/* Company mark */}
      <div className="absolute left-6 top-6 right-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/70">{exp.period}</p>
        <p className="mt-2 text-2xl md:text-3xl font-extrabold tracking-tight leading-tight max-w-[18ch]">
          {exp.company.replace(" Pvt. Ltd.", "")}
        </p>
        {/* Stack chips */}
        <ul className="mt-4 flex flex-wrap gap-1.5 max-w-[420px]">
          {exp.stack.map((t) => (
            <li key={t} className="rounded-full border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-medium text-white/85">
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Glass widget */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 0.8, ease: POWER3_OUT, delay: 0.2 }}
        className="absolute right-4 md:right-6 bottom-4 md:bottom-6 w-[min(260px,calc(100%-2rem))] rounded-2xl bg-[rgba(30,38,50,0.72)] backdrop-blur-md ring-1 ring-white/10 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.6)] p-5"
      >
        <div className="flex items-center justify-between">
          <p className="font-semibold">{exp.widget.label}</p>
          {exp.current ? (
            <span className="relative flex h-5 w-9 items-center rounded-full bg-[#5fe0c0] px-0.5" aria-hidden>
              <motion.span
                initial={{ x: 0 }}
                whileInView={{ x: 16 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.4, ease: POWER3_OUT }}
                className="h-4 w-4 rounded-full bg-white shadow"
              />
            </span>
          ) : (
            <span className="h-5 w-5 rounded-full ring-2 ring-[#5fe0c0] flex items-center justify-center" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#5fe0c0]" />
            </span>
          )}
        </div>
        <div className="my-3 h-px bg-white/15" />
        <p className="text-4xl font-bold tracking-tight">
          <CountUp value={exp.widget.value} suffix={exp.widget.suffix} />
        </p>
        <p className="mt-1 text-sm text-white/70">{exp.widget.note}</p>
        <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: exp.widget.bar }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: POWER3_OUT, delay: 0.3 }}
            className="h-full origin-left rounded-full bg-[#00dc78]"
          />
        </div>
      </motion.div>
    </figure>
  );
};

/* ─── Card body ───────────────────────────────────────────────────────────── */

const CardBody = ({ exp }: { exp: Experience }) => (
  <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-6 lg:gap-8 h-full">
    <div className="flex flex-col p-1 md:p-2">
      <div className="flex items-center gap-3">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00dc78]" aria-hidden />
        <h3 className="text-2xl md:text-[32px] font-bold tracking-tight leading-tight">{exp.role}</h3>
        {exp.current && (
          <span className="shrink-0 rounded-full bg-[#00dc78]/15 text-[#00b865] px-2.5 py-0.5 text-xs font-semibold">
            Current
          </span>
        )}
      </div>
      <p className="mt-2 pl-[22px] font-semibold text-foreground/90">{exp.company}</p>
      <p className="pl-[22px] text-sm text-muted-foreground">{exp.subtitle}</p>

      <ul className="mt-5 pl-[22px] space-y-3">
        {exp.points.map((pt) => (
          <li key={pt} className="relative text-[15px] leading-relaxed text-muted-foreground">
            <span className="absolute -left-[14px] top-[11px] h-1 w-1 rounded-full bg-muted-foreground/60" aria-hidden />
            {pt}
          </li>
        ))}
      </ul>
    </div>
    <MediaPanel exp={exp} />
  </div>
);

const cardClass =
  "rounded-3xl bg-secondary p-4 md:p-6 shadow-[0_0_0_1px_hsl(var(--border)),0_-16px_40px_-24px_rgba(7,49,80,0.3)]";

/* ─── Sticky stacked card (desktop) ───────────────────────────────────────── */

const StackCard = ({
  exp,
  index,
  nextRef,
  selfRef,
}: {
  exp: Experience;
  index: number;
  selfRef: React.RefObject<HTMLLIElement>;
  nextRef?: React.RefObject<HTMLLIElement>;
}) => {
  const top = STACK_TOP + index * STACK_OFFSET;

  // Shrink (and dim a touch) as the next card slides up over it.
  // Measured on the next card, which scrolls normally until it sticks.
  const { scrollYProgress: covered } = useScroll({
    target: nextRef ?? selfRef,
    offset: ["start end", `start ${top + STACK_OFFSET}px`],
  });
  const scale = useTransform(covered as MotionValue<number>, [0, 1], [1, nextRef ? 0.95 : 1]);
  const dim = useTransform(covered as MotionValue<number>, [0, 1], [0, nextRef ? 0.06 : 0]);

  return (
    <motion.li
      ref={selfRef}
      style={{ top, scale }}
      className={`sticky origin-top ${cardClass}`}
    >
      {/* Content rises 48px into place as the card enters (card itself stays opaque) */}
      <motion.div
        initial={{ y: index === 0 ? 0 : 48 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: POWER3_OUT }}
        className="h-full"
      >
        <CardBody exp={exp} />
      </motion.div>
      <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 rounded-3xl bg-[#073150]" />
    </motion.li>
  );
};

/* ─── Section ──────────────────────────────────────────────────────────────── */

const ExperienceSection = () => {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  const ref0 = useRef<HTMLLIElement>(null);
  const ref1 = useRef<HTMLLIElement>(null);
  const refs = [ref0, ref1];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: POWER3_OUT } },
  };
  const stacked = isDesktop && !reduce;

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-background px-5 md:px-10 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.header
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12"
        >
          <div>
            <motion.p variants={item} className="text-[13px] font-semibold uppercase tracking-[0.08em]">
              Experience
            </motion.p>
            <motion.h2
              id="experience-title"
              variants={item}
              className="mt-2 text-[34px] md:text-5xl font-extrabold leading-none tracking-[-0.02em]"
            >
              Learn. Build. Own.
            </motion.h2>
            <motion.p variants={item} className="mt-4 text-lg md:text-xl text-muted-foreground">
              Two teams, real users, and systems that handle money and scale.
            </motion.p>
          </div>
          <motion.a
            variants={item}
            href="/Nirmal-Kathayat-Resume.pdf"
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-1 self-start md:self-auto font-semibold border-b border-current pb-0.5 hover:text-[#00b865] transition-colors"
          >
            Full resume
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </motion.header>

        {/* Stack */}
        {stacked ? (
          <ol className="relative space-y-6">
            {experiences.map((exp, i) => (
              <StackCard key={exp.company} exp={exp} index={i} selfRef={refs[i]} nextRef={refs[i + 1]} />
            ))}
          </ol>
        ) : (
          <ol className="space-y-5">
            {experiences.map((exp) => (
              <motion.li
                key={exp.company}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                variants={item}
                className={cardClass}
              >
                <CardBody exp={exp} />
              </motion.li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
