import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import { getRelatedTools, type ToolDefinition } from "@/config/tools";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ToolPageShellProps {
  readonly tool: ToolDefinition;
  readonly children: React.ReactNode;
}

export function ToolPageShell({ tool, children }: ToolPageShellProps): React.JSX.Element {
  const Icon = tool.icon;
  const related = getRelatedTools(tool.relatedTools);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-navy to-[#122d54] py-12 md:py-16 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/tools"
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-white/90 transition-colors"
            >
              ← All Tools
            </Link>
            <div className="mb-4 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Icon size={28} />
              </div>
            </div>
            <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              {tool.name}
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              {tool.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Tool Content */}
      <section className="bg-surface py-10 md:py-14 lg:py-16">
        <Container>{children}</Container>
      </section>

      {/* Conversion Hook */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-br from-brand-navy to-[#122d54] p-8 text-center md:p-12">
            <p className="mb-6 text-lg leading-relaxed text-white/90">
              {tool.conversionHook}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={tool.ctaHref} variant="secondary" size="lg" external>
                {tool.ctaText}
              </Button>
              <SalesButton
                variant="outline"
                size="lg"
                className="border-white !text-white"
                source="tool-page-cta"
              >
                Book a 1-1 strategy call
              </SalesButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Tools */}
      {related.length > 0 && (
        <section className="bg-surface py-12 md:py-16">
          <Container>
            <h2 className="mb-8 text-center text-xl font-bold text-text-primary sm:text-2xl">
              You Might Also Need
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rt) => {
                const RtIcon = rt.icon;
                return (
                  <Link
                    key={rt.slug}
                    href={`/tools/${rt.slug}`}
                    className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-5 transition-all hover:border-brand/30 hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                      <RtIcon size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary group-hover:text-brand transition-colors">
                        {rt.shortName}
                      </h3>
                      <p className="mt-1 text-sm text-text-secondary line-clamp-2">
                        {rt.shortDescription}
                      </p>
                    </div>
                    <ArrowRight
                      size={16}
                      className="ml-auto mt-1 shrink-0 text-text-muted group-hover:text-brand transition-colors"
                    />
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
