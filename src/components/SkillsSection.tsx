import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Code2, Layout, Database, Wrench } from "lucide-react";
import {
  siApache,
  siBootstrap,
  siCss,
  siDocker,
  siGit,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJquery,
  siJsonwebtokens,
  siLaravel,
  siMysql,
  siNginx,
  siPhp,
  siReact,
  siRedis,
  siTailwindcss,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

/* Skills (reference: "Made for all contact sport" ticker + "Built on data" aurora card):
   two endless chip tickers running in opposite directions, then a dark card with a
   slowly drifting aurora behind four glass cards that hold the grouped skills. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;

/* Official brand marks from Simple Icons (CC0). Only real brands get a chip here;
   concepts like REST APIs or queues live in the toolkit card below. */
type Chip = { name: string; icon: SimpleIcon };

const rowA: Chip[] = [
  { name: "Laravel", icon: siLaravel },
  { name: "PHP 8.x", icon: siPhp },
  { name: "MySQL", icon: siMysql },
  { name: "Redis", icon: siRedis },
  { name: "JWT", icon: siJsonwebtokens },
  { name: "Docker", icon: siDocker },
  { name: "GitHub Actions", icon: siGithubactions },
  { name: "Git", icon: siGit },
  { name: "NGINX", icon: siNginx },
  { name: "Apache", icon: siApache },
];

const rowB: Chip[] = [
  { name: "React.js", icon: siReact },
  { name: "Vue.js", icon: siVuedotjs },
  { name: "JavaScript", icon: siJavascript },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Bootstrap", icon: siBootstrap },
  { name: "HTML5", icon: siHtml5 },
  { name: "CSS", icon: siCss },
  { name: "jQuery", icon: siJquery },
];

const groups = [
  { icon: Database, title: "Backend & Data", skills: ["Laravel (v8–v13)", "PHP 8.x", "MySQL", "Redis", "REST APIs", "Queues & Jobs", "Sanctum / JWT", "Service-Repository"] },
  { icon: Layout, title: "Front-End", skills: ["React.js", "Vue.js", "JavaScript", "Blade", "Tailwind CSS", "Bootstrap", "HTML5 / CSS3", "jQuery"] },
  { icon: Wrench, title: "Testing & DevOps", skills: ["PHPUnit", "Pest", "Docker", "GitHub Actions", "Git", "Nginx / Apache"] },
  { icon: Code2, title: "How I work", skills: ["Clean architecture", "Idempotent payments", "Concurrency & locking", "CI/CD", "Code review"] },
];

/* ─── Ticker ──────────────────────────────────────────────────────────────── */

const SkillChip = ({ chip }: { chip: Chip }) => {
  // Near-black marks (e.g. JWT) follow the text colour so they stay visible in dark mode
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(chip.icon.hex.slice(i, i + 2), 16) / 255);
  const isDarkMark = 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.12;
  return (
  <div className="shrink-0 flex items-center gap-3 rounded-lg bg-card pl-2 pr-6 py-2 shadow-[0_0_0_1px_hsl(var(--border)),0_4px_12px_-6px_rgba(7,49,80,0.15)]">
    <span className="flex h-12 w-12 items-center justify-center rounded-md bg-secondary" aria-hidden>
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill={isDarkMark ? "currentColor" : `#${chip.icon.hex}`}
        role="img"
      >
        <path d={chip.icon.path} />
      </svg>
    </span>
    <span className="text-lg md:text-xl font-semibold whitespace-nowrap">{chip.name}</span>
  </div>
  );
};

const Ticker = ({ chips, reverse }: { chips: Chip[]; reverse?: boolean }) => {
  const reduce = useReducedMotion();
  return (
    <div className="ticker-mask overflow-hidden py-2">
      <ul
        className={`flex w-max gap-8 ${
          reduce ? "" : `${reverse ? "animate-[ticker-gap32_36s_linear_infinite_reverse]" : "animate-[ticker-gap32_36s_linear_infinite]"} hover:[animation-play-state:paused]`
        }`}
      >
        {[...chips, ...chips].map((c, i) => (
          <li key={i} aria-hidden={i >= chips.length || undefined}>
            <SkillChip chip={c} />
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ─── Section ──────────────────────────────────────────────────────────────── */

const SkillsSection = () => {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: POWER3_OUT } },
  };
  const group: Variants = { show: { transition: { staggerChildren: 0.1 } } };
  const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative bg-background py-20 md:py-28 overflow-hidden">
      {/* Heading + tickers */}
      <motion.div initial="hidden" whileInView="show" viewport={VIEWPORT} variants={group}>
        <motion.p variants={item} className="text-center text-[13px] font-semibold uppercase tracking-[0.08em]">
          Skills
        </motion.p>
        <motion.h2
          id="skills-title"
          variants={item}
          className="mt-2 px-5 text-center text-[34px] md:text-5xl font-extrabold leading-none tracking-[-0.02em]"
        >
          Made for the whole stack.
        </motion.h2>
        <motion.div variants={item} className="mt-10 md:mt-12 space-y-4">
          <Ticker chips={rowA} />
          <Ticker chips={rowB} reverse />
        </motion.div>
      </motion.div>

      {/* Aurora card */}
      <div className="px-5 md:px-10 mt-20 md:mt-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          variants={item}
          className="relative isolate max-w-[1280px] mx-auto overflow-hidden rounded-[24px] md:rounded-[28px] bg-[#0d1f3a] text-white px-6 md:px-14 py-12 md:py-16"
        >
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className={`aurora-blob bg-[#98aaff] left-[-10%] top-[-30%] ${reduce ? "" : "animate-[aurora-a_18s_ease-in-out_infinite]"}`} />
            <div className={`aurora-blob bg-[#00dc78] left-[30%] top-[-40%] ${reduce ? "" : "animate-[aurora-b_22s_ease-in-out_infinite]"}`} />
            <div className={`aurora-blob bg-[#a6d6f6] right-[-15%] top-[-25%] ${reduce ? "" : "animate-[aurora-c_20s_ease-in-out_infinite]"}`} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,31,58,0)_0%,rgba(13,31,58,0.75)_55%,#0d1f3a_100%)]" />
          </div>

          <motion.div initial="hidden" whileInView="show" viewport={VIEWPORT} variants={group} className="max-w-[640px]">
            <motion.span variants={item} className="inline-flex rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm font-semibold">
              Toolkit
            </motion.span>
            <motion.h3 variants={item} className="mt-4 text-[32px] md:text-5xl font-extrabold leading-[1.02] tracking-[-0.02em]">
              <span className="block">Backend first.</span>
              <span className="block">Full-stack ready.</span>
            </motion.h3>
            <motion.p variants={item} className="mt-4 text-lg md:text-xl text-white/75 leading-relaxed">
              Laravel and MySQL are home, React and Vue are where the work meets people, and tests and CI keep it all
              shipping safely.
            </motion.p>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
            className="mt-10 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {groups.map(({ icon: Icon, title, skills }) => (
              <motion.li
                key={title}
                variants={item}
                className="group rounded-2xl bg-[rgba(13,31,58,0.55)] backdrop-blur-md ring-1 ring-white/15 p-6 hover:ring-[#00dc78]/60 transition-[box-shadow] duration-300"
              >
                <div className="flex items-center gap-2.5 pb-4 border-b border-white/15">
                  <Icon className="w-4 h-4 text-[#00dc78]" aria-hidden />
                  <h4 className="text-[13px] font-semibold uppercase tracking-[0.08em]">{title}</h4>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {skills.map((s) => (
                    <li key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-sm text-white/90 group-hover:bg-white/15 transition-colors">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
