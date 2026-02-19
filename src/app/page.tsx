import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { PainPointsSection } from "@/components/sections/PainPointsSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { MailboxProvidersSection } from "@/components/sections/MailboxProvidersSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export default function Home(): React.JSX.Element {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <PainPointsSection />
        <FeaturesSection />
        <MailboxProvidersSection />
        <DashboardSection />
        <OfferSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
