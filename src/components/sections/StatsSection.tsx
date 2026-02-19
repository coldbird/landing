import { Container } from "@/components/ui/Container";
import { STATS_ITEMS } from "@/config/content";
import type { StatItemData } from "@/types";

export function StatsSection(): React.JSX.Element {
  return (
    <section className="border-y border-surface bg-surface py-10 md:py-14">
      <Container>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {STATS_ITEMS.map((stat) => (
            <StatItem key={stat.label} data={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ─── Single stat item (SRP) ─── */

function StatItem({ data }: { readonly data: StatItemData }): React.JSX.Element {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-brand-accent md:text-4xl">{data.value}</p>
      <p className="mt-1 text-xs font-semibold tracking-wider text-text-primary uppercase">
        {data.label}
      </p>
      <p className="mt-1 text-xs leading-relaxed text-text-secondary">{data.description}</p>
    </div>
  );
}
