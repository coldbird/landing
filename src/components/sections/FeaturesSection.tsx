import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { FEATURES_ITEMS } from "@/config/content";
import {
  Activity,
  Flame,
  Globe,
  MoveRight,
  Shield,
  Zap,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  shield: Shield,
  zap: Activity,
  mail: Globe,
  "trending-up": Flame,
};

export function FeaturesSection(): React.JSX.Element {
  return (
    <Section id="features" className="bg-[#f3f3f3] py-24">
      <Container>
        {/* Heading */}
        <h2 className="reveal-blur text-left text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-5xl">
          What coldBirds Actually Does{" "}
          <span className="text-brand">That Nobody Else Can</span>
        </h2>

        {/* Features */}
        <div className="stagger-children mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {FEATURES_ITEMS.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName] || Zap;

            return (
              <div
                key={feature.title}
                className="reveal-slide-bounce relative flex items-start gap-6"
              >
                {/* Feature Content */}
                <div className="flex flex-1 flex-col items-start text-left">
                  {/* Large Icon */}
                  <Icon size={56} strokeWidth={1.5} className="text-brand" />

                  {/* Title */}
                  <h3 className="mt-6 text-sm font-bold tracking-widest uppercase text-black">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 max-w-[280px] text-sm leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </div>

                {/* Arrow (desktop only, hide on last item) */}
                {index < FEATURES_ITEMS.length - 1 && (
                  <div className="hidden lg:flex items-center h-full">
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
