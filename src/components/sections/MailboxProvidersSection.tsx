import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import {
  PROVIDERS_HEADING,
  PROVIDERS_DESCRIPTION,
  PROVIDERS_ITEMS,
} from "@/config/content";
import { CTA_LINKS } from "@/config/site";
import type { ProviderData } from "@/types";

export function MailboxProvidersSection(): React.JSX.Element {
  return (
    <Section id="providers">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — text content */}
          <div>
            <SectionHeading
              title={PROVIDERS_HEADING}
              centered={false}
            />
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
              {PROVIDERS_DESCRIPTION}
            </p>
            <div className="mt-6">
              <Button href={CTA_LINKS.exploreProviders} variant="ghost" size="md">
                Explore Mailbox Provider
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>

          {/* Right — provider grid */}
          <div className="relative">
            {/* Decorative blob behind grid */}
            <Image
              src="/assets/blob-blue.svg"
              alt=""
              width={100}
              height={72}
              className="pointer-events-none absolute -right-4 -bottom-4 opacity-30"
              aria-hidden="true"
            />

            <div className="grid grid-cols-3 gap-4">
              {PROVIDERS_ITEMS.map((provider) => (
                <ProviderIcon key={provider.name} {...provider} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ── Sub-component: single provider icon ── */

function ProviderIcon({ name, color, initial }: ProviderData): React.JSX.Element {
  return (
    <div
      className="flex aspect-square items-center justify-center rounded-2xl bg-surface shadow-sm transition-transform hover:scale-105"
      title={name}
    >
      <span
        className="text-2xl font-bold"
        style={{ color }}
        aria-label={name}
      >
        {initial}
      </span>
    </div>
  );
}
