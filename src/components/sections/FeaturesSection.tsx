import { Mail, TrendingUp, Shield, Zap, MoveRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { FEATURES_HEADING, FEATURES_ITEMS } from "@/config/content";
import type { FeatureData, FeatureIconName } from "@/types";

const ICON_MAP: Record<FeatureIconName, React.ComponentType<{ size?: number; className?: string }>> = {
  mail: Mail,
  "trending-up": TrendingUp,
  shield: Shield,
  zap: Zap,
};

export function FeaturesSection(): React.JSX.Element {
  return (
    <Section id="features">
      <Container>
        <SectionHeading
          title={FEATURES_HEADING.title}
          highlight={FEATURES_HEADING.highlight}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {FEATURES_ITEMS.map((feature, index) => (
            <div key={feature.title} className="flex items-start gap-2">
              <FeatureCard {...feature} />
              {/* Arrow connector (desktop only, not on last item) */}
              {index < FEATURES_ITEMS.length - 1 && (
                <div className="hidden shrink-0 self-center lg:block">
                  <MoveRight size={20} className="text-text-muted" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ── Sub-component: single feature card ── */

function FeatureCard({ title, description, iconName }: FeatureData): React.JSX.Element {
  const Icon = ICON_MAP[iconName];

  return (
    <div className="flex flex-1 flex-col items-center text-center">
      {/* Icon circle */}
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand/10">
        <Icon size={26} className="text-brand" />
      </div>

      <h3 className="text-xs font-bold tracking-widest text-text-primary uppercase">
        {title}
      </h3>
      <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}
