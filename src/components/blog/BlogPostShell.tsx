import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SalesButton } from "@/components/ui/SalesButton";
import {
  getRelatedBlogs,
  getAuthorBySlug,
  BLOG_CATEGORIES,
} from "@/config/blogs";
import type { BlogDefinition, TocEntry } from "@/types/blog";
import { ArrowRight, Calendar, Clock, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogPostShellProps {
  readonly blog: BlogDefinition;
  readonly children: React.ReactNode;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function TableOfContents({
  entries,
}: {
  readonly entries: readonly TocEntry[];
}): React.JSX.Element {
  return (
    <nav aria-label="Table of contents" className="rounded-xl border border-gray-100 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-text-muted">
        On This Page
      </h2>
      <ul className="space-y-1.5">
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={`#${entry.id}`}
              className={`block text-sm transition-colors hover:text-brand ${
                entry.level === 3 ? "pl-4 text-text-muted" : "font-medium text-text-secondary"
              }`}
            >
              {entry.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function BlogPostShell({ blog, children }: BlogPostShellProps): React.JSX.Element {
  const author = getAuthorBySlug(blog.author);
  const related = getRelatedBlogs(blog.relatedBlogs);
  const cat = BLOG_CATEGORIES[blog.category];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-navy to-[#122d54] py-12 md:py-16 lg:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/blog"
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white/90"
            >
              <ArrowLeft size={14} />
              All Posts
            </Link>

            <div className="mb-4 flex justify-center">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${cat.color}`}
              >
                {cat.label}
              </span>
            </div>

            <h1 className="mb-6 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {blog.title}
            </h1>

            {/* Author + Meta */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
              {author && (
                <div className="flex items-center gap-2">
                  <Image
                    src={author.avatar}
                    alt={author.name}
                    width={28}
                    height={28}
                    className="rounded-full"
                  />
                  <span className="text-white/80">{author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                <time dateTime={blog.publishDate}>{formatDate(blog.publishDate)}</time>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {blog.readingTime} min read
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Content + Sidebar */}
      <section className="bg-surface py-10 md:py-14 lg:py-16">
        <Container>
          <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-[1fr_240px] lg:gap-10">
            {/* Article */}
            <article className="min-w-0">
              {children}
            </article>

            {/* Sidebar — TOC */}
            {blog.tableOfContents.length > 0 && (
              <aside className="hidden lg:block">
                <div className="sticky top-24">
                  <TableOfContents entries={blog.tableOfContents} />
                </div>
              </aside>
            )}
          </div>
        </Container>
      </section>

      {/* Conversion Hook */}
      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-br from-brand-navy to-[#122d54] p-8 text-center md:p-12">
            <p className="mb-6 text-lg leading-relaxed text-white/90">
              {blog.conversionHook}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={blog.ctaHref} variant="secondary" size="lg" external>
                {blog.ctaText}
              </Button>
              <SalesButton
                variant="outline"
                size="lg"
                className="border-white !text-white"
                source="blog-post-cta"
              >
                Book a 1-1 strategy call
              </SalesButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Author Bio */}
      {author && (
        <section className="bg-surface py-10 md:py-12">
          <Container>
            <div className="mx-auto flex max-w-2xl items-start gap-4 rounded-xl border border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <Image
                src={author.avatar}
                alt={author.name}
                width={56}
                height={56}
                className="shrink-0 rounded-full"
              />
              <div>
                <p className="font-semibold text-text-primary">{author.name}</p>
                <p className="text-sm text-text-muted">{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {author.bio}
                </p>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="bg-white py-12 md:py-16">
          <Container>
            <h2 className="mb-8 text-center text-xl font-bold text-text-primary sm:text-2xl">
              Related Posts
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rb) => {
                const rbCat = BLOG_CATEGORIES[rb.category];
                return (
                  <Link
                    key={rb.slug}
                    href={`/blog/${rb.slug}`}
                    className="group flex flex-col rounded-xl border border-gray-100 bg-surface p-5 transition-all hover:border-brand/30 hover:shadow-md"
                  >
                    <span
                      className={`mb-3 inline-block w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${rbCat.color}`}
                    >
                      {rbCat.label}
                    </span>
                    <h3 className="mb-2 font-semibold text-text-primary transition-colors group-hover:text-brand">
                      {rb.title}
                    </h3>
                    <p className="mb-4 flex-1 text-sm text-text-secondary line-clamp-2">
                      {rb.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                      Read Post{" "}
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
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
