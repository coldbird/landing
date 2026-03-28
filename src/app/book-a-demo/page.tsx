import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { BookDemoHero } from "@/components/sections/book-demo/BookDemoHero";
import { DemoValueProps } from "@/components/sections/book-demo/DemoValueProps";
import { DemoTestimonials } from "@/components/sections/book-demo/DemoTestimonials";

const PAGE_URL = "https://www.coldbirds.com/book-a-demo";

export const metadata: Metadata = {
  title: "Book a Demo — See coldBirds Cold Email Infrastructure Live",
  description:
    "Book a free 15-minute private demo of coldBirds. See how isolated mailboxes with dedicated IPs, 6-hour health monitoring, auto DNS, and a free dedicated VA protect your cold email deliverability at scale.",
  alternates: {
    canonical: "/book-a-demo",
  },
  openGraph: {
    title: "Book a Demo | coldBirds — Cold Email Infrastructure",
    description:
      "Get a private walkthrough of the infrastructure that 50+ cold email agencies trust to send 500K+ emails/month without hitting spam. Isolated IPs, auto DNS, health monitoring & dedicated VA.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/dashboard-preview.jpg",
        width: 1200,
        height: 630,
        alt: "coldBirds Dashboard — Book a Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Demo | coldBirds — Cold Email Infrastructure",
    description:
      "See how isolated mailboxes with dedicated IPs, 6-hour health monitoring, and a free dedicated VA protect your cold email deliverability. Book a free 15-min demo.",
    images: ["/dashboard-preview.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Book a Demo — coldBirds Cold Email Infrastructure",
  description:
    "Book a free 15-minute private demo to see how coldBirds protects cold email deliverability with isolated mailboxes, dedicated IPs, auto DNS, 6-hour health monitoring, and a free dedicated VA.",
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
      "A free 15-minute walkthrough of coldBirds cold email infrastructure — isolated mailboxes, dedicated IPs, health monitoring, auto DNS, and dedicated VA.",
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
