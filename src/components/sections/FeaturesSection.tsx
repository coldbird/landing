import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import {
  AlertTriangle,
  Mail,
  MoveRight,
  Settings,
  TrendingUp,
} from "lucide-react";

export function FeaturesSection(): React.JSX.Element {
  const FEATURES = [
    {
      title: "ONE-CLICK MAILBOX SETUP",
      description:
        "Up and running in minutes, not days. No complex configuration required.",
      icon: Mail,
    },
    {
      title: "ELASTIC PRICING",
      description:
        "Up and running in minutes, not days. No complex configuration required.",
      icon: TrendingUp,
    },
    {
      title: "ISOLATED SETUP",
      description:
        "Up and running in minutes, not days. No complex configuration required.",
      icon: Settings,
    },
    {
      title: "AUTOMATED WARNINGS",
      description:
        "Up and running in minutes, not days. No complex configuration required.",
      icon: AlertTriangle,
    },
  ];

  return (
    <Section id="features" className="bg-[#f3f3f3] py-24">
      <Container>
        {/* Heading */}
        <h2 className="text-left text-4xl font-semibold tracking-tight text-black lg:text-5xl">
          Built for Stability, Scale, and Peace of Mind
        </h2>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="relative flex items-start gap-6"
              >
                {/* Feature Content */}
                <div className="flex flex-1 flex-col items-start text-left">
                  {/* Large Icon */}
                  <Icon size={56} strokeWidth={1.5} className="text-black" />

                  {/* Title */}
                  <h3 className="mt-6 text-sm font-bold tracking-widest uppercase text-black">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </div>

                {/* Arrow (desktop only, hide on last item) */}
                {index < FEATURES.length - 1 && (
                  <div className="hidden lg:flex items-center  h-full">
                    <MoveRight
                      size={24}
                      strokeWidth={1.5}
                      className="text-black"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
