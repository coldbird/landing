import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { IsolationSection } from "@/components/sections/IsolationSection";
import { MailboxProvidersSection } from "@/components/sections/MailboxProvidersSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { DreamStateSection } from "@/components/sections/DreamStateSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { RiskReductionSection } from "@/components/sections/RiskReductionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import MarketingSections from "../components/sections/marketing/page";

export default function Home(): React.JSX.Element {
  const showMarketing = process.env.NEXT_PUBLIC_SHOW_MARKETING === "true";

  return (
    <>
      <Navbar />
      <ScrollRevealProvider>
        <main>
        {/* 1. Hero — pattern interrupt + specific pain */}
        <HeroSection />

        {/* 2. Stats + Pain Points (marketing sub-sections) Youtube video*/}
        {showMarketing && <MarketingSections />} 

        {/* 3. Isolation visual — the #1 differentiator */}
        <IsolationSection />

        {/* 4. How It Works — step-by-step (includes VA) */}
        <HowItWorksSection />

        {/* 5. Core Features (4 USPs with real descriptions) */}
        <FeaturesSection />

        {/* 6. Providers — only the 3 we actually support + sequencer badges */}
        <MailboxProvidersSection />

        {/* 7. Dashboard preview */}
        <DashboardSection />

        {/* 8. Dream state — emotional pivot: fear→hope→aspiration */}
        <DreamStateSection />

        {/* 9. Social proof / testimonials */}
        <TestimonialsSection />

        {/* 10. Pricing — ROI-framed, transparent tiers */}
        <PricingSection />

        {/* 11. Free trial offer + reverse psychology qualifier */}
        <OfferSection />

        {/* 12. Risk reduction */}
        <RiskReductionSection />

        {/* 13. Final CTA — aspiration close (not fear close) */}
        <FinalCtaSection />
      </main>
      </ScrollRevealProvider>
      <Footer />
    </>
  );
}
