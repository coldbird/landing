import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS, TESTIMONIALS_CONTENT } from "@/config/content";
import { BadgeCheck, Quote, Star, TrendingDown, Clock, Shield } from "lucide-react";
import Image from "next/image";

const METRIC_ICONS = [TrendingDown, Clock, Shield];

export function TestimonialsSection(): React.JSX.Element {
  const { resultsSummary } = TESTIMONIALS_CONTENT;

  return (
    <Section id="testimonials" className="bg-white py-24">
      <Container>
        <SectionHeading
          title={TESTIMONIALS_CONTENT.title}
          highlight={TESTIMONIALS_CONTENT.titleHighlight}
          subtitle={TESTIMONIALS_CONTENT.subtitle}
          centered
        />

        {/* Results Summary Strip */}
        <div className="reveal-scale mx-auto mt-10 flex max-w-2xl items-center justify-center gap-8 rounded-2xl border border-brand/10 bg-brand/5 px-8 py-5">
          <div className="text-center">
            <p className="text-2xl font-bold text-brand">{resultsSummary.avgSpamDrop}</p>
            <p className="text-xs text-gray-500">Avg spam reduction</p>
          </div>
          <div className="h-8 w-px bg-brand/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-brand">{resultsSummary.avgSetupTime}</p>
            <p className="text-xs text-gray-500">Avg setup time</p>
          </div>
          <div className="h-8 w-px bg-brand/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-brand">{resultsSummary.avgTimeSaved}</p>
            <p className="text-xs text-gray-500">Avg time saved</p>
          </div>
        </div>

        <div className="stagger-children mt-16 grid gap-8 md:grid-cols-3">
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
                  <span className="text-lg font-bold text-green-700">{t.metric}</span>
                  <span className="text-xs text-green-600">{t.metricLabel}</span>
                </div>

                {/* Stars */}
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400" fill="currentColor" />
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
                <p className="mt-4 text-xs text-gray-400">{t.companyDetail}</p>

                <div className="mt-4 flex items-center gap-3 border-t border-gray-100 pt-5">
                  {/* Profile headshot */}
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
                      <p className="text-sm font-semibold text-black">{t.name}</p>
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
            Verified results from active coldBirds customers. Full case studies available on request.
          </p>
        </div>
      </Container>
    </Section>
  );
}
