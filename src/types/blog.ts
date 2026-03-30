/* ─── Blog TypeScript interfaces ─── */

// ── Blog Author ──
export interface BlogAuthor {
  readonly name: string;
  readonly slug: string;
  readonly avatar: string;
  readonly bio: string;
  readonly role: string;
  readonly social: {
    readonly twitter?: string;
    readonly linkedin?: string;
  };
}

// ── Blog Categories ──
export type BlogCategory =
  | "deliverability"
  | "infrastructure"
  | "scaling"
  | "compliance"
  | "guides"
  | "case-studies"
  | "comparisons";

// ── Table of Contents Entry ──
export interface TocEntry {
  readonly id: string;
  readonly label: string;
  readonly level: 2 | 3;
}

// ── Blog Definition ──
export interface BlogDefinition {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: BlogCategory;
  readonly author: string; // author slug — resolved via getAuthorBySlug()
  readonly publishDate: string; // ISO date string: "2026-03-30"
  readonly updatedDate: string;
  readonly readingTime: number; // minutes
  readonly wordCount: number;
  readonly seoKeywords: readonly string[];
  readonly featuredImage: string; // path relative to public/
  readonly relatedBlogs: readonly string[]; // slugs
  readonly conversionHook: string;
  readonly ctaText: string;
  readonly ctaHref: string;
  readonly icpRelevance: readonly string[]; // persona slugs: ["mike", "raj", "sarah"]
  readonly tableOfContents: readonly TocEntry[];
}
