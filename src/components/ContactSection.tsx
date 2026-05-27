import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "nirmalkathayat977@gmail.com",
    href: "mailto:nirmalkathayat977@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+977 9865746643",
    href: "tel:+9779865746643",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Balkumari, Lalitpur, Nepal",
    href: null,
  },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 section-dots opacity-20 pointer-events-none" aria-hidden="true" />
      {/* Subtle radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "hsl(var(--primary) / 0.04)", filter: "blur(80px)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-6 max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-xs uppercase tracking-widest mb-4">
            05. What's Next?
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Get In Touch
          </h2>
          <p className="text-muted-foreground mb-2 leading-relaxed">
            I'm currently open to new opportunities and collaborations. Whether you have a project
            idea, a question, or just want to say hi — my inbox is always open!
          </p>
          <p className="text-muted-foreground/60 text-sm mb-10 leading-relaxed">
            Available for full-time remote or long-term contract roles. I work in the GMT+5:45
            timezone (Lalitpur, Nepal).
          </p>

          {/* Contact info cards */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 flex-wrap">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              const inner = (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/60 backdrop-blur-sm hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 group">
                  <Icon className="w-4 h-4 text-primary shrink-0" />
                  <div className="text-left">
                    <div className="text-[10px] text-muted-foreground/55 font-mono uppercase tracking-wide">
                      {item.label}
                    </div>
                    <div className="text-xs text-foreground font-medium group-hover:text-primary transition-colors duration-200">
                      {item.value}
                    </div>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={i} href={item.href}>{inner}</a>
              ) : (
                <div key={i}>{inner}</div>
              );
            })}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:nirmalkathayat977@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-primary/25"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>
            <a
              href="https://wa.me/9779865746643?text=Hi Nirmal, I'd like to get in touch with you."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border bg-card/40 text-foreground font-semibold hover:border-primary/50 hover:text-primary hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
