import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { BOOK_DEMO_CONTENT, TESTIMONIALS } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { BadgeCheck, Gift, MessageSquareText, Quote, Star, TrendingDown, Clock, Shield } from "lucide-react";
import Image from "next/image";

const METRIC_ICONS = [TrendingDown, Clock, Shield];

export function DemoTestimonials(): React.JSX.Element {
  const { testimonials, finalCta } = BOOK_DEMO_CONTENT;

  return (
    <Section background="white" className="py-20 md:py-24 lg:py-28">
      <Container>
        <SectionHeading
          title={testimonials.title}
          highlight={testimonials.titleHighlight}
          subtitle={testimonials.subtitle}
          centered
        />

        {/* Testimonial cards */}
        <div className="stagger-children mt-14 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => {
            const MetricIcon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <div
                key={t.name}
                className="reveal relative flex flex-col rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                {/* Metric Badge */}
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-lg bg-green-50 px-3 py-2">
                  <MetricIcon size={16} className="text-green-600" />
                  <span className="text-lg font-bold text-green-700">
                    {t.metric}
                  </span>
                  <span className="text-xs text-green-600">
                    {t.metricLabel}
                  </span>
                </div>

                {/* Stars */}
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-yellow-400"
                      fill="currentColor"
                    />
                  ))}
                </div>

                <Quote
                  size={28}
                  className="mb-3 text-brand/20"
                  fill="currentColor"
                />

                <blockquote className="flex-1 text-sm leading-relaxed text-gray-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Company detail */}
                <p className="mt-4 text-xs text-gray-400">
                  {t.companyDetail}
                </p>

                <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-brand/20">
                    <Image
                      src={t.avatar}
                      alt={`${t.name} headshot`}
                      fill
                      className="object-cover"
                      sizes="44px"
                      placeholder="blur"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-black">
                        {t.name}
                      </p>
                      <BadgeCheck size={14} className="text-brand" />
                    </div>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Credibility footer */}
        <div className="mt-10 text-center">
          <p className="text-xs text-gray-400">
            {testimonials.credibilityFooter}
          </p>
        </div>

        {/* Final CTA block */}
        <div className="reveal mx-auto mt-20 max-w-2xl text-center">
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
            <Button href={CTA_LINKS.claimFree} variant="outline" size="lg">
              <Gift size={18} />
              Start with 20 Free Mailboxes — No Call Needed
            </Button>
            <p className="text-xs text-text-muted">
              No credit card required · Full features · Live in under 4 hours
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
