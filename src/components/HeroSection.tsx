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
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-10 lg:gap-8 items-start">
          {/* Copy — restored previous text layout */}
          <div className="text-center md:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="flex justify-center md:justify-start mb-10"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-sm text-primary font-mono tracking-wide">Available for opportunities</span>
              </div>
            </motion.div>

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
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-extrabold tracking-tight leading-[0.88] mb-2"
            >
              Nirmal
            </motion.h1>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-extrabold tracking-tight leading-[0.88] mb-8"
            >
              <span className="text-primary">Kathayat.</span>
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
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors duration-150"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-border bg-background text-foreground font-semibold hover:border-foreground/30 transition-colors duration-150"
              >
                Get In Touch
              </button>
            </motion.div>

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

          {/* Same image size as before — only nudged a bit left from the far edge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end self-start lg:pr-6 xl:pr-10"
          >
            <div className="relative w-[min(78vw,300px)] sm:w-[340px] lg:w-[400px] xl:w-[440px] -mt-1 lg:-translate-x-6 xl:-translate-x-10">
              <img
                src="/profile.png"
                alt="Nirmal Kathayat"
                width={800}
                height={718}
                decoding="async"
                className="relative z-10 w-full h-auto object-contain object-top select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>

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
