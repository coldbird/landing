import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRICING_CONTENT, PRICING_TIERS } from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import { Check, TrendingUp, X } from "lucide-react";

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

        <div className="stagger-children mt-16 grid gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`reveal relative flex flex-col rounded-2xl border p-8 transition-shadow duration-300 ${
                tier.highlighted
                  ? "border-brand bg-white shadow-[0_8px_40px_rgba(48,124,174,0.18)] ring-2 ring-brand"
                  : "border-gray-200 bg-white shadow-sm hover:shadow-md"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              {/* Tier Name */}
              <h3 className="text-xl font-bold text-black">{tier.name}</h3>
              <p className="mt-1 text-sm text-gray-500">{tier.description}</p>

              {/* Price */}
              <div className="mt-6">
                <span className="text-4xl font-bold text-black">
                  {tier.pricePerMailbox}
                </span>
                {tier.pricePerMailbox !== "Custom" && (
                  <span className="ml-1 text-sm text-gray-500">
                    /mailbox/month
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-gray-400">{tier.mailboxRange}</p>

              {/* Features */}
              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <Check size={12} className="text-green-600" />
                    </span>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8">
                {tier.name === "Enterprise" ? (
                  <SalesButton
                    variant={tier.highlighted ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                    source="pricing-enterprise"
                  >
                    {tier.cta}
                  </SalesButton>
                ) : (
                  <Button
                    href={CTA_LINKS.claimFree}
                    variant={tier.highlighted ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                )}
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
