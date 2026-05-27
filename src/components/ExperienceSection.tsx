import { motion } from "framer-motion";

const experiences = [
  {
    company: "Diyalo Technologies Pvt. Ltd",
    subtitle: "Powered By BusSewa",
    role: "Laravel Developer",
    period: "Jun 2025 – Present",
    current: true,
    points: [
      "Developing and maintaining a Customer Service & CRM system to manage customer inquiries, ticket follow-ups, and service tracking for BusSewa users.",
      "Optimizing complex raw SQL queries and integrated real-time dashboards, boosting data retrieval speed and visibility for booking, ticket sales, and customer analytics.",
    ],
  },
  {
    company: "Ftech Business and Solutions Pvt. Ltd",
    role: "Laravel Developer",
    period: "Dec 2023 – Present",
    current: true,
    points: [
      "Developed and maintained Laravel-based business and tourism websites to enhance online presence and customer interaction.",
      "Implemented clean, secure back-end logic and responsive front-end components for optimized user experience.",
      "Collaborated with cross-functional teams to deliver on-time project milestones.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20 pointer-events-none" />
      <div className="absolute inset-0 section-dots opacity-15 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-12">
            <span className="font-mono text-primary text-sm shrink-0">02.</span>
            <h2 className="text-3xl font-bold shrink-0">Experience</h2>
            <div className="flex-1 h-px divider-gradient" />
          </div>

          <div className="space-y-5">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group relative rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 md:p-8 hover:border-primary/30 transition-all duration-300 overflow-hidden"
              >
                {/* Left gradient accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 rounded-l-2xl bg-gradient-to-b from-primary/70 via-primary/40 to-primary/10 group-hover:via-primary/90 transition-all duration-300" />

                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                  <div>
                    <div className="flex items-center flex-wrap gap-2 mb-1.5">
                      <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-primary font-semibold text-sm">{exp.company}</p>
                    {exp.subtitle && (
                      <p className="text-xs text-muted-foreground mt-0.5">{exp.subtitle}</p>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted-foreground bg-secondary/60 px-3 py-1.5 rounded-lg border border-border/60 whitespace-nowrap self-start">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex gap-3 text-muted-foreground text-sm leading-relaxed">
                      <span className="text-primary mt-1 shrink-0 text-xs">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
