import { BLOG_CATEGORIES } from "@/config/blogs";
import type { BlogDefinition } from "@/types/blog";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Link from "next/link";

interface BlogCardProps {
  readonly blog: BlogDefinition;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function BlogCard({ blog }: BlogCardProps): React.JSX.Element {
  const cat = BLOG_CATEGORIES[blog.category];

  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-brand/30 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Category badge */}
      <span
        className={`mb-4 inline-block w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${cat.color}`}
      >
        {cat.label}
      </span>

      {/* Title */}
      <h3 className="mb-2 text-lg font-semibold leading-snug text-text-primary transition-colors group-hover:text-brand">
        {blog.title}
      </h3>

      {/* Excerpt */}
      <p className="mb-4 flex-1 text-sm leading-relaxed text-text-secondary line-clamp-3">
        {blog.excerpt}
      </p>

      {/* Meta row */}
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-text-muted">
        <span className="inline-flex items-center gap-1">
          <Calendar size={12} aria-hidden="true" />
          <time dateTime={blog.publishDate}>{formatDate(blog.publishDate)}</time>
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock size={12} aria-hidden="true" />
          {blog.readingTime} min
        </span>
      </div>

      {/* CTA */}
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand">
        Read Post{" "}
        <ArrowRight
          size={14}
          className="transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}
