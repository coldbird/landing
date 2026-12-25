import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { HomeHero } from "@/components/home/HomeHero";
import { ProviderStrip } from "@/components/home/ProviderStrip";
import { FeatureShowcaseSection } from "@/components/home/FeatureShowcaseSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { DifferentiatorSection } from "@/components/home/DifferentiatorSection";
import { TrustSection } from "@/components/home/TrustSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { FAQ_ITEMS } from "@/config/home-content";

export const metadata: Metadata = {
  title: {
    absolute:
      "coldBirds sequence — Cold email that lands, with replies you'll actually see",
  },
  description:
    "Build multi-step cold email sequences, send safely, and catch every reply in one inbox. Buy or connect mailboxes from any provider, AI-assisted and API-first. One plan, $20/mo, 15-day free trial.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.coldbirds.com/",
    title: "coldBirds sequence — Cold email that lands",
    description:
      "Multi-step sequences, safe sending, real-time reply detection and a unified inbox — buy or connect mailboxes from any provider. $20/mo, 15-day free trial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "coldBirds sequence — Cold email that lands",
    description:
      "Sequences, safe sending, reply detection and a unified inbox — buy or connect mailboxes from any provider. $20/mo, 15-day free trial.",
  },
};

/** FAQPage schema built from the same FAQ_ITEMS the visitor reads, so the two cannot drift. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Home(): React.JSX.Element {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar theme="dark" />
      <ScrollRevealProvider>
        <main className="bg-surface-deep">
          <HomeHero />
          <ProviderStrip />
          <FeatureShowcaseSection />
          <CapabilitiesSection />
          <HowItWorksSection />
          <DifferentiatorSection />
          <TrustSection />
          <PricingSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
      </ScrollRevealProvider>
      <Footer theme="dark" />
    </>
  );
}
