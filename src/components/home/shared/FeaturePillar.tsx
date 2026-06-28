import { Container } from "@/components/ui/Container";
import { OUTCOME_ICON_MAP } from "@/components/home/shared/icon-map";
import { OutcomeBadge } from "@/components/home/shared/OutcomeBadge";
import { ScreenshotFrame } from "@/components/home/shared/ScreenshotFrame";
import type { FeaturePillarData } from "@/types/home";

interface FeaturePillarProps {
  readonly pillar: FeaturePillarData;
}

/**
 * Alternating feature pillar: eyebrow + headline + 2–3 sub-benefits + 🎯 outcome,
 * paired with a product screenshot. Every pillar renders through this contract,
 * so they are fully interchangeable (Liskov).
 */
export function FeaturePillar({ pillar }: FeaturePillarProps): React.JSX.Element {
  const PillarIcon = OUTCOME_ICON_MAP[pillar.iconName];
  const imageFirst = pillar.side === "left";

  return (
    <section id={pillar.id} className="scroll-mt-24 py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy */}
          <div className={`reveal ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                <PillarIcon size={22} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-widest text-brand-light">
                {pillar.eyebrow}
              </span>
            </div>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {pillar.title}{" "}
              <span className="text-gradient-brand">{pillar.highlight}</span>
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
              {pillar.description}
            </p>

            <ul className="mt-8 space-y-5">
              {pillar.subBenefits.map((benefit) => {
                const BenefitIcon = OUTCOME_ICON_MAP[benefit.iconName];
                return (
                  <li key={benefit.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-brand-light ring-1 ring-white/10">
                      <BenefitIcon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-white/60">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <OutcomeBadge outcome={pillar.outcome} className="mt-8" />
          </div>

          {/* Screenshot */}
          <div
            className={`${imageFirst ? "lg:order-1 reveal-left" : "lg:order-2 reveal-right"}`}
          >
            <ScreenshotFrame
              src={pillar.screenshot.src}
              alt={pillar.screenshot.alt}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
