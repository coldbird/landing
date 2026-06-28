import { Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OUTCOME_ICON_MAP } from "@/components/home/shared/icon-map";
import { TRUST_CONTENT, TRUST_PRICE_LOCK } from "@/config/home-content";

/** 💙 Pre-launch trust — built by the coldBirds infra team (NOT a testimonial wall). */
export function TrustSection(): React.JSX.Element {
  const { eyebrow, title, highlight, subtitle, points } = TRUST_CONTENT;

  return (
    <section className="bg-surface-deep scroll-mt-24 border-y border-white/5 py-16 md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="reveal text-sm font-semibold uppercase tracking-widest text-brand-light">
            {eyebrow}
          </span>
          <h2 className="reveal mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title} <span className="text-gradient-brand">{highlight}</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg text-white/70">
            {subtitle}
          </p>
        </div>

        <div className="stagger-children mt-14 grid gap-6 sm:grid-cols-2">
          {points.map((point) => {
            const Icon = OUTCOME_ICON_MAP[point.iconName];
            return (
              <div
                key={point.title}
                className="reveal glass-card glass-card-hover flex gap-4 rounded-2xl p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/60">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mx-auto mt-10 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-brand-light/20 bg-brand-light/5 px-6 py-4 text-center">
          <Lock
            size={18}
            className="shrink-0 text-brand-light"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-white/80">{TRUST_PRICE_LOCK}</p>
        </div>
      </Container>
    </section>
  );
}
