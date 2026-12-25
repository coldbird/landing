import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { BOOK_DEMO_CONTENT } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { Gift, MessageSquareText } from "lucide-react";
import Image from "next/image";
import dashboardHealth from "@/assets/dashboard/runnig-health-checks.png";

export function BookDemoHero(): React.JSX.Element {
  const { hero } = BOOK_DEMO_CONTENT;

  return (
    <section className="relative overflow-hidden bg-white pt-12 pb-20 md:pt-16 md:pb-28 lg:pt-20 lg:pb-32">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-brand/5 blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — Copy */}
          <div className="reveal-blur max-w-xl">
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              {hero.titleLine1}{" "}
              <span className="relative text-brand">{hero.titleHighlight}</span>{" "}
              {hero.titleLine2}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <SalesButton
                size="lg"
                variant="sales"
                className="animate-cta-pulse"
                source="book-demo-hero"
              >
                <MessageSquareText size={22} />
                {hero.ctaText}
              </SalesButton>
              <Button href={CTA_LINKS.startTrial} external variant="outline" size="lg">
                <Gift size={18} />
                {hero.trialCtaText}
              </Button>
            </div>
            <p className="mt-2 text-xs text-text-muted">
              {hero.microcopy}
            </p>
          </div>

          {/* Right — Dashboard visual */}
          <div className="reveal relative">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
              <Image
                src={dashboardHealth}
                alt="coldBirds dashboard showing real-time health monitoring"
                className="h-auto w-full"
                placeholder="blur"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
