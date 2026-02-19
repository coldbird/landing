import Image from "next/image";
import { MessageSquare } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FINAL_CTA_CONTENT } from "@/config/content";
import { CTA_LINKS } from "@/config/site";

export function FinalCtaSection(): React.JSX.Element {
  return (
    <section className="relative overflow-hidden bg-brand-navy py-20 md:py-28">
      {/* Decorative floating icons */}
      <Image
        src="/assets/icon-megaphone.svg"
        alt=""
        width={80}
        height={80}
        className="pointer-events-none absolute top-10 left-[10%] opacity-20"
        aria-hidden="true"
      />
      <Image
        src="/assets/icon-email-large.svg"
        alt=""
        width={60}
        height={60}
        className="pointer-events-none absolute right-[15%] bottom-12 opacity-20"
        aria-hidden="true"
      />
      <Image
        src="/assets/icon-sale-tag.svg"
        alt=""
        width={60}
        height={60}
        className="pointer-events-none absolute top-16 right-[8%] opacity-15"
        aria-hidden="true"
      />

      <Container className="relative z-10 text-center">
        <h2 className="mx-auto max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
          {FINAL_CTA_CONTENT.title}{" "}
          <span className="text-brand-light">{FINAL_CTA_CONTENT.titleHighlight}</span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
          {FINAL_CTA_CONTENT.description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={CTA_LINKS.chatWithSales} size="lg">
            <MessageSquare size={18} />
            Chat with sales
          </Button>
          <Button href={CTA_LINKS.startNow} variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-navy">
            Start Now
          </Button>
        </div>
      </Container>
    </section>
  );
}
