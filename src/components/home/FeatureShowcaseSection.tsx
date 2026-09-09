import { Container } from "@/components/ui/Container";
import { FeaturePillar } from "@/components/home/shared/FeaturePillar";
import { getPillar } from "@/config/home-content";

/** Pillars shown as full, alternating showcases with a product screenshot. */
const SHOWCASE_IDS = ["sequences", "ai", "unibox"] as const;

/**
 * 🎬 Core feature showcases — the three pillars that tell the end-to-end story
 * (build → AI writes → catch replies), grouped under one lead-in header.
 * Also the "Features" nav anchor (#features).
 */
export function FeatureShowcaseSection(): React.JSX.Element {
  return (
    <section id="features" className="scroll-mt-24 pt-20 md:pt-24 lg:pt-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow reveal">The platform</span>
          <h2 className="reveal mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Everything you need to send cold email that{" "}
            <span className="text-gradient-brand">lands</span>
          </h2>
          <p className="reveal mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/70">
            Build the sequence, let Bird write it for you, and catch every reply
            — all in one place, with no DNS work and no per-inbox tax.
          </p>
        </div>
      </Container>

      <div className="mt-4 space-y-4 md:mt-8 md:space-y-8">
        {SHOWCASE_IDS.map((id) => (
          <FeaturePillar key={id} pillar={getPillar(id)} />
        ))}
      </div>
    </section>
  );
}
