import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RISK_CONTENT } from "@/config/content";
import {
  ArrowRightLeft,
  CreditCard,
  Database,
  Scale,
  Shield,
  ShieldCheck,
} from "lucide-react";

const ICONS = [ShieldCheck, Shield, CreditCard, Scale, Database, ArrowRightLeft];

export function RiskReductionSection(): React.JSX.Element {
  return (
    <Section id="risk-free" className="bg-[#f3f3f3] py-24">
      <Container>
        <SectionHeading
          title={RISK_CONTENT.title}
          highlight={RISK_CONTENT.titleHighlight}
          subtitle={RISK_CONTENT.subtitle}
          centered
        />

        {/* Guarantee Banner */}
        <div className="reveal-bounce mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-green-200 bg-green-50 p-6 text-center">
          <ShieldCheck size={32} className="mx-auto text-green-600" />
          <p className="mt-3 text-sm font-semibold leading-relaxed text-green-800">
            {RISK_CONTENT.guarantee}
          </p>
        </div>

        <div className="stagger-children mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RISK_CONTENT.bullets.map((bullet, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={bullet.title}
                className="reveal-slide-bounce flex gap-4 rounded-xl bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10">
                  <Icon size={20} className="text-brand" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-black">
                    {bullet.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {bullet.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
