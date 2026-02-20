import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PAIN_POINTS_HEADING, PAIN_POINTS_ITEMS } from "@/config/content";
import type { PainPointData } from "@/types";
import { BarChart3, DollarSign, TrendingDown } from "lucide-react";
import Image from "next/image";

const ICONS = [TrendingDown, DollarSign, BarChart3] as const;

export function PainPointsSection(): React.JSX.Element {
  return (
    <Section>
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
    <div className="group relative overflow-hidden rounded-2xl bg-brand p-8 text-white shadow-[0_12px_30px_rgba(15,23,42,0.12)] transition-transform duration-300 hover:-translate-y-1">
      <Image
        src="/assets/cardcloud.png"
        alt=""
        width={320}
        height={180}
        className="w-full pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-7 opacity-40 scale-110
        "
        aria-hidden="true"
      />

      <div className="relative z-10 text-center">
        <div className="mb-18 w-full
        ">
          <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/50">
            <Icon size={24} className="text-white" />
          </div>
        </div>

        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/90">
          {description}
        </p>
      </div>
    </div>
  );
}
