import { Section } from "@/components/layout/Section";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING_CONTENT, PRICING_TIERS } from "@/config/content";
import { Check, TrendingUp, X } from "lucide-react";
import Image from "next/image";

export function PricingSection(): React.JSX.Element {
  const { competitorComparison, roiReframe } = PRICING_CONTENT;

  return (
    <Section id="pricing" className="bg-white py-24">
      <Container>
        <SectionHeading
          title={PRICING_CONTENT.title}
          highlight={PRICING_CONTENT.titleHighlight}
          subtitle={PRICING_CONTENT.subtitle}
          centered
        />

        {/* ROI Reframe — price as investment, not cost */}
        <div className="reveal-scale mx-auto mt-12 max-w-3xl rounded-2xl border border-brand/10 bg-brand/5 p-8">
          <h3 className="text-center text-lg font-bold text-black">
            {roiReframe.headline}
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {roiReframe.examples.map((ex) => (
              <div key={ex.label} className="rounded-xl bg-white p-5 text-center shadow-sm">
                <p className="text-xs font-medium text-gray-500">{ex.label}</p>
                <p className="mt-2 text-sm text-gray-600">
                  <span className="font-semibold text-black">{ex.cost}</span> spent
                </p>
                <div className="mx-auto my-2 flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                  <TrendingUp size={12} className="text-green-600" />
                </div>
                <p className="text-sm font-semibold text-green-700">{ex.pipeline}</p>
                <p className="mt-1 text-xs font-bold text-brand">{ex.roi}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-gray-400">
            {roiReframe.footnote}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="stagger-children mt-16 grid gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`reveal relative flex flex-col rounded-2xl transition-shadow duration-300 ${
                tier.highlighted
                  ? "bg-[#3b5bdb] text-white shadow-[0_8px_40px_rgba(59,91,219,0.30)]"
                  : "border border-gray-200 bg-white text-black shadow-sm hover:shadow-md"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 right-6 rounded-full bg-white px-4 py-1 text-xs font-semibold text-[#3b5bdb]">
                  Popular
                </div>
              )}

              {/* Card Header */}
              <div className="p-8 pb-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                    <Image
                      src={tier.providerLogo}
                      alt={tier.name}
                      width={36}
                      height={36}
                      className="object-contain"
                    />
                  </div>
                  <h3 className={`text-xl font-bold ${tier.highlighted ? "text-white" : "text-black"}`}>
                    {tier.name}
                  </h3>
                </div>
                <p className={`mt-3 text-sm leading-relaxed ${tier.highlighted ? "text-white/75" : "text-gray-500"}`}>
                  {tier.description}
                </p>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1">
                  <span className={`text-5xl font-bold ${tier.highlighted ? "text-white" : "text-black"}`}>
                    {tier.pricePerMailbox}
                  </span>
                  <span className={`text-sm ${tier.highlighted ? "text-white/70" : "text-gray-400"}`}>
                    {tier.mailboxRange}
                  </span>
                </div>

                {/* CTA */}
                <div className="mt-6">
                  <SalesButton
                    variant={tier.highlighted ? "secondary" : "outline"}
                    size="lg"
                    className={`w-full ${
                      tier.highlighted
                        ? "border-white/30 bg-white text-[#3b5bdb] hover:bg-white/90"
                        : ""
                    }`}
                    source={`pricing-${tier.name.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {tier.cta}
                  </SalesButton>
                </div>
              </div>

              {/* Divider */}
              <div className={`mx-8 border-t ${tier.highlighted ? "border-white/20" : "border-gray-100"}`} />

              {/* Features */}
              <div className="p-8 pt-6">
                <p className={`mb-4 text-xs font-semibold uppercase tracking-wider ${tier.highlighted ? "text-white/60" : "text-gray-400"}`}>
                  Here&apos;s what you get:
                </p>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        tier.highlighted ? "bg-white/20" : "bg-green-100"
                      }`}>
                        <Check size={11} className={tier.highlighted ? "text-white" : "text-green-600"} />
                      </span>
                      <span className={`text-sm leading-snug ${tier.highlighted ? "text-white/85" : "text-gray-700"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Risk reversal */}
        <p className="mt-8 text-center text-sm text-gray-500">
          All plans include a 20-mailbox free trial. No credit card required.
          Month-to-month billing. Cancel anytime.
        </p>

        {/* Competitor Comparison Table */}
        <div className="reveal mx-auto mt-16 max-w-3xl">
          <h3 className="text-center text-lg font-bold text-black">
            {competitorComparison.title}
          </h3>
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-5 py-3 text-left font-semibold text-gray-700">Feature</th>
                  <th className="px-5 py-3 text-center font-semibold text-brand">coldBirds</th>
                  <th className="px-5 py-3 text-center font-semibold text-gray-500">Others</th>
                </tr>
              </thead>
              <tbody>
                {competitorComparison.items.map((item, index) => (
                  <tr key={item.feature} className={index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                    <td className="px-5 py-3 text-gray-700">{item.feature}</td>
                    <td className="px-5 py-3 text-center">
                      <span className="inline-flex items-center gap-1.5 font-medium text-green-700">
                        <Check size={14} className="text-green-500" />
                        {item.coldbirds}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-center">
                      <span className="inline-flex items-center gap-1.5 text-gray-400">
                        <X size={14} className="text-red-400" />
                        {item.competitor}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </Section>
  );
}
