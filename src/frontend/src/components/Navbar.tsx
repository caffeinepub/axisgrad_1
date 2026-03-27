import { Button } from "@/components/ui/button";
import { Menu, Moon, Search, Sun, X, Zap } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const navLinks = [
  "Explore",
  "University Match",
  "Resources",
  "Community",
  "Premium",
];

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const sectionMap: Record<string, string> = {
    Explore: "features",
    "University Match": "dashboard",
    Resources: "timeline",
    Community: "cta",
    Premium: "cta",
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "oklch(0.82 0.14 190)" }}
          >
            <Zap size={16} style={{ color: "oklch(0.10 0.028 240)" }} />
          </div>
          <span className="text-lg font-bold text-foreground">Axisgrad</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link}
              onClick={() => scrollTo(sectionMap[link])}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              data-ocid={`nav.${link.toLowerCase().replace(" ", "_")}.link`}
            >
              {link}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            aria-label="Search"
            className="w-9 h-9 hidden sm:flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search size={17} />
          </button>
          <button
            type="button"
            className="hidden sm:flex btn-outline-cyan px-4 py-1.5 rounded-full text-sm font-medium"
            data-ocid="nav.login.button"
          >
            Login
          </button>
          <Button
            size="sm"
            className="rounded-full px-4 font-semibold text-sm"
            style={{
              background: "oklch(0.82 0.14 190)",
              color: "oklch(0.10 0.028 240)",
            }}
            onClick={() => scrollTo("chat-section")}
            data-ocid="nav.get_started.button"
          >
            Get Started
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 pb-4">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link}
              onClick={() => scrollTo(sectionMap[link])}
              className="block w-full text-left py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              {link}
            </button>
          ))}
          <div className="flex gap-2 mt-3">
            <button
              type="button"
              className="btn-outline-cyan flex-1 py-2 rounded-full text-sm"
            >
              Login
            </button>
            <Button
              size="sm"
              className="flex-1 rounded-full"
              style={{
                background: "oklch(0.82 0.14 190)",
                color: "oklch(0.10 0.028 240)",
              }}
              onClick={() => scrollTo("chat-section")}
            >
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
