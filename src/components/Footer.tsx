import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram, ArrowUp, Check, Copy } from "lucide-react";

/* Footer (reference: navy footer): brand + tagline + one action on the left,
   link columns on the right, socials and fine print along the bottom. */

const EMAIL = "nirmalkathayat977@gmail.com";

const socialLinks = [
  { icon: Github, href: "https://github.com/nirmal-kathayat", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/nirmal-kathayat-983899314/", label: "LinkedIn" },
  { icon: Facebook, href: "https://www.facebook.com/nirmal.kathayat.14", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/nirmal__kathayat/", label: "Instagram" },
];

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "BusSewa", href: "https://bussewa.com", external: true },
      { label: "Hamtos Computers", href: "https://hamtos.com", external: true },
      { label: "Nexuguru", href: "https://nexuguru.com/", external: true },
      { label: "Nepal Outdoor Expeditions", href: "https://nepaloutdoorexpeditions.com/", external: true },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Email", href: `mailto:${EMAIL}` },
      { label: "WhatsApp", href: "https://wa.me/9779865746643", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/nirmal-kathayat-983899314/", external: true },
      { label: "Resume (PDF)", href: "/Nirmal-Kathayat-Resume.pdf", external: true },
    ],
  },
];

const Footer = () => {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="bg-[#15243d] text-[#e3e3e3] px-5 md:px-10 pt-16 pb-24 md:pb-28">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#98aaff] pl-1 pr-4 py-1 text-[#122134] font-black tracking-tight"
            >
              <img src="/profile.png" alt="" className="h-8 w-8 rounded-full object-cover object-top bg-white/40" />
              Nirmal Kathayat
            </a>
            <p className="mt-5 text-2xl font-extrabold tracking-[-0.02em] text-white">Web products. Built end to end.</p>

            <p className="mt-8">Got a role or a project in mind?</p>
            <div className="mt-3 flex max-w-md">
              <span className="flex-1 min-w-0 truncate rounded-l-[4px] border border-white/20 border-r-0 bg-white/5 px-4 h-[46px] leading-[46px] text-sm text-white/90">
                {EMAIL}
              </span>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 h-[46px] px-5 rounded-r-[4px] bg-[#00dc78] text-[#15243d] font-semibold hover:bg-[#1ff08e] transition-colors"
                aria-live="polite"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-bold text-white">{col.title}</p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        onClick={(e) => goTo(e, l.href)}
                        target={l.external ? "_blank" : undefined}
                        rel={l.external ? "noopener noreferrer" : undefined}
                        className="group relative inline-block hover:text-white transition-colors"
                      >
                        {l.label}
                        <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#00dc78] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={reduce ? undefined : { y: -3 }}
                className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-white/25 hover:ring-[#00dc78] hover:text-[#00dc78] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          <p className="text-sm">
            &copy; {new Date().getFullYear()} Nirmal Kathayat. <span className="font-semibold text-white">Designed &amp; built in Nepal.</span>
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            className="group inline-flex items-center gap-2 text-sm hover:text-white transition-colors self-start md:self-auto"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-white/25 group-hover:ring-[#00dc78] transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
