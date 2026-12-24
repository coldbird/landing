import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://www.coldbirds.com";

export const metadata: Metadata = {
  title: {
    default: "coldBirds — AI-native cold email sequencer",
    template: "%s | coldBirds",
  },
  description:
    "Build multi-step cold email sequences, send safely, and catch every reply in one inbox. Buy or connect mailboxes from any provider, AI-assisted and API-first. One plan, $20/mo, 15-day free trial.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "coldBirds",
    title: "coldBirds — AI-native cold email sequencer",
    description:
      "Multi-step sequences, safe sending, real-time reply detection and a unified inbox — buy or connect mailboxes from any provider. $20/mo, 15-day free trial.",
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
    title: "coldBirds — AI-native cold email sequencer",
    description:
      "Multi-step sequences, safe sending, real-time reply detection and a unified inbox — buy or connect mailboxes from any provider. $20/mo, 15-day free trial.",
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
                "AI-native cold email sequencer for agencies and operators: multi-step sequences, safe sending and one inbox for every reply.",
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
              "@type": "SoftwareApplication",
              name: "coldBirds",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "AI-native cold email sequencer. Multi-step sequences, safe sending, reply detection in one inbox, and a public API. Connect mailboxes you own or buy them from any provider.",
              brand: { "@type": "Brand", name: "coldBirds" },
              offers: {
                "@type": "Offer",
                price: "20",
                priceCurrency: "USD",
                description: "One plan, $20 per month, 15-day free trial.",
              },
            }),
          }}
        />
      </head>
      <body className={`${poppins.className} ${poppins.variable} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
