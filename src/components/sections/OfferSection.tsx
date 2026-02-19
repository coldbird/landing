import Image from "next/image";
import { MessageSquare, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { OFFER_CONTENT, OFFER_BULLETS } from "@/config/content";
import { CTA_LINKS } from "@/config/site";

export function OfferSection(): React.JSX.Element {
  return (
    <Section id="pricing">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — text content */}
          <div>
            <p className="text-sm font-semibold tracking-wider text-brand uppercase">
              Limited Offer
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-text-primary sm:text-3xl lg:text-4xl">
              {OFFER_CONTENT.title}{" "}
              <span className="text-brand-accent">{OFFER_CONTENT.subtitle}</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
              {OFFER_CONTENT.description}
            </p>

            {/* Bullet points */}
            <ul className="mt-6 space-y-3">
              {OFFER_BULLETS.map((bullet) => (
                <li key={bullet.text} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-accent/10">
                    <Check size={14} className="text-brand-accent" />
                  </span>
                  <span className="text-sm font-medium text-text-primary">{bullet.text}</span>
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button href={CTA_LINKS.claimFree} size="lg">
                <MessageSquare size={18} />
                Claim your free trial
              </Button>
              <Button href={CTA_LINKS.startNow} variant="secondary" size="lg">
                Start Now
              </Button>
            </div>
          </div>

          {/* Right — illustration */}
          <div className="relative flex items-center justify-center">
            <Image
              src="/assets/blob-blue.svg"
              alt=""
              width={100}
              height={72}
              className="pointer-events-none absolute -top-8 -right-8 opacity-40"
              aria-hidden="true"
            />
            <Image
              src="/assets/icon-email-message.svg"
              alt="Email inbox illustration"
              width={280}
              height={280}
              className="relative z-10"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
