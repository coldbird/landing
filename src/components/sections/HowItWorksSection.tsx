import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA_LINKS } from "@/config/site";
import { ArrowDown, HeartPulse, MessageSquareText, Server, ShieldCheck, UserCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Tell us how many mailboxes you need",
    description:
      "Choose your volume (5 to 1,000+). Pick your provider mix — Azure, Google Workspace, or Outlook. That's it.",
    icon: Server,
    time: "2 minutes",
  },
  {
    step: "02",
    title: "We provision the full infrastructure",
    description:
      "coldBirds creates isolated workspaces: 1 domain + 1 dedicated IP per 3 mailboxes. DNS (SPF, DKIM, DMARC) configured automatically. Warmup starts immediately.",
    icon: ShieldCheck,
    time: "Under 1 hour",
  },
  {
    step: "03",
    title: "Your dedicated VA takes over",
    description:
      "A trained virtual assistant manages your dashboard, handles onboarding, and provides proactive support. Responds in under 2 hours. Included free with every account.",
    icon: UserCheck,
    time: "Same day",
  },
  {
    step: "04",
    title: "We monitor. You scale.",
    description:
      "Every 6 hours, we check inbox placement across all mailboxes. Degraded mailboxes auto-suspend before damaging your domain. You focus on closing deals.",
    icon: HeartPulse,
    time: "24/7, ongoing",
  },
];

export function HowItWorksSection(): React.JSX.Element {
  return (
    <Section id="how-it-works" className="bg-white py-24">
      <Container>
        <SectionHeading
          title="How coldBirds"
          highlight="Works"
          subtitle="From zero to fully isolated, monitored infrastructure in under 4 hours — not weeks."
          centered
        />

        <div className="stagger-children mx-auto mt-16 max-w-3xl">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="reveal relative">
                {/* Connector line */}
                {index < STEPS.length - 1 && (
                  <div className="absolute left-6 top-16 h-full w-px bg-brand/20" />
                )}

                <div className="relative flex gap-6 pb-12">
                  {/* Step circle */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-md">
                    <Icon size={22} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand">
                        Step {item.step}
                      </span>
                      <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-medium text-brand">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA after steps */}
        <div className="reveal mt-4 flex flex-col items-center gap-3">
          <p className="text-sm font-medium text-gray-600">
            Ready to see it in action?
          </p>
          <div className="flex gap-4">
            <Button href={CTA_LINKS.claimFree} variant="primary" size="lg">
              Start Free Trial
            </Button>
            <SalesButton variant="sales" size="lg" source="how-it-works">
              <MessageSquareText size={18} />
              Book Your 1-1 Strategy Call
            </SalesButton>
          </div>
        </div>
      </Container>
    </Section>
  );
}
