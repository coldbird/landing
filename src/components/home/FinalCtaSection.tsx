import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SalesButton } from "@/components/ui/SalesButton";
import { FINAL_CTA_CONTENT } from "@/config/home-content";
import { CTA_LINKS } from "@/config/site";

/** 🎁 Final CTA — start free trial + book a demo. */
export function FinalCtaSection(): React.JSX.Element {
  const cta = FINAL_CTA_CONTENT;

  return (
    <section className="bg-gradient-hero relative overflow-hidden py-20 md:py-28">
      {/* Ambient backdrop — drifting light blobs */}
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -left-20 top-0 z-0 h-72 w-72 rounded-full bg-brand/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob-slow pointer-events-none absolute -right-16 bottom-0 z-0 h-80 w-80 rounded-full bg-brand-light/20 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="glass-card glow-blue mx-auto max-w-4xl rounded-3xl px-6 py-14 text-center md:px-12">
          <h2 className="reveal text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {cta.title} <span className="text-gradient-brand">{cta.highlight}</span>
          </h2>
          <p className="reveal mx-auto mt-5 max-w-2xl text-lg text-white/70">
            {cta.subtitle}
          </p>
          <div className="reveal mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href={CTA_LINKS.startTrial}
              external
              variant="glow"
              size="lg"
              className="animate-cta-pulse rounded-full"
            >
              {cta.primaryCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <SalesButton
              variant="glass"
              size="lg"
              className="rounded-full"
              source="final-cta"
            >
              {cta.secondaryCta}
            </SalesButton>
          </div>
          <p className="reveal mt-5 text-sm text-white/50">{cta.microcopy}</p>
        </div>
      </Container>
    </section>
  );
}
