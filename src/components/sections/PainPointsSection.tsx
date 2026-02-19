import { TrendingDown, DollarSign, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { PAIN_POINTS_HEADING, PAIN_POINTS_ITEMS } from "@/config/content";
import type { PainPointData } from "@/types";

const ICONS = [TrendingDown, DollarSign, BarChart3] as const;

export function PainPointsSection(): React.JSX.Element {
  return (
    <Section background="light">
      <Container>
        <SectionHeading title={PAIN_POINTS_HEADING} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PAIN_POINTS_ITEMS.map((item, index) => (
            <PainPointCard key={item.title} {...item} Icon={ICONS[index]} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ── Sub-component: single pain point card ── */

interface PainPointCardProps extends PainPointData {
  readonly Icon: React.ComponentType<{ size?: number; className?: string }>;
}

function PainPointCard({
  title,
  description,
  Icon,
}: PainPointCardProps): React.JSX.Element {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-8 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Decorative circle */}
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />

      <div className="relative">
        {/* Icon */}
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <Icon size={28} className="text-white" />
        </div>

        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/80">{description}</p>
      </div>
    </div>
  );
}
