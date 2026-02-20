"use client";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Check, Mail, Tag } from "lucide-react";
import Image from "next/image";

export function OfferSection(): React.JSX.Element {
  return (
    <Section id="pricing" className="bg-[#f3f3f3] py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-white/40 bg-white/60 p-10 shadow-[-1px_0px_17.2px_0px_rgba(0,0,0,0.11)] backdrop-blur-xl lg:p-16">
          <div className="relative z-10 grid items-center gap-16 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <div>
              <h2 className="text-3xl font-bold text-black lg:text-4xl">
                Get 20 mailboxes
              </h2>

              <p className="mt-2 text-sm font-semibold text-brand-accent uppercase">
                FREE for Your First Month
              </p>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-gray-600">
                Experience enterprise-grade email infrastructure with no
                commitment. Test our Azure mailboxes at scale and see the
                difference in deliverability before you pay a cent.
              </p>

              {/* Bullets */}
              <ul className="mt-6 space-y-4">
                {[
                  "Limited time offer",
                  "No credit card required",
                  "Try our premium infrastructure risk-free",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                      <Check size={14} className="text-green-600" />
                    </span>
                    <span className="text-sm font-medium text-gray-800">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="rounded-lg border border-brand !bg-white text-brand hover:!bg-brand hover:text-white"
                >
                  Claim your free sale
                </Button>

                <Button
                  size="lg"
                  className="rounded-lg bg-brand text-white hover:opacity-90"
                >
                  Start Now
                </Button>
              </div>
            </div>

            {/* RIGHT SIDE IMAGE */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/assets/dashboard-preview.jpg"
                  alt="Dashboard preview"
                  width={500}
                  height={380}
                  className="object-cover"
                />
              </div>

              {/* Floating Button 1 */}
              <div className="absolute top-7 -right-8  hidden rounded-full bg-white px-5 py-3 shadow-lg backdrop-blur-md sm:flex items-center gap-2">
                <Tag size={16} className="text-brand" />
                <span className="text-sm font-medium text-gray-800">
                  Get Offers
                </span>
              </div>

              {/* Floating Button 2 */}
              <div className="absolute bottom-7 -left-7 hidden rounded-full bg-white px-5 py-3 shadow-lg backdrop-blur-md sm:flex items-center gap-2">
                <Mail size={16} className="text-brand" />
                <span className="text-sm font-medium text-gray-800">
                  Start Cold Emailing
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
