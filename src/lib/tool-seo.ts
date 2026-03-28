import type { Metadata } from "next";
import type { ToolDefinition } from "@/config/tools";

export function generateToolMetadata(tool: ToolDefinition): Metadata {
  const url = `https://coldbirds.com/tools/${tool.slug}`;
  return {
    title: `${tool.name} — Free Tool`,
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title: `${tool.shortName} | Free Cold Email Tool | coldBirds`,
      description: tool.shortDescription,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.shortName} | Free Cold Email Tool | coldBirds`,
      description: tool.shortDescription,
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
    url: `https://coldbirds.com/tools/${tool.slug}`,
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
      url: "https://coldbirds.com",
    },
  };
}
