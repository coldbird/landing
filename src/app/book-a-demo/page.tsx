import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { BookDemoHero } from "@/components/sections/book-demo/BookDemoHero";
import { DemoValueProps } from "@/components/sections/book-demo/DemoValueProps";
import { DemoTestimonials } from "@/components/sections/book-demo/DemoTestimonials";

const PAGE_URL = "https://www.coldbirds.com/book-a-demo";

export const metadata: Metadata = {
  title: "Book a Demo — See the coldBirds Cold Email Sequencer",
  description:
    "Book a free 15-minute private demo of coldBirds, the AI-native cold email sequencer. We'll show you your use case, not a generic walkthrough.",
  alternates: {
    canonical: "/book-a-demo",
  },
  openGraph: {
    title: "Book a Demo | coldBirds Cold Email Sequencer",
    description:
      "A free 15-minute private walkthrough of coldBirds. We'll show you your use case, not a generic demo.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/dashboard-preview.jpg",
        width: 1200,
        height: 630,
        alt: "coldBirds dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo | coldBirds Cold Email Sequencer",
    description:
      "Book a free 15-minute private demo of the coldBirds cold email sequencer.",
    images: ["/dashboard-preview.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Book a Demo — coldBirds Cold Email Sequencer",
  description:
    "Book a free 15-minute private demo of coldBirds, the AI-native cold email sequencer. We'll show you your use case, not a generic walkthrough.",
  url: PAGE_URL,
  isPartOf: {
    "@type": "WebSite",
    name: "coldBirds",
    url: "https://www.coldbirds.com",
  },
  mainEntity: {
    "@type": "Service",
    name: "coldBirds Private Demo",
    description:
      "A free 15-minute private walkthrough of coldBirds, the AI-native cold email sequencer, built around your use case.",
    provider: {
      "@type": "Organization",
      name: "coldBirds",
      url: "https://www.coldbirds.com",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      description: "Free 15-minute private demo. No commitment required.",
    },
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.coldbirds.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Book a Demo",
        item: PAGE_URL,
      },
    ],
  },
};

export default function BookADemoPage(): React.JSX.Element {

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <ScrollRevealProvider>
        <main>
          {/* 1. Hero — headline + dashboard visual + CTA */}
          <BookDemoHero />

          {/* 2. Value props — what the demo will show */}
          <DemoValueProps />

          {/* 3. Testimonials + final CTA */}
          <DemoTestimonials />
        </main>
      </ScrollRevealProvider>
      <Footer />
    </>
  );
}
