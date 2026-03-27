import { Building2, FileText, Plane, Send, Stamp, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    icon: User,
    title: "Profile Evaluation",
    description:
      "AI evaluates your GPA, test scores, budget, and goals to create your profile score.",
    status: "Done",
    date: "Sep–Oct",
  },
  {
    icon: Building2,
    title: "University Shortlisting",
    description:
      "Get a curated list of universities based on your profile and match percentage.",
    status: "Done",
    date: "Oct–Nov",
  },
  {
    icon: FileText,
    title: "Document Preparation",
    description:
      "Generate SOP, LOR, and gather transcripts. AI assists in editing and polishing.",
    status: "In Progress",
    date: "Nov–Dec",
  },
  {
    icon: Send,
    title: "Application Submission",
    description:
      "Submit applications to shortlisted universities before their deadlines.",
    status: "Upcoming",
    date: "Jan–Mar",
  },
  {
    icon: Stamp,
    title: "Visa Application",
    description:
      "After receiving offer letters, apply for student visa with AI-guided checklist.",
    status: "Upcoming",
    date: "Apr–Jun",
  },
  {
    icon: Plane,
    title: "Pre-Departure Prep",
    description:
      "Final checklist: accommodation, travel insurance, forex, and departure essentials.",
    status: "Upcoming",
    date: "Jun–Aug",
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Done: { bg: "oklch(0.82 0.14 190 / 0.15)", text: "oklch(0.82 0.14 190)" },
  "In Progress": {
    bg: "oklch(0.65 0.18 230 / 0.15)",
    text: "oklch(0.65 0.18 230)",
  },
  Upcoming: { bg: "oklch(0.22 0.04 240)", text: "oklch(0.50 0.03 240)" },
};

export default function TimelineSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="timeline"
      ref={ref}
      className="py-20 px-4 sm:px-6"
      style={{ background: "oklch(0.11 0.030 240)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            Your Application{" "}
            <span style={{ color: "oklch(0.82 0.14 190)" }}>Journey</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Track every step from profile to passport.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.82 0.14 190 / 0.5) 0%, oklch(0.82 0.14 190 / 0.1) 100%)",
            }}
          />

          <div className="space-y-8">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`relative flex items-start gap-4 sm:gap-0 transition-all duration-700 ${
                  visible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                } ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
                data-ocid={`timeline.item.${i + 1}`}
              >
                {/* Content */}
                <div
                  className={`w-full sm:w-5/12 pl-14 sm:pl-0 ${i % 2 === 0 ? "sm:pr-10 sm:text-right" : "sm:pl-10"}`}
                >
                  <div className="glassmorphism rounded-xl p-4 card-hover inline-block w-full">
                    <div
                      className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "sm:justify-end" : ""}`}
                    >
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{
                          background: statusColors[step.status].bg,
                          color: statusColors[step.status].text,
                        }}
                      >
                        {step.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {step.date}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Icon dot on the line */}
                <div
                  className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      step.status === "Upcoming"
                        ? "oklch(0.16 0.035 240)"
                        : "oklch(0.82 0.14 190 / 0.15)",
                    border: `2px solid ${step.status === "Upcoming" ? "oklch(0.22 0.04 240)" : "oklch(0.82 0.14 190 / 0.6)"}`,
                    boxShadow:
                      step.status !== "Upcoming"
                        ? "0 0 12px oklch(0.82 0.14 190 / 0.3)"
                        : "none",
                  }}
                >
                  <step.icon
                    size={18}
                    style={{
                      color:
                        step.status === "Upcoming"
                          ? "oklch(0.45 0.03 240)"
                          : "oklch(0.82 0.14 190)",
                    }}
                  />
                </div>

                {/* Spacer for other side */}
                <div className="hidden sm:block sm:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
