import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HERO_CONTENT } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { MessageSquareText } from "lucide-react";

export function HeroSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-28 md:pt-16 md:pb-36 lg:pt-20 lg:pb-44">
      <Container className="relative z-10 pb-50">
        {/* Content */}
        <div className="mx-auto max-w-3xl text-center">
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
            <Button href={CTA_LINKS.chatWithSales} size="lg" variant="sales">
              <MessageSquareText size={24} />
              Chat with sales
            </Button>
            <Button href={CTA_LINKS.startNow} variant="primary" size="lg">
              Start Now
            </Button>
          </div>
        </div>
      </Container>

      {/*
      <div className="absolute -bottom-10 left-0 w-full p-6 shadow-[0_-10px_25px_rgba(48,124,174,0.5)]">

      </div> */}
    </section>
  );
}
