import { motion } from "framer-motion";

const stats = [
  { value: "2+",  label: "Years Experience" },
  { value: "6+",  label: "Projects Built" },
  { value: "10+", label: "Technologies" },
  { value: "2",   label: "Companies" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 section-dots opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-primary text-sm shrink-0">01.</span>
            <h2 className="text-3xl font-bold shrink-0">About Me</h2>
            <div className="flex-1 h-px divider-gradient" />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-xl border border-border bg-card/60 backdrop-blur-sm p-5 text-center hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 group"
              >
                <div className="text-2xl font-extrabold text-gradient mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground font-medium tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Text content */}
          <div className="space-y-4 text-muted-foreground leading-relaxed max-w-3xl">
            <p>
              I'm a passionate Software Developer based in{" "}
              <span className="text-foreground font-medium">Nepal</span>. With over a year of hands-on
              experience, I specialize in building scalable and maintainable web applications using{" "}
              <span className="text-foreground font-medium">Laravel</span> and modern JavaScript
              frameworks, delivering solutions for business, education, and tourism sectors for both
              local and international clients.
            </p>
            <p>
              Currently, I'm working at{" "}
              <span className="text-foreground font-medium">
                Diyalo Technologies (powered by BusSewa)
              </span>{" "}
              where I develop and maintain a Customer Service & CRM system used daily by support teams.
              I also continue contributing at{" "}
              <span className="text-foreground font-medium">Ftech Business and Solutions</span>, building
              Laravel-based solutions that follow clean architecture, secure coding practices, and
              reliable database design.
            </p>
            <p>
              I completed my{" "}
              <span className="text-foreground font-medium">Bachelor of Computer Application</span> at
              Kathford College of Engineering and Management, and I hold a certificate in Front-End
              Development with React.js, JavaScript & Figma.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
