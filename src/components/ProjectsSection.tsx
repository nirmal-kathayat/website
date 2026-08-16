import { motion } from "framer-motion";
import { ExternalLink, Folder } from "lucide-react";

const projects = [
  {
    title: "BusSewa — Ticketing & CRM",
    period: "June 2025 – Present",
    description:
      "Production booking and CRM backend for Nepal's real-time bus ticketing platform: concurrent seat reservation, eSewa payment flows with idempotent callbacks, queue-driven refunds, and service analytics used by operations leadership.",
    tech: ["Laravel", "MySQL", "Redis", "Vue.js", "eSewa"],
    link: "https://bussewa.com",
    featured: true,
  },
  {
    title: "Hamtos Computers",
    period: "Completed",
    description:
      "Responsive React storefront for a Dubai-based IT hardware distributor (Huawei, MikroTik, Ubiquiti, D-Link). Dynamic listing, filtering, and search against REST APIs — cut initial page load from 3.2s to 1.8s with lazy loading and leaner state.",
    tech: ["React.js", "JavaScript", "REST API", "HTML5", "CSS3"],
    link: "https://hamtos.com",
  },
  {
    title: "Nexuguru Enotes",
    period: "May 2024 – Present",
    description:
      "E-learning platform backend and admin for study materials, courses, and entrance prep. Content lifecycle management with scoped permissions and nested multi-category schema so non-technical staff can publish without developers.",
    tech: ["Laravel", "MySQL", "Blade", "REST API"],
    link: "https://nexuguru.com/",
  },
  {
    title: "Nepal Outdoor Expeditions",
    period: "July 2024 – Feb 2025",
    description:
      "End-to-end travel platform for a Nepal Tourism Board licensed operator: tour packages, booking inquiries, reviews, blog publishing, and admin workflow tracking.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
    link: "https://nepaloutdoorexpeditions.com/",
  },
  {
    title: "Nippon Center",
    period: "Completed",
    description:
      "Web application for a Japanese consultancy in Nepal. Centralizes education, travel, and business services with booking, inquiries, and document management, exposing structured RESTful APIs for future integrations.",
    tech: ["Laravel", "PHP", "MySQL", "RESTful APIs"],
    link: "https://www.sswnipponcenter.com.np/",
  },
  {
    title: "Hotel Management System",
    period: "Completed",
    description:
      "Full-stack Laravel application for hotel operations including room booking, table reservations, food ordering (KOT), authentication, and sales/purchase reports for day-to-day use by non-technical staff.",
    tech: ["Laravel", "PHP", "MySQL", "Bootstrap"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-28 relative overflow-hidden">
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
            <span className="font-mono text-primary text-sm shrink-0">03.</span>
            <h2 className="text-3xl font-bold shrink-0">Projects</h2>
            <div className="flex-1 h-px divider-gradient" />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative rounded-2xl bg-card border border-border p-6 flex flex-col hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Card header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary/15 transition-colors duration-200">
                    <Folder className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    {project.featured && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary">
                        Featured
                      </span>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                        aria-label={`Visit ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold mb-1 text-foreground group-hover:text-primary transition-colors duration-200">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="text-[11px] font-mono text-muted-foreground/55 mb-3">{project.period}</p>

                <p className="text-sm text-muted-foreground flex-1 mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono text-primary/80 bg-primary/8 border border-primary/15 px-2 py-0.5 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
