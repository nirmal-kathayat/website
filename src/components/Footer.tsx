import { Github, Linkedin, Facebook, Instagram } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/nirmal-kathayat",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/nirmal-kathayat-983899314/",
    label: "LinkedIn",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/nirmal.kathayat.14",
    label: "Facebook",
  },
  {
    icon: Instagram,
    href: "https://www.instagram.com/nirmal__kathayat/",
    label: "Instagram",
  },
];

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-5">
          {/* Social links */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-xl border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/8 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-1.5 text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Nirmal Kathayat. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/45 font-mono">
              Designed & Built by Nirmal Kathayat
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
