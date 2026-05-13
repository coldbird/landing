import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { ScrollRevealProvider } from "@/components/ScrollRevealProvider";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface LegalPageProps {
  readonly title: string;
  readonly lastUpdated: string;
  readonly intro?: string;
  readonly children: React.ReactNode;
}

const PROSE_CLASSES = [
  // Headings
  "[&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-text-primary md:[&_h2]:text-3xl",
  "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-text-primary md:[&_h3]:text-xl",
  // Paragraphs & lists
  "[&_p]:my-4 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-text-secondary",
  "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-[15px] [&_ul]:leading-relaxed [&_ul]:text-text-secondary",
  "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:text-[15px] [&_ol]:leading-relaxed [&_ol]:text-text-secondary",
  "[&_li>strong]:text-text-primary",
  // Links
  "[&_a]:text-brand [&_a]:underline [&_a]:decoration-brand/30 [&_a]:underline-offset-2 hover:[&_a]:decoration-brand",
  // Tables
  "[&_table]:my-6 [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm",
  "[&_th]:border [&_th]:border-gray-200 [&_th]:bg-surface [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-text-primary",
  "[&_td]:border [&_td]:border-gray-200 [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_td]:text-text-secondary",
  // Strong / em
  "[&_strong]:font-semibold [&_strong]:text-text-primary",
].join(" ");

export function LegalPage({
  title,
  lastUpdated,
  intro,
  children,
}: LegalPageProps): React.JSX.Element {
  return (
    <>
      <Navbar />
      <ScrollRevealProvider>
        <main className="min-h-screen bg-white">
          {/* Hero */}
          <section className="bg-gradient-to-b from-brand-navy to-[#122d54] py-12 md:py-16 lg:py-20">
            <Container>
              <div className="mx-auto max-w-3xl text-center">
                <Link
                  href="/"
                  className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white/90"
                >
                  <ArrowLeft size={14} />
                  Back to Home
                </Link>
                <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                  {title}
                </h1>
                <p className="mt-4 text-sm text-white/70">
                  Last updated: {lastUpdated}
                </p>
                {intro ? (
                  <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80">
                    {intro}
                  </p>
                ) : null}
              </div>
            </Container>
          </section>

          {/* Body */}
          <section className="py-12 md:py-16 lg:py-20">
            <Container>
              <article
                className={`mx-auto max-w-3xl ${PROSE_CLASSES}`}
              >
                {children}
              </article>
            </Container>
          </section>
        </main>
      </ScrollRevealProvider>
      <Footer />
    </>
  );
}
