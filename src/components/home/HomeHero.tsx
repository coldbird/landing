import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SalesButton } from "@/components/ui/SalesButton";
import { ScreenshotFrame } from "@/components/home/shared/ScreenshotFrame";
import { HERO_CONTENT } from "@/config/home-content";
import { CTA_LINKS } from "@/config/site";

/** 🚀 Hero — outcome promise, dual CTA, honest micro-copy, product visual. */
export function HomeHero(): React.JSX.Element {
  const hero = HERO_CONTENT;

  return (
    <section className="bg-gradient-hero relative overflow-hidden">
      {/* Ambient backdrop — subtle grid + drifting light blobs */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -left-24 top-4 z-0 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob-slow pointer-events-none absolute -right-16 top-32 z-0 h-80 w-80 rounded-full bg-brand-light/20 blur-3xl"
      />

      <Container className="relative z-10 py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-light">
            <Sparkles size={15} aria-hidden="true" />
            {hero.eyebrow}
          </span>

          <h1 className="reveal mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}{" "}
            <span className="text-gradient-brand">{hero.highlight}</span>
          </h1>

          <p className="reveal mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">
            {hero.subtitle}
          </p>

          <div className="reveal mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href={CTA_LINKS.startTrial}
              external
              variant="glow"
              size="lg"
              className="animate-cta-pulse rounded-full"
            >
              {hero.primaryCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <SalesButton
              variant="glass"
              size="lg"
              className="rounded-full"
              source="hero"
            >
              {hero.secondaryCta}
            </SalesButton>
          </div>

          <p className="reveal mt-5 text-sm text-white/50">{hero.microcopy}</p>

          <div className="reveal mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {hero.chips.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-2 text-sm font-medium text-white/70"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand-accent"
                  aria-hidden="true"
                />
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="reveal-scale mx-auto mt-16 max-w-5xl">
          <ScreenshotFrame
            src={hero.screenshot.src}
            alt={hero.screenshot.alt}
            priority
          />
        </div>
      </Container>
    </section>
  );
}
