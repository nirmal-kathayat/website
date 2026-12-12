import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/* Full-bleed "film" hero:
   always-dark navy stage (same in light and dark theme), condensed uppercase
   headline with an accent last line, and a staggered fade-up intro:
   opacity 0 / y 28 → 1 / 0, 1.1s, power3.out, 0.09s stagger, 0.15s delay. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;
const STAGGER = 0.09;
const START = 0.15;

const stack = ["Laravel", "React", "Vue.js", "PHP", "MySQL", "Redis"];

const HeroSection = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Gentle parallax on the portrait while the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  // Order 0 is the navbar, so hero items start at 1
  const heroIn = (order: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, ease: POWER3_OUT, delay: START + order * STAGGER },
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#122948] text-white min-h-[100svh] flex flex-col px-5 md:px-10 pt-[110px] md:pt-[133px] pb-8 md:pb-10"
    >
      {/* ── Film background ── */}
      {/* Only the portrait is exposed to assistive tech; the rest is empty decoration */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Code-grid texture */}
        <div className="absolute inset-0 hero-grid" />

        {/* Pulsing green "LED" glow behind the portrait */}
        <motion.div
          className="absolute right-[6%] md:right-[14%] top-[18%] md:top-[30%] w-[70vw] md:w-[42vw] aspect-square rounded-full bg-[radial-gradient(circle,rgba(0,220,120,0.35)_0%,rgba(0,220,120,0.08)_40%,transparent_70%)] blur-2xl"
          animate={reduce ? undefined : { opacity: [0.55, 1, 0.55], scale: [0.96, 1.04, 0.96] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute -left-[10%] -top-[20%] w-[60vw] aspect-square rounded-full bg-[radial-gradient(circle,rgba(118,140,255,0.18)_0%,transparent_65%)] blur-2xl" />

        {/* Portrait: slow camera pull-back, like the opening of a product film */}
        <motion.div
          style={{ y: portraitY }}
          className="absolute inset-x-0 bottom-0 top-[64px] md:top-0 flex justify-center md:justify-end items-start md:items-end md:pb-[6vh] lg:pb-[13vh] md:pr-[6%] xl:pr-[10%]"
        >
          <motion.img
            src="/profile-hero.png"
            alt="Nirmal Kathayat"
            width={800}
            height={718}
            decoding="async"
            initial={reduce ? false : { scale: 1.18, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ scale: { duration: 7, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 1.4, ease: "easeOut" } }}
            className="hero-portrait w-[80vw] max-w-[340px] md:w-auto md:max-w-none md:h-[min(40vh,440px)] lg:h-[min(72vh,640px)] object-contain origin-bottom select-none"
          />
        </motion.div>

        {/* Shade: bottom vignette (as on the reference) + left wash so copy stays readable */}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.37)_0px,rgba(0,0,0,0)_407px)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,41,72,0.85)_0%,rgba(18,41,72,0.35)_45%,rgba(18,41,72,0)_65%)] hidden md:block" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,41,72,0.95)_30%,rgba(18,41,72,0)_62%)] md:hidden" />
      </div>

      {/* ── Copy ── */}
      <div className="w-full max-w-[1360px] mx-auto flex-1 flex flex-col justify-end md:justify-start">
        <motion.h1
          id="hero-title"
          {...heroIn(1)}
          className="font-display uppercase leading-none text-[clamp(56px,7.2vw,104px)] [text-shadow:0_3px_24px_rgba(5,18,35,0.3)]"
        >
          <span className="block">I build</span>
          <span className="block">web apps</span>
          <span className="block text-[#00dc78]">end to end.</span>
        </motion.h1>

        <motion.div {...heroIn(2)} className="mt-6 md:mt-10">
          <p className="text-lg md:text-[23px] font-bold tracking-[-0.01em] leading-tight">
            Hi, I'm Nirmal Kathayat — <span className="whitespace-nowrap">Full-Stack Developer.</span>
          </p>
        </motion.div>

        <motion.div {...heroIn(3)} className="mt-6 md:mt-10">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center h-[50px] px-6 rounded-[4px] bg-[#00dc78] text-[#15243d] font-semibold hover:bg-[#1ff08e] hover:-translate-y-0.5 transition-[background-color,transform] duration-300"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center h-[50px] px-6 rounded-[4px] border border-white/80 font-semibold hover:bg-white hover:text-[#15243d] transition-colors duration-300"
            >
              Get In Touch
            </button>
          </div>
          <p className="mt-3 text-sm md:text-base text-white/95">
            Laravel &amp; React · APIs to polished UIs · Based in Nepal
          </p>
        </motion.div>

        <motion.p {...heroIn(4)} className="mt-6 md:mt-12 flex items-center gap-4">
          <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#e3e3e3]">Available for</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#b2fce4] text-[#0b1a2b] px-3.5 py-1.5 text-sm font-bold">
            <span className="relative flex h-2 w-2">
              {!reduce && <span className="absolute inline-flex h-full w-full rounded-full bg-[#00a85a] opacity-60 animate-ping" />}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00a85a]" />
            </span>
            Freelance &amp; full-time
          </span>
        </motion.p>
      </div>

      {/* ── Foot ── */}
      <motion.div {...heroIn(5)} className="w-full max-w-[1360px] mx-auto mt-8 md:mt-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#e3e3e3] mb-3">Works with</p>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {stack.map((tech) => (
            <li key={tech} className="text-lg md:text-2xl font-black tracking-tight text-white/90 hover:text-[#00dc78] transition-colors duration-300">
              {tech}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
};

export default HeroSection;
