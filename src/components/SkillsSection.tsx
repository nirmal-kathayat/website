import { motion } from "framer-motion";
import { Code2, Layout, Database, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Languages & Frameworks",
    skills: ["PHP 8.x", "Laravel (v8–v13)", "JavaScript", "React.js", "Vue.js", "Blade"],
  },
  {
    icon: Layout,
    title: "Front-End",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "jQuery"],
  },
  {
    icon: Database,
    title: "Backend & Data",
    skills: [
      "MySQL",
      "Redis",
      "REST APIs",
      "Queues & Jobs",
      "Sanctum / JWT",
      "Service-Repository",
    ],
  },
  {
    icon: Wrench,
    title: "Testing & DevOps",
    skills: ["PHPUnit", "Pest", "Docker", "GitHub Actions", "Git", "Nginx / Apache"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-28 relative overflow-hidden">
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
            <span className="font-mono text-primary text-sm shrink-0">04.</span>
            <h2 className="text-3xl font-bold shrink-0">Skills</h2>
            <div className="flex-1 h-px divider-gradient" />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {skillCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary/15 transition-colors duration-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-foreground">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-secondary/60 border border-border text-muted-foreground hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
