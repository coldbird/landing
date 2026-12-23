import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BlogCard } from "@/components/blog/BlogCard";
import { BLOGS, BLOG_CATEGORIES, getSortedBlogs } from "@/config/blogs";
import { generateBlogListJsonLd } from "@/lib/blog-seo";
import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cold Email Infrastructure Blog — Guides, Strategies & Best Practices",
  description:
    "Expert guides on cold email deliverability, DNS authentication, infrastructure scaling, compliance, and operations. Written for SDR teams, agencies, and operators.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Cold Email Blog | coldBirds",
    description:
      "Expert guides on cold email deliverability, infrastructure, scaling, and compliance.",
    url: "https://www.coldbirds.com/blog",
    type: "website",
    siteName: "coldBirds",
    images: [
      {
        url: "https://www.coldbirds.com/blog/og",
        width: 1200,
        height: 630,
        alt: "coldBirds — Cold Email Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cold Email Blog | coldBirds",
    description:
      "Expert guides on cold email deliverability, infrastructure, scaling, and compliance.",
    images: [
      {
        url: "https://www.coldbirds.com/blog/og",
        width: 1200,
        height: 630,
        alt: "coldBirds — Cold Email Blog",
      },
    ],
  },
};

export default function BlogIndexPage(): React.JSX.Element {
  const sortedBlogs = getSortedBlogs();
  const jsonLd = generateBlogListJsonLd(BLOGS);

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
              <BookOpen size={16} /> {BLOGS.length} Articles
            </div>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Cold Email Infrastructure Blog
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/70">
              Deliverability guides, DNS deep-dives, scaling playbooks, and compliance
              checklists — everything you need to run cold email infrastructure that
              actually reaches the inbox.
            </p>
          </div>
        </Container>
      </section>

      {/* Category pills */}
      <section className="border-b border-gray-100 bg-white py-4">
        <Container>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-text-muted">Filter:</span>
            {(Object.keys(BLOG_CATEGORIES) as (keyof typeof BLOG_CATEGORIES)[]).map(
              (key) => {
                const cat = BLOG_CATEGORIES[key];
                return (
                  <span
                    key={key}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${cat.color}`}
                  >
                    {cat.label}
                  </span>
                );
              },
            )}
          </div>
        </Container>
      </section>

      {/* Blog grid */}
      <section className="bg-surface py-16 md:py-20">
        <Container>
          {sortedBlogs.length === 0 ? (
            <p className="text-center text-text-secondary">
              No blog posts yet. Check back soon!
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {sortedBlogs.map((blog) => (
                <BlogCard key={blog.slug} blog={blog} />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy py-16 text-center">
        <Container>
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            Reading about it? <span className="text-brand-accent">Start using it.</span>
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-white/70">
            coldBirds provisions isolated mailboxes with dedicated IPs, auto DNS, and
            6-hour health monitoring — so your cold emails actually land.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="https://sequencer.coldbirds.com/signup?trial=20" variant="secondary" size="lg" external>
              Start Free — 20 Mailboxes
            </Button>
            <Button href="/book-a-demo" variant="outline" size="lg">
              Book a Demo
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
