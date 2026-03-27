import { Zap } from "lucide-react";
import { SiInstagram, SiLinkedin, SiWhatsapp, SiX } from "react-icons/si";

const footerLinks = [
  {
    title: "About",
    links: ["About Axisgrad", "How It Works", "Testimonials", "Blog"],
  },
  {
    title: "Services",
    links: [
      "Profile Evaluation",
      "University Match",
      "Document Generator",
      "Visa Guide",
    ],
  },
  {
    title: "Resources",
    links: ["Scholarship Guide", "Country Guides", "Intake Calendar", "FAQ"],
  },
  {
    title: "Contact",
    links: ["Email Us", "WhatsApp Support", "Instagram", "LinkedIn"],
  },
];

const socialLinks = [
  { Icon: SiInstagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: SiLinkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { Icon: SiWhatsapp, label: "WhatsApp", href: "https://wa.me" },
  { Icon: SiX, label: "X", href: "https://x.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "axisgrad";

  return (
    <footer
      style={{
        background: "oklch(0.09 0.025 240)",
        borderTop: "1px solid oklch(0.18 0.035 240)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12 mb-12">
          <div className="md:w-64 flex-shrink-0 space-y-4">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "oklch(0.82 0.14 190)" }}
              >
                <Zap size={16} style={{ color: "oklch(0.10 0.028 240)" }} />
              </div>
              <span className="text-lg font-bold text-foreground">
                Axisgrad
              </span>
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "oklch(0.55 0.03 240)" }}
            >
              From Profile to Passport — Powered by AI. Your intelligent study
              abroad partner for the modern student.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  style={{
                    background: "oklch(0.14 0.033 240)",
                    border: "1px solid oklch(0.22 0.04 240)",
                    color: "oklch(0.55 0.03 240)",
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-semibold text-foreground mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        className="text-xs transition-colors hover:text-foreground"
                        style={{ color: "oklch(0.55 0.03 240)" }}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 text-xs"
          style={{
            borderTop: "1px solid oklch(0.16 0.035 240)",
            color: "oklch(0.45 0.03 240)",
          }}
        >
          <span>© {year} Axisgrad. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
