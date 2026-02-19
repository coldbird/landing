import Image from "next/image";
import { MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CTA_LINKS } from "@/config/site";
import { HERO_CONTENT } from "@/config/content";
import { HeroDashboard } from "@/components/sections/hero/HeroDashboard";

export function HeroSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative blobs */}
      <Image
        src="/assets/bubble-blue.svg"
        alt=""
        width={210}
        height={210}
        className="pointer-events-none absolute -top-10 -left-10 opacity-30"
        aria-hidden="true"
      />
      <Image
        src="/assets/circle-blue-glow.svg"
        alt=""
        width={80}
        height={80}
        className="pointer-events-none absolute top-40 right-10 opacity-40"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* Content */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Swoosh decoration */}
          <Image
            src="/assets/decoration-swoosh.svg"
            alt=""
            width={80}
            height={34}
            className="mx-auto mb-4"
            aria-hidden="true"
          />

          {/* Title */}
          <h1 className="text-3xl leading-tight font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl lg:text-[3.5rem]">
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
            <Button href={CTA_LINKS.chatWithSales} size="lg">
              <MessageSquare size={18} />
              Chat with sales
            </Button>
            <Button href={CTA_LINKS.startNow} variant="secondary" size="lg">
              Start Now
            </Button>
          </div>
        </div>

        {/* Dashboard preview */}
        <div className="relative mx-auto mt-12 max-w-4xl md:mt-16">
          <HeroDashboard />
        </div>
      </Container>
    </section>
  );
}
