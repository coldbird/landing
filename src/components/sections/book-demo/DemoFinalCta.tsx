import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { BOOK_DEMO_CONTENT } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { Gift, MessageSquareText } from "lucide-react";

export function DemoFinalCta(): React.JSX.Element {
  const { finalCta } = BOOK_DEMO_CONTENT;

  return (
    <Section background="white" className="py-20 md:py-24 lg:py-28">
      <Container>
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
            {finalCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-text-secondary">
            {finalCta.description}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <SalesButton
              size="lg"
              variant="sales"
              className="animate-cta-pulse"
              source="book-demo-final-cta"
            >
              <MessageSquareText size={22} />
              {finalCta.ctaText}
            </SalesButton>
          </div>

          {/* Secondary CTA — escape ramp for visitors not ready to call */}
          <div className="mt-6 flex flex-col items-center gap-1">
            <Button href={CTA_LINKS.startTrial} external variant="outline" size="lg">
              <Gift size={18} />
              {finalCta.trialCtaText}
            </Button>
            <p className="text-xs text-text-muted">{finalCta.microcopy}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
