import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SalesButton } from "@/components/ui/SalesButton";
import { CheckItem } from "@/components/home/shared/CheckItem";
import { PRICING_PLAN } from "@/config/home-content";
import { CTA_LINKS } from "@/config/site";

/** 💚 Pricing — single $20/mo card, every feature, 15-day free trial. */
export function PricingSection(): React.JSX.Element {
  const plan = PRICING_PLAN;

  return (
    <section id="pricing" className="scroll-mt-24 py-16 md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="reveal text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            One plan.{" "}
            <span className="text-gradient-brand">Everything included.</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg text-white/70">
            {plan.tagline}
          </p>
        </div>

        <div className="reveal-scale mx-auto mt-12 max-w-2xl">
          <div className="glass-card glow-blue rounded-3xl p-8 md:p-10">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-brand-light">
                {plan.name}
              </span>
              <div className="flex items-end justify-center gap-1">
                <span className="text-6xl font-bold text-white">
                  {plan.price}
                </span>
                <span className="mb-2 text-lg text-white/60">
                  {plan.period}
                </span>
              </div>
              <span className="rounded-full border border-brand-accent/30 bg-brand-accent/10 px-4 py-1.5 text-sm font-medium text-brand-accent">
                {plan.trialNote}
              </span>
            </div>

            <ul className="mt-8 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
              {plan.features.map((feature) => (
                <CheckItem key={feature}>{feature}</CheckItem>
              ))}
            </ul>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                href={CTA_LINKS.startTrial}
                external
                variant="glow"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                {plan.ctaLabel}
              </Button>
              <SalesButton
                variant="glass"
                size="lg"
                className="w-full rounded-full sm:w-auto"
                source="pricing"
              >
                {plan.secondaryCtaLabel}
              </SalesButton>
            </div>

            <div className="mt-8 space-y-2 border-t border-white/10 pt-6">
              {plan.footnotes.map((note) => (
                <p key={note} className="text-xs leading-relaxed text-white/50">
                  {note}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
