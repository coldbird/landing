import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { HomeHero } from "@/components/home/HomeHero";
import { ProviderStrip } from "@/components/home/ProviderStrip";
import { SequencesSection } from "@/components/home/SequencesSection";
import { AiSection } from "@/components/home/AiSection";
import { SafeSendingSection } from "@/components/home/SafeSendingSection";
import { DeliverabilitySection } from "@/components/home/DeliverabilitySection";
import { UniboxSection } from "@/components/home/UniboxSection";
import { ListHygieneSection } from "@/components/home/ListHygieneSection";
import { AnalyticsSection } from "@/components/home/AnalyticsSection";
import { DevPlatformSection } from "@/components/home/DevPlatformSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { DifferentiatorSection } from "@/components/home/DifferentiatorSection";
import { TrustSection } from "@/components/home/TrustSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: {
    absolute:
      "coldBirds sequence — Cold email that lands, with replies you'll actually see",
  },
  description:
    "Build multi-step cold email sequences, send safely from your own mailboxes, and catch every reply in one inbox. AI-assisted, API-first, and powered by coldBirds' isolated infrastructure. One plan, $20/mo, 15-day free trial.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://www.coldbirds.com/",
    title: "coldBirds sequence — Cold email that lands",
    description:
      "Multi-step sequences, safe sending, real-time reply detection and a unified inbox — powered by coldBirds' isolated infrastructure. $20/mo, 15-day free trial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "coldBirds sequence — Cold email that lands",
    description:
      "Sequences, safe sending, reply detection and a unified inbox — on deliverability-grade infrastructure. $20/mo, 15-day free trial.",
  },
};

export default function Home(): React.JSX.Element {
  return (
    <>
      <Navbar theme="dark" />
      <ScrollRevealProvider>
        <main className="bg-surface-deep">
          <HomeHero />
          <ProviderStrip />
          <SequencesSection />
          <AiSection />
          <SafeSendingSection />
          <DeliverabilitySection />
          <UniboxSection />
          <ListHygieneSection />
          <AnalyticsSection />
          <DevPlatformSection />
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
