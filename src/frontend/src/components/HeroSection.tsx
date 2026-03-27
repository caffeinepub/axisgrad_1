import { Send, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

interface HeroProps {
  onSubmit: (message: string) => void;
}

const examplePrompts = [
  "I have 60% in BCom, what countries can I apply?",
  "Suggest universities in UK under 20 lakhs",
  "Generate SOP for MSc Management",
];

export default function HeroSection({ onSubmit }: HeroProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    if (!input.trim()) return;
    onSubmit(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center hero-gradient dot-pattern overflow-hidden pt-16"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.14 190), transparent)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.18 230), transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border"
              style={{
                borderColor: "oklch(0.82 0.14 190 / 0.4)",
                background: "oklch(0.82 0.14 190 / 0.08)",
                color: "oklch(0.82 0.14 190)",
              }}
            >
              <Sparkles size={12} />
              From Profile to Passport — Powered by AI
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground">
              Your AI Study
              <br />
              <span
                style={{ color: "oklch(0.82 0.14 190)" }}
                className="text-glow-cyan"
              >
                Abroad Partner
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-lg leading-relaxed">
              From profile evaluation to visa approval — everything powered by
              AI. Get instant guidance tailored to your academic background and
              goals.
            </p>

            <div
              className="relative rounded-2xl border transition-all duration-300 glow-cyan-sm"
              style={{
                background: "oklch(0.13 0.032 240 / 0.9)",
                borderColor: "oklch(0.82 0.14 190 / 0.5)",
              }}
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={3}
                placeholder="Describe your academic background, budget, and preferred country..."
                className="w-full bg-transparent px-4 pt-4 pb-12 text-sm text-foreground placeholder:text-muted-foreground resize-none outline-none rounded-2xl"
                data-ocid="hero.input"
              />
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: "oklch(0.82 0.14 190)" }}
                  />
                  Chatting with AI Agent…
                </span>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!input.trim()}
                className="absolute bottom-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 disabled:opacity-40"
                style={{
                  background: input.trim()
                    ? "oklch(0.82 0.14 190)"
                    : "oklch(0.22 0.04 240)",
                  color: input.trim()
                    ? "oklch(0.10 0.028 240)"
                    : "oklch(0.50 0.03 240)",
                }}
                data-ocid="hero.submit_button"
              >
                <Send size={15} />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((prompt, i) => (
                  <button
                    type="button"
                    key={prompt}
                    onClick={() => {
                      setInput(prompt);
                      textareaRef.current?.focus();
                    }}
                    className="text-xs px-3 py-1.5 rounded-full border transition-all hover:scale-105"
                    style={{
                      borderColor: "oklch(0.82 0.14 190 / 0.3)",
                      background: "oklch(0.82 0.14 190 / 0.06)",
                      color: "oklch(0.82 0.14 190 / 0.9)",
                    }}
                    data-ocid={`hero.prompt.${i + 1}`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center relative">
            <GlobeDecoration />
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobeDecoration() {
  return (
    <div className="relative w-96 h-96 animate-float">
      <div
        className="absolute inset-0 rounded-full border-2 animate-spin-slow opacity-30"
        style={{ borderColor: "oklch(0.82 0.14 190 / 0.4)" }}
      />
      <div
        className="absolute inset-6 rounded-full border animate-spin-slow opacity-20"
        style={{
          borderColor: "oklch(0.65 0.18 230 / 0.5)",
          animationDirection: "reverse",
          animationDuration: "15s",
        }}
      />
      <div
        className="absolute inset-12 rounded-full glow-cyan"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, oklch(0.20 0.06 220), oklch(0.12 0.04 240))",
          border: "1px solid oklch(0.82 0.14 190 / 0.4)",
        }}
      >
        <svg
          className="w-full h-full opacity-30"
          viewBox="0 0 200 200"
          aria-hidden="true"
        >
          <title>Globe wireframe decoration</title>
          <ellipse
            cx="100"
            cy="100"
            rx="98"
            ry="98"
            fill="none"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="60"
            ry="98"
            fill="none"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="20"
            ry="98"
            fill="none"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
          <line
            x1="2"
            y1="100"
            x2="198"
            y2="100"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="98"
            ry="40"
            fill="none"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="98"
            ry="70"
            fill="none"
            stroke="oklch(0.82 0.14 190)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {[
        { label: "AI", style: { top: "5%", left: "20%" }, delay: "0s" },
        { label: "ML", style: { top: "15%", right: "10%" }, delay: "0.5s" },
        { label: "SOP", style: { bottom: "20%", left: "5%" }, delay: "1s" },
        {
          label: "VISA",
          style: { bottom: "10%", right: "20%" },
          delay: "1.5s",
        },
      ].map((tile) => (
        <div
          key={tile.label}
          className="absolute px-3 py-1.5 rounded-lg text-xs font-bold border"
          style={{
            ...tile.style,
            background: "oklch(0.13 0.032 240 / 0.9)",
            borderColor: "oklch(0.82 0.14 190 / 0.4)",
            color: "oklch(0.82 0.14 190)",
            animation: `float 4s ease-in-out ${tile.delay} infinite`,
            boxShadow: "0 0 10px oklch(0.82 0.14 190 / 0.2)",
          }}
        >
          {tile.label}
        </div>
      ))}
    </div>
  );
}
