import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { MailboxProvidersSection } from "@/components/sections/MailboxProvidersSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import MarketingSections from "../components/sections/marketing/page";

export default function Home(): React.JSX.Element {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarketingSections />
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
