"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { Container } from "@/components/ui/Container";
import { CTA_LINKS } from "@/config/site";
import { OFFER_CONTENT, OFFER_BULLETS } from "@/config/content";
import { Check, MessageSquareText, Clock, Sparkles } from "lucide-react";
import Image from "next/image";
import happyProfessionalImg from "@/assets/happy-professional.jpg";

export function OfferSection(): React.JSX.Element {
  return (
    <Section id="offer" className="bg-[#f3f3f3] py-24">
      <Container>
        <div className="reveal-scale relative overflow-hidden rounded-3xl border border-white/40 bg-white/60 p-10 shadow-[-1px_0px_17.2px_0px_rgba(0,0,0,0.11)] backdrop-blur-xl lg:p-16">
          <div className="relative z-10 grid items-center gap-16 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div>
              <h2 className="reveal-blur text-3xl font-bold text-black lg:text-4xl">
                {OFFER_CONTENT.title}
              </h2>

              <p className="mt-2 text-sm font-semibold text-brand-accent uppercase">
                {OFFER_CONTENT.subtitle}
              </p>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-600">
                {OFFER_CONTENT.description}
              </p>

              {/* Value Stack Badge */}
              <div className="reveal-bounce mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                <Sparkles size={16} className="text-green-500" />
                {OFFER_CONTENT.valueStack}
              </div>

              {/* Bullets */}
              <ul className="mt-6 space-y-3">
                {OFFER_BULLETS.map((item) => (
                  <li key={item.text} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                      <Check size={14} className="text-green-600" />
                    </span>
                    <span className="text-sm font-medium text-gray-800">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button
                  href={CTA_LINKS.claimFree}
                  size="lg"
                  variant="primary"
                >
                  Start Free Trial
                </Button>

                <SalesButton size="lg" variant="sales" source="offer">
                  <MessageSquareText size={18} />
                  Talk to Sales
                </SalesButton>
              </div>

              {/* Urgency line */}
              <div className="mt-4 flex items-center gap-2">
                <Clock size={14} className="text-amber-500" />
                <p className="text-xs font-medium text-amber-600">
                  {OFFER_CONTENT.urgency}
                </p>
              </div>

              {/* Reverse psychology qualifier */}
              <p className="mt-3 text-xs italic text-gray-400">
                {OFFER_CONTENT.reverseQualifier}
              </p>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={happyProfessionalImg}
                  alt="Confident professional happy with coldBirds results"
                  width={500}
                  height={750}
                  className="object-cover"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
