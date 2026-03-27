import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

interface CTAProps {
  onTryAI: () => void;
}

export default function CTASection({ onTryAI }: CTAProps) {
  return (
    <section
      id="cta"
      className="py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.82 0.14 190 / 0.08) 0%, transparent 70%), oklch(0.10 0.028 240)",
      }}
    >
      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "oklch(0.82 0.14 190)" }}
      />

      <div className="max-w-2xl mx-auto text-center relative">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold border mb-6"
          style={{
            borderColor: "oklch(0.82 0.14 190 / 0.4)",
            background: "oklch(0.82 0.14 190 / 0.08)",
            color: "oklch(0.82 0.14 190)",
          }}
        >
          <Sparkles size={12} />
          Join 10,000+ students already on Axisgrad
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground mb-4 leading-tight">
          Start your journey{" "}
          <span style={{ color: "oklch(0.82 0.14 190)" }}>in seconds</span>
        </h2>

        <p className="text-muted-foreground text-base sm:text-lg mb-10 leading-relaxed">
          Join thousands of students who found their dream university with
          Axisgrad AI. Get your profile evaluated, universities shortlisted, and
          documents ready — instantly.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            size="lg"
            onClick={onTryAI}
            className="rounded-full px-8 text-base font-bold glow-cyan-sm transition-all hover:scale-105"
            style={{
              background: "oklch(0.82 0.14 190)",
              color: "oklch(0.10 0.028 240)",
            }}
            data-ocid="cta.try_ai.button"
          >
            Try AI Now <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 text-base btn-outline-cyan"
            onClick={() =>
              document
                .getElementById("features")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            data-ocid="cta.explore.button"
          >
            Explore Features
          </Button>
        </div>
      </div>
    </section>
  );
}
