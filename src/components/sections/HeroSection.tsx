import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { HERO_CONTENT } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { MessageSquareText, Shield, Users } from "lucide-react";

export function HeroSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-28 md:pt-16 md:pb-36 lg:pt-20 lg:pb-44">
      <Container className="relative z-10 pb-50">
        {/* Content */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Title */}
          <h1 className="reveal-blur text-3xl leading-tight font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl lg:text-[3.5rem]">
            {HERO_CONTENT.titleLine1}{" "}
            <span className="relative text-brand">
              {HERO_CONTENT.titleHighlight}
            </span>{" "}
            {HERO_CONTENT.titleLine2}
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-lg font-medium text-brand sm:text-xl">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {HERO_CONTENT.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <SalesButton size="lg" variant="sales" className="animate-cta-pulse" source="hero">
              <MessageSquareText size={24} />
              Book Your 1-1 Strategy Call
            </SalesButton>
            <Button href={CTA_LINKS.startNow} variant="primary" size="lg">
              Start Now
            </Button>
          </div>

          {/* Micro-copy */}
          <p className="mt-3 text-xs text-gray-400">
            {HERO_CONTENT.microCopy}
          </p>

          {/* Social Proof Strip */}
          <div className="reveal-bounce mx-auto mt-8 flex items-center justify-center gap-2 rounded-full border border-brand/10 bg-brand/5 px-5 py-2.5">
            <Users size={16} className="text-brand" />
            <span className="text-sm font-medium text-gray-700">
              {HERO_CONTENT.proofStrip}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
