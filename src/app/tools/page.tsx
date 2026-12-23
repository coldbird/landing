import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/config/tools";
import type { ToolDefinition } from "@/config/tools";
import { ArrowRight, Wrench } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cold Email Tools — Deliverability, DNS, ROI & More",
  description: `${TOOLS.length} tools for cold email professionals — check domain health, generate DNS records, calculate ROI, analyze subject lines, test inbox placement, and more. No signup required.`,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Cold Email Tools | coldBirds",
    description: `${TOOLS.length} cold email tools — domain health checker, DNS generator, ROI calculator, subject line analyzer, inbox placement tester, and more.`,
    url: "https://www.coldbirds.com/tools",
    type: "website",
    siteName: "coldBirds",
    images: [
      {
        url: "https://www.coldbirds.com/tools/og",
        width: 1200,
        height: 630,
        alt: "coldBirds — Cold Email Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cold Email Tools | coldBirds",
    description: `${TOOLS.length} cold email tools — domain health checker, DNS generator, ROI calculator, subject line analyzer, inbox placement tester, and more.`,
    images: [
      {
        url: "https://www.coldbirds.com/tools/og",
        width: 1200,
        height: 630,
        alt: "coldBirds — Cold Email Tools",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Cold Email Tools — coldBirds",
  description: `${TOOLS.length} tools for cold email professionals — deliverability, DNS, ROI, compliance, and more.`,
  url: "https://www.coldbirds.com/tools",
  isPartOf: { "@type": "WebSite", name: "coldBirds", url: "https://www.coldbirds.com" },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tool.name,
      url: `https://www.coldbirds.com/tools/${tool.slug}`,
    })),
  },
};

function ToolCard({ tool }: { readonly tool: ToolDefinition }): React.JSX.Element {
  const Icon = tool.icon;
  const cat = TOOL_CATEGORIES[tool.category];

  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand/30 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <Icon size={22} />
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${cat.color}`}>
          {cat.label}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-text-primary group-hover:text-brand transition-colors">
        {tool.shortName}
      </h3>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary">
        {tool.shortDescription}
      </p>

      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
        Use Tool <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function CategorySection({
  category,
  tools,
}: {
  readonly category: ToolCategory;
  readonly tools: readonly ToolDefinition[];
}): React.JSX.Element {
  const cat = TOOL_CATEGORIES[category];
  return (
    <div>
      <h2 className="mb-6 text-xl font-bold text-text-primary">
        <span className={`mr-2 inline-block rounded-lg px-3 py-1 text-sm font-medium ${cat.color}`}>
          {cat.label}
        </span>
        Tools
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </div>
  );
}

export default function ToolsIndexPage(): React.JSX.Element {
  const categories: ToolCategory[] = [
    "deliverability",
    "infrastructure",
    "calculator",
    "analysis",
    "compliance",
  ];

  const toolsByCategory = categories.reduce(
    (acc, cat) => {
      acc[cat] = TOOLS.filter((t) => t.category === cat);
      return acc;
    },
    {} as Record<ToolCategory, ToolDefinition[]>,
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-navy to-[#122d54] py-16 md:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80">
              <Wrench size={16} /> {TOOLS.length} Tools — No Signup Required
            </div>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Cold Email Tools
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/70">
              Everything you need to set up, monitor, and optimize your cold email
              infrastructure — built by the team behind coldBirds.
            </p>
          </div>
        </Container>
      </section>

      {/* All Tools */}
      <section className="bg-surface py-16 md:py-20">
        <Container>
          {/* Quick grid — all tools sorted by priority */}
          <div className="mb-16">
            <h2 className="mb-2 text-2xl font-bold text-text-primary">Most Popular</h2>
            <p className="mb-8 text-text-secondary">
              Our highest-traffic tools — used by thousands of cold email professionals every month.
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.slice(0, 6).map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>

          {/* By Category */}
          <div className="space-y-14">
            {categories.map((cat) =>
              toolsByCategory[cat].length > 0 ? (
                <CategorySection
                  key={cat}
                  category={cat}
                  tools={toolsByCategory[cat]}
                />
              ) : null,
            )}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy py-16 text-center">
        <Container>
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            These tools diagnose. coldBirds <span className="text-brand-accent">prevents.</span>
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-white/70">
            Isolated mailboxes, dedicated IPs, auto DNS, 6-hour health monitoring, and a
            free dedicated VA. Start with 20 free mailboxes — no credit card required.
          </p>
          <Button
            href="https://sequencer.coldbirds.com/signup?trial=20"
            variant="secondary"
            size="lg"
            external
          >
            Claim 20 Free Mailboxes →
          </Button>
        </Container>
      </section>
    </>
  );
}
