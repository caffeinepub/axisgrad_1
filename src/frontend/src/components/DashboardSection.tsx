import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Building2, FileText, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const topUniversities = [
  {
    name: "University of Toronto",
    country: "🇨🇦",
    match: 94,
    program: "MSc Management",
  },
  {
    name: "University of Manchester",
    country: "🇬🇧",
    match: 92,
    program: "MBA",
  },
  { name: "RMIT University", country: "🇦🇺", match: 90, program: "MSc Finance" },
  { name: "TU Munich", country: "🇩🇪", match: 87, program: "MSc Data Science" },
];

const timelineSteps = [
  "Profile",
  "Shortlist",
  "Documents",
  "Application",
  "Visa",
  "Departure",
];

export default function DashboardSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="dashboard"
      ref={ref}
      className="py-20 px-4 sm:px-6"
      style={{ background: "oklch(0.11 0.030 240)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            My Axisgrad{" "}
            <span style={{ color: "oklch(0.82 0.14 190)" }}>Dashboard</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Track your profile, matches, and application progress in one view.
          </p>
        </div>

        <div
          className={`rounded-2xl border overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            background: "oklch(0.12 0.032 240)",
            borderColor: "oklch(0.82 0.14 190 / 0.2)",
            boxShadow:
              "0 0 40px oklch(0.82 0.14 190 / 0.08), 0 20px 60px oklch(0 0 0 / 0.4)",
          }}
        >
          <div
            className="flex items-center gap-3 px-4 py-3 border-b"
            style={{
              borderColor: "oklch(0.22 0.04 240)",
              background: "oklch(0.13 0.032 240)",
            }}
          >
            <div className="flex gap-1.5">
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.65 0.22 25)" }}
              />
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.78 0.17 90)" }}
              />
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: "oklch(0.65 0.20 142)" }}
              />
            </div>
            <div
              className="flex-1 max-w-sm mx-auto h-7 rounded-md flex items-center px-3"
              style={{
                background: "oklch(0.16 0.035 240)",
                border: "1px solid oklch(0.22 0.04 240)",
              }}
            >
              <span className="text-xs text-muted-foreground">
                app.axisgrad.ai/dashboard
              </span>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Profile Score */}
            <div
              className="rounded-xl p-5 flex flex-col items-center text-center space-y-3"
              style={{
                background: "oklch(0.14 0.033 240)",
                border: "1px solid oklch(0.22 0.04 240)",
              }}
            >
              <p className="text-sm font-semibold text-muted-foreground">
                Profile Score
              </p>
              <div className="relative w-24 h-24">
                <svg
                  className="w-full h-full -rotate-90"
                  viewBox="0 0 36 36"
                  aria-label="Profile score: 85 out of 100"
                >
                  <title>Profile score chart</title>
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="oklch(0.20 0.04 240)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9"
                    fill="none"
                    stroke="oklch(0.82 0.14 190)"
                    strokeWidth="3"
                    strokeDasharray="85, 100"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 4px oklch(0.82 0.14 190 / 0.6))",
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-foreground">85</span>
                  <span className="text-xs text-muted-foreground">/ 100</span>
                </div>
              </div>
              <span
                className="text-sm font-semibold px-3 py-1 rounded-full"
                style={{
                  background: "oklch(0.82 0.14 190 / 0.15)",
                  color: "oklch(0.82 0.14 190)",
                }}
              >
                Strong Profile
              </span>
              <Progress value={85} className="w-full h-1.5" />
            </div>

            {/* Top Universities */}
            <div
              className="rounded-xl p-5 space-y-3"
              style={{
                background: "oklch(0.14 0.033 240)",
                border: "1px solid oklch(0.22 0.04 240)",
              }}
            >
              <p className="text-sm font-semibold text-muted-foreground mb-2">
                Top Matches
              </p>
              {topUniversities.map((uni, i) => (
                <div
                  key={uni.name}
                  className="flex items-center justify-between"
                  data-ocid={`dashboard.item.${i + 1}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-base">{uni.country}</span>
                    <div>
                      <p className="text-xs font-medium text-foreground leading-tight">
                        {uni.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {uni.program}
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background: `oklch(0.82 0.14 190 / ${0.1 + (uni.match - 80) * 0.01})`,
                      color: "oklch(0.82 0.14 190)",
                    }}
                  >
                    {uni.match}%
                  </span>
                </div>
              ))}
            </div>

            {/* Application Timeline */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "oklch(0.14 0.033 240)",
                border: "1px solid oklch(0.22 0.04 240)",
              }}
            >
              <p className="text-sm font-semibold text-muted-foreground mb-4">
                Application Timeline
              </p>
              <div className="space-y-3">
                {timelineSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                      style={{
                        background:
                          i < 2
                            ? "oklch(0.82 0.14 190)"
                            : "oklch(0.20 0.04 240)",
                        color:
                          i < 2
                            ? "oklch(0.10 0.028 240)"
                            : "oklch(0.50 0.03 240)",
                      }}
                    >
                      {i < 2 ? "✓" : i + 1}
                    </div>
                    <span
                      className="text-xs"
                      style={{
                        color:
                          i < 2
                            ? "oklch(0.82 0.14 190)"
                            : i === 2
                              ? "oklch(0.90 0.01 240)"
                              : "oklch(0.50 0.03 240)",
                      }}
                    >
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 flex flex-wrap gap-3">
            <Button
              className="rounded-xl text-sm font-semibold"
              style={{
                background: "oklch(0.82 0.14 190)",
                color: "oklch(0.10 0.028 240)",
              }}
              data-ocid="dashboard.generate_sop.button"
              onClick={() =>
                document
                  .getElementById("documents")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <FileText size={15} className="mr-2" /> Generate SOP
            </Button>
            <Button
              variant="outline"
              className="rounded-xl text-sm btn-outline-cyan"
              data-ocid="dashboard.shortlist.button"
            >
              <Building2 size={15} className="mr-2" /> Shortlist Universities
            </Button>
            <Button
              variant="outline"
              className="rounded-xl text-sm btn-outline-cyan"
              data-ocid="dashboard.apply.button"
            >
              <Send size={15} className="mr-2" /> Start Application
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
