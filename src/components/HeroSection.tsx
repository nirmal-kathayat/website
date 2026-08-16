import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const techStack = ["Laravel", "PHP", "MySQL", "Redis", "React", "Vue.js"];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="absolute inset-0 section-dots opacity-25" />
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-24 pb-32">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex justify-center md:justify-start mb-10"
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <span className="text-sm text-primary font-mono tracking-wide">Available for opportunities</span>
          </div>
        </motion.div>

        <div className="text-center md:text-left max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="font-mono text-muted-foreground text-xs tracking-widest uppercase mb-5"
          >
            Hi, my name is
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-6xl md:text-8xl lg:text-[7rem] font-extrabold tracking-tight leading-[0.88] mb-2"
          >
            Nirmal
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="text-6xl md:text-8xl lg:text-[7rem] font-extrabold tracking-tight leading-[0.88] mb-8"
          >
            <span className="text-gradient">Kathayat.</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-xl md:text-2xl font-medium text-muted-foreground mb-6"
          >
            Laravel Backend Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5 }}
            className="max-w-lg text-muted-foreground text-base md:text-lg mb-10 mx-auto md:mx-0 leading-relaxed"
          >
            I build production Laravel systems where concurrency, payments, and data accuracy matter —
            from REST APIs and MySQL to queues, Redis, and polished UIs. Based in Nepal, open to remote roles worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start mb-14"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-primary/25"
            >
              View My Work
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-border bg-card/40 backdrop-blur-sm text-foreground font-semibold hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-0.5 transition-all duration-200"
            >
              Get In Touch
            </button>
          </motion.div>

          {/* Tech stack preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="flex flex-wrap items-center gap-2.5 justify-center md:justify-start"
          >
            <span className="text-[11px] font-mono text-muted-foreground/50 uppercase tracking-wider">
              Stack:
            </span>
            {techStack.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + i * 0.06, duration: 0.3 }}
                className="px-2.5 py-1 rounded-md bg-secondary/60 border border-border/60 text-[11px] font-mono text-muted-foreground"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-muted-foreground/35 cursor-pointer"
        onClick={() => scrollTo("about")}
        aria-hidden="true"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
