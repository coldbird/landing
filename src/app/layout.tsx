import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { PostHogProvider } from "@/components/PostHogProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://coldbirds.com";

export const metadata: Metadata = {
  title: {
    default: "coldBirds — Cold Email Infrastructure That Protects Your Deliverability",
    template: "%s | coldBirds",
  },
  description:
    "coldBirds provisions isolated mailboxes from Azure, Google Workspace & Outlook with dedicated IPs (1 per 3 mailboxes), auto DNS, 6-hour health monitoring, auto-suspend, and a free dedicated VA per account.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "coldBirds",
    title: "coldBirds — Cold Email Infrastructure That Protects Your Deliverability",
    description:
      "Isolated mailboxes with dedicated IPs. Auto DNS. 6-hour health monitoring. Free dedicated VA. The operating system for cold email agencies.",
    images: [
      {
        url: "/dashboard-preview.jpg",
        width: 1200,
        height: 630,
        alt: "coldBirds Dashboard — Cold Email Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "coldBirds — Cold Email Infrastructure That Protects Your Deliverability",
    description:
      "Isolated mailboxes with dedicated IPs. Auto DNS. 6-hour health monitoring. Free dedicated VA. The operating system for cold email agencies.",
    images: ["/dashboard-preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/assets/logo-coldbirds.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "coldBirds",
              url: siteUrl,
              logo: `${siteUrl}/assets/logo-coldbirds.svg`,
              description:
                "Cold email infrastructure provider — provisions isolated mailboxes with dedicated IPs, auto DNS, health monitoring, and dedicated VA per account.",
              contactPoint: {
                "@type": "ContactPoint",
                email: "contact@coldbirds.com",
                contactType: "sales",
              },
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: "coldBirds Cold Email Infrastructure",
              description:
                "Isolated mailboxes from Azure, Google Workspace & Outlook with 1:1:1:3 isolation (1 dedicated IP per 3 mailboxes), auto DNS, 6-hour health monitoring, bulk warmup, and free dedicated VA.",
              brand: { "@type": "Brand", name: "coldBirds" },
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "USD",
                lowPrice: "3.50",
                highPrice: "3.50",
                offerCount: "3",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What is coldBirds?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "coldBirds is a cold email infrastructure provider that provisions isolated mailboxes from Azure, Google Workspace, and Microsoft Outlook with dedicated IPs (1 per 3 mailboxes), auto-configured DNS, 6-hour health monitoring, and a free dedicated virtual assistant per account.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How does coldBirds isolation model work?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "coldBirds uses a 1:1:1:3 isolation model — 1 workspace, 1 domain, 1 dedicated IP per 3 mailboxes. If something goes wrong, it affects only 3 mailboxes instead of your entire infrastructure.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Does coldBirds include a dedicated account manager?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Every coldBirds account gets a free dedicated VA (virtual assistant) who handles onboarding, DNS setup, troubleshooting, and ongoing support — included at no extra cost.",
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${poppins.className} ${poppins.variable} antialiased`}>
        <PostHogProvider>
          {children}
        </PostHogProvider>
      </body>
    </html>
  );
}
