import type { Metadata } from "next";
import type { ToolDefinition } from "@/config/tools";

export function generateToolMetadata(tool: ToolDefinition): Metadata {
  const url = `https://www.coldbirds.com/tools/${tool.slug}`;
  const ogImageUrl = `https://www.coldbirds.com/tools/og?slug=${tool.slug}`;
  return {
    title: tool.seoTitle ?? `${tool.name} — Tool`,
    description: tool.seoDescription ?? tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title: `${tool.shortName} | Cold Email Tool | coldBirds`,
      description: tool.shortDescription,
      url,
      type: "website",
      siteName: "coldBirds",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${tool.shortName} — coldBirds`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.shortName} | Cold Email Tool | coldBirds`,
      description: tool.shortDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${tool.shortName} — coldBirds`,
        },
      ],
    },
    keywords: [...tool.seoKeywords],
  };
}

export function generateToolJsonLd(tool: ToolDefinition): object {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    url: `https://www.coldbirds.com/tools/${tool.slug}`,
    applicationCategory: "WebApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    creator: {
      "@type": "Organization",
      name: "coldBirds",
      url: "https://www.coldbirds.com",
    },
  };
}
