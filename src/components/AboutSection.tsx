import { motion } from "framer-motion";

const stats = [
  { value: "3+",  label: "Years Experience" },
  { value: "6+",  label: "Projects Built" },
  { value: "15+", label: "Technologies" },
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
              I'm a{" "}
              <span className="text-foreground font-medium">Laravel Backend Engineer</span> based in{" "}
              <span className="text-foreground font-medium">Kathmandu, Nepal</span>, with about{" "}
              <span className="text-foreground font-medium">3 years</span> building and owning
              production systems for transport, e-commerce, education, and tourism. I specialize in
              RESTful APIs, MySQL optimization, Redis caching, and reliable money-handling flows.
            </p>
            <p>
              Currently at{" "}
              <span className="text-foreground font-medium">
                Diyalo Technologies (BusSewa)
              </span>
              , I own booking and CRM backend modules — concurrent seat reservation, idempotent
              payment callbacks, and queue-driven refund automation. Previously at{" "}
              <span className="text-foreground font-medium">Ftech Business and Solutions</span>, I
              shipped Laravel applications end to end for local and international clients.
            </p>
            <p>
              I completed my{" "}
              <span className="text-foreground font-medium">Bachelor of Computer Application</span> at
              Kathford International College of Engineering and Management, and hold certificates in
              Front-End Development with React.js, JavaScript Fundamentals, and UI Design with Figma.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
