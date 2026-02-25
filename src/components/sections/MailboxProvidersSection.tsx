import { Section } from "@/components/layout/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { CTA_LINKS } from "@/config/site";
import { SEQUENCER_ITEMS } from "@/config/content";
import { ArrowRight, MessageSquareText } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import googleLogo from "@/assets/providers/google.png";
import outlookLogo from "@/assets/providers/outlook.png";
import azureLogo from "@/assets/providers/azure.png";

export function MailboxProvidersSection(): React.JSX.Element {
  return (
    <Section id="providers" className="bg-[#f3f3f3] py-24">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT SIDE */}
          <div className="reveal-left">
            <h2 className="reveal-blur text-3xl font-semibold leading-tight text-black sm:text-4xl lg:text-5xl">
              We Provision Your <br />
              <span className="text-brand">Mailboxes</span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-600">
              You tell us how many mailboxes you need. We provision them from
              Azure, Google Workspace, and Microsoft Outlook — with dedicated
              IPs, proper isolation, and auto-configured DNS. No BYO accounts.
              No shared infrastructure.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button href={CTA_LINKS.startNow} variant="primary" size="lg">
                Start Free Trial
              </Button>
              <SalesButton variant="sales" size="lg" source="mailbox-providers">
                <MessageSquareText size={18} />
                Book Your 1-1 Strategy Call
              </SalesButton>
            </div>
          </div>

          {/* RIGHT SIDE — 3 Real Providers */}
          <div className="reveal-right flex justify-center lg:justify-end">
            <div className="grid grid-cols-3 gap-10">
              <ProviderLogo src={googleLogo} alt="Google Workspace" label="Google Workspace" />
              <ProviderLogo src={outlookLogo} alt="Microsoft Outlook" label="Outlook" />
              <ProviderLogo src={azureLogo} alt="Microsoft Azure" label="Azure" />
            </div>
          </div>
        </div>

        {/* Sequencer Integrations */}
        <div className="reveal mt-20 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Connects with your sequencer in one click
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-10">
            {SEQUENCER_ITEMS.map((seq) => (
              <div
                key={seq.name}
                className="flex flex-col items-center gap-2 transition-transform duration-300 hover:scale-110"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-50 p-2 shadow-sm">
                  <Image
                    src={seq.logo}
                    alt={`${seq.name} logo`}
                    width={40}
                    height={40}
                    className="object-contain"
                    placeholder="blur"
                  />
                </div>
                <span className="text-xs font-medium text-gray-600">
                  {seq.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* Logo Component */

function ProviderLogo({
  src,
  alt,
  label,
}: {
  src: StaticImageData;
  alt: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 transition-transform duration-300 hover:scale-110">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white p-3 shadow-md">
        <Image
          src={src}
          alt={alt}
          width={64}
          height={64}
          className="object-contain"
          placeholder="blur"
        />
      </div>
      <span className="text-xs font-medium text-gray-600">{label}</span>
    </div>
  );
}
