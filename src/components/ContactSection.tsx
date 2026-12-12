import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";

/* Contact (reference: the closing section): a huge two-tone heading with the
   accent line in green, one primary CTA, short reassurance lines and a row of
   text links — plus a floating "message" card on the right instead of a product shot. */

const POWER3_OUT = [0.215, 0.61, 0.355, 1] as const;
const EMAIL = "nirmalkathayat977@gmail.com";
const WHATSAPP = "https://wa.me/9779865746643?text=Hi Nirmal, I'd like to get in touch with you.";

const MessageCard = () => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      animate={reduce ? undefined : { y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-full max-w-[460px]"
      aria-hidden
    >
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(circle,rgba(0,220,120,0.25),transparent_65%)] blur-2xl" />

      {/* Incoming message */}
      <div className="rounded-3xl bg-[#122948] text-white p-6 shadow-[0_40px_80px_-30px_rgba(7,49,80,0.6)] ring-1 ring-white/10">
        <div className="flex items-center gap-3">
          <img src="/profile.png" alt="" className="h-11 w-11 rounded-full object-cover object-top bg-white/10 ring-2 ring-[#00dc78]" />
          <div className="flex-1">
            <p className="font-bold leading-tight">Nirmal Kathayat</p>
            <p className="text-xs text-[#5fe0c0] flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00dc78]" /> Usually replies within a day
            </p>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold">GMT+5:45</span>
        </div>

        <div className="mt-6 space-y-3">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: POWER3_OUT }}
            className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-[#00dc78] text-[#0b1a2b] px-4 py-2.5 text-sm font-medium"
          >
            Hi Nirmal! We need a Laravel + React dev for our product. Free for a chat?
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1.1, ease: POWER3_OUT }}
            className="max-w-[80%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5 text-sm"
          >
            Absolutely — tell me about it. 🚀
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.7 }}
            className="inline-flex items-center gap-1 rounded-2xl bg-white/10 px-4 py-3"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-white/70"
                animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Floating availability chip */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6, ease: POWER3_OUT }}
        className="absolute -right-3 md:-right-8 -bottom-8 rounded-2xl bg-card text-card-foreground px-4 py-3 shadow-[0_20px_40px_-16px_rgba(7,49,80,0.4)] ring-1 ring-border"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Status</p>
        <p className="mt-0.5 flex items-center gap-2 font-bold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#00dc78] opacity-60 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00dc78]" />
          </span>
          Open to work
        </p>
      </motion.div>
    </motion.div>
  );
};

const ContactSection = () => {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: POWER3_OUT } },
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-background px-5 md:px-10 py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-16 lg:gap-10 items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p variants={item} className="text-[13px] font-semibold uppercase tracking-[0.08em]">
            Get in touch
          </motion.p>
          <motion.h2
            id="contact-title"
            variants={item}
            className="mt-3 text-[44px] sm:text-6xl lg:text-[76px] font-extrabold leading-[1.03] tracking-[-0.04em]"
          >
            <span className="block">Let's build</span>
            <span className="block text-[#00c96d]">something great.</span>
          </motion.h2>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            Open to full-time remote roles, long-term contracts and interesting freelance projects. Have an idea or a
            question? My inbox is always open.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center justify-center gap-2 h-[50px] min-w-[220px] px-8 rounded-[4px] bg-[#00dc78] text-[#15243d] font-semibold hover:bg-[#1ff08e] hover:-translate-y-0.5 transition-[background-color,transform] duration-300"
            >
              <Mail className="w-4 h-4" />
              Send Email
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-[50px] px-6 rounded-[4px] border border-foreground/30 font-semibold hover:border-foreground transition-colors duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-6 space-y-2.5 text-muted-foreground">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#00c96d]" aria-hidden />
              <a href={`mailto:${EMAIL}`} className="hover:text-foreground transition-colors">{EMAIL}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#00c96d]" aria-hidden />
              <a href="tel:+9779865746643" className="hover:text-foreground transition-colors">+977 9865746643</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#00c96d]" aria-hidden />
              Balkumari, Lalitpur, Nepal
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#00c96d]" aria-hidden />
              GMT+5:45 · overlaps with Europe, Middle East and Asia
            </li>
          </motion.ul>

          <motion.p variants={item} className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href="/Nirmal-Kathayat-Resume.pdf" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-[#00b865]">Resume (PDF)</a>
            <a href="https://www.linkedin.com/in/nirmal-kathayat-983899314/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#00b865]">LinkedIn</a>
            <a href="https://github.com/nirmal-kathayat" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#00b865]">GitHub</a>
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          variants={item}
        >
          <MessageCard />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
