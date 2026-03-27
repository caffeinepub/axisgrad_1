import {
  BookOpen,
  Brain,
  Building2,
  CheckSquare,
  FileText,
  Plane,
  Stamp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: Brain,
    title: "Profile Evaluation",
    description:
      "AI analyzes your marks, budget, and goals to generate your profile score.",
    prompt:
      "Evaluate my profile — I want to know my profile score and which universities I can target.",
  },
  {
    icon: BookOpen,
    title: "Course Selection",
    description:
      "Suggests best-fit programs based on your academic background and interests.",
    prompt:
      "Help me choose the best course based on my academic background and career goals.",
  },
  {
    icon: Building2,
    title: "University Shortlisting",
    description:
      "Curated university list based on your profile, budget, and match percentage.",
    prompt:
      "Shortlist universities for me based on my profile, budget, and target country.",
  },
  {
    icon: FileText,
    title: "SOP & LOR Generator",
    description:
      "AI-generated, editable Statements of Purpose and Letters of Recommendation.",
    prompt:
      "Generate a Statement of Purpose (SOP) for my target university and program.",
  },
  {
    icon: CheckSquare,
    title: "Application Assistance",
    description:
      "End-to-end application support from shortlisting to final submission.",
    prompt: "Guide me step-by-step through the university application process.",
  },
  {
    icon: Stamp,
    title: "Visa Guidance",
    description: "Step-by-step visa guidance for every destination country.",
    prompt:
      "Explain the visa process and requirements for my target study destination.",
  },
  {
    icon: Plane,
    title: "Departure Preparation",
    description:
      "Pre-departure checklist, travel tips, and on-arrival support.",
    prompt:
      "Give me a pre-departure checklist and tips for moving abroad as an international student.",
  },
];

interface FeaturesSectionProps {
  onFeatureClick?: (prompt: string) => void;
}

export default function FeaturesSection({
  onFeatureClick,
}: FeaturesSectionProps) {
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
      id="features"
      ref={ref}
      className="py-20 px-4 sm:px-6"
      style={{ background: "oklch(0.10 0.028 240)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-14 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
            Everything You Need to{" "}
            <span style={{ color: "oklch(0.82 0.14 190)" }}>Study Abroad</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            One AI platform. Seven powerful services. Your complete study abroad
            journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <button
              type="button"
              key={f.title}
              onClick={() => onFeatureClick?.(f.prompt)}
              className={`glassmorphism rounded-2xl p-5 card-hover transition-all duration-700 text-left group relative overflow-hidden cursor-pointer ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
              data-ocid={`features.item.${i + 1}`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: "oklch(0.82 0.14 190 / 0.1)",
                  border: "1px solid oklch(0.82 0.14 190 / 0.3)",
                }}
              >
                <f.icon size={20} style={{ color: "oklch(0.82 0.14 190)" }} />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {f.description}
              </p>
              <div
                className="absolute bottom-0 left-0 right-0 h-0 group-hover:h-9 overflow-hidden transition-all duration-300 flex items-center justify-center text-xs font-semibold rounded-b-2xl"
                style={{
                  background: "oklch(0.82 0.14 190 / 0.15)",
                  color: "oklch(0.82 0.14 190)",
                  borderTop: "1px solid oklch(0.82 0.14 190 / 0.2)",
                }}
              >
                Ask AI →
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
