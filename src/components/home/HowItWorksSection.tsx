import { Container } from "@/components/ui/Container";
import { OUTCOME_ICON_MAP } from "@/components/home/shared/icon-map";
import { OutcomeBadge } from "@/components/home/shared/OutcomeBadge";
import { HOW_IT_WORKS_OUTCOME, HOW_IT_WORKS_STEPS } from "@/config/home-content";

/** 🪄 How it works — connect → import → build (or let Bird) → send & track. */
export function HowItWorksSection(): React.JSX.Element {
  return (
    <section
      id="how-it-works"
      className="bg-surface-deep-alt scroll-mt-24 border-y border-white/5 py-16 md:py-20 lg:py-24"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="reveal text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            How it <span className="text-gradient-brand">works</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg text-white/70">
            From zero to your first campaign today — connect, import, build (or
            let Bird), then send and catch replies.
          </p>
        </div>

        <div className="stagger-children mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => {
            const Icon = OUTCOME_ICON_MAP[step.iconName];
            return (
              <div
                key={step.step}
                className="reveal glass-card glass-card-hover rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-brand-light">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-white/30">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-10 flex justify-center">
          <OutcomeBadge outcome={HOW_IT_WORKS_OUTCOME} />
        </div>
      </Container>
    </section>
  );
}
