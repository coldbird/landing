import type { BlogAuthor, BlogCategory, BlogDefinition } from "@/types/blog";

// ── Authors ──
export const BLOG_AUTHORS: readonly BlogAuthor[] = [
  {
    name: "Soni",
    slug: "soni",
    avatar: "/authors/soni.jpeg",
    bio: "Founder of coldBirds. Building cold email infrastructure that protects deliverability on autopilot.",
    role: "Founder, coldBirds",
    social: {
      twitter: "https://x.com/coldbirds",
      linkedin: "https://linkedin.com/company/coldbirds",
    },
  },
];

export function getAuthorBySlug(slug: string): BlogAuthor | undefined {
  return BLOG_AUTHORS.find((a) => a.slug === slug);
}

// ── Categories ──
export const BLOG_CATEGORIES: Record<
  BlogCategory,
  { readonly label: string; readonly color: string; readonly darkColor: string }
> = {
  deliverability: {
    label: "Deliverability",
    color: "bg-blue-100 text-blue-700",
    darkColor: "dark:bg-blue-900/30 dark:text-blue-300",
  },
  infrastructure: {
    label: "Infrastructure",
    color: "bg-orange-100 text-orange-700",
    darkColor: "dark:bg-orange-900/30 dark:text-orange-300",
  },
  scaling: {
    label: "Scaling",
    color: "bg-emerald-100 text-emerald-700",
    darkColor: "dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  compliance: {
    label: "Compliance",
    color: "bg-purple-100 text-purple-700",
    darkColor: "dark:bg-purple-900/30 dark:text-purple-300",
  },
  guides: {
    label: "Guides",
    color: "bg-cyan-100 text-cyan-700",
    darkColor: "dark:bg-cyan-900/30 dark:text-cyan-300",
  },
  "case-studies": {
    label: "Case Studies",
    color: "bg-amber-100 text-amber-700",
    darkColor: "dark:bg-amber-900/30 dark:text-amber-300",
  },
  comparisons: {
    label: "Comparisons",
    color: "bg-rose-100 text-rose-700",
    darkColor: "dark:bg-rose-900/30 dark:text-rose-300",
  },
};

// ── Blog Registry ──
export const BLOGS: readonly BlogDefinition[] = [
  {
    slug: "cold-email-deliverability-guide",
    title: "What Is Cold Email Deliverability and Why 60% of Your Emails Never Reach the Inbox",
    excerpt:
      "Learn why most cold emails land in spam, how inbox providers decide where your email goes, and the 5 infrastructure factors that determine your deliverability score.",
    category: "deliverability",
    author: "soni",
    publishDate: "2026-03-30",
    updatedDate: "2026-03-30",
    readingTime: 9,
    wordCount: 2200,
    seoKeywords: [
      "cold email deliverability",
      "email deliverability guide",
      "emails landing in spam",
      "inbox placement rate",
      "email reputation",
      "cold email infrastructure",
    ],
    featuredImage: "/blog/cold-email-deliverability-guide.jpg",
    relatedBlogs: ["spf-dkim-dmarc-explained", "domain-reputation-management"],
    conversionHook:
      "You can't fix deliverability with better copy — it starts with infrastructure. coldBirds' 1:1:1:3 isolation model, 6-hour health scanning, and auto-suspend protect your sender reputation before problems compound.",
    ctaText: "Start Free with 20 Isolated Mailboxes →",
    ctaHref: "https://app.coldbirds.com/auth/signup?trial=20",
    icpRelevance: ["mike", "sarah", "raj"],
    tableOfContents: [
      { id: "what-is-deliverability", label: "What Is Email Deliverability?", level: 2 },
      { id: "why-emails-land-in-spam", label: "Why 60% of Cold Emails Land in Spam", level: 2 },
      { id: "inbox-provider-signals", label: "How Inbox Providers Decide Where Your Email Goes", level: 2 },
      { id: "five-infrastructure-factors", label: "The 5 Infrastructure Factors That Determine Deliverability", level: 2 },
      { id: "ip-reputation", label: "IP Reputation & Isolation", level: 3 },
      { id: "dns-authentication", label: "DNS Authentication (SPF, DKIM, DMARC)", level: 3 },
      { id: "warmup-and-sending-patterns", label: "Warmup & Sending Patterns", level: 3 },
      { id: "domain-age-and-history", label: "Domain Age & History", level: 3 },
      { id: "content-and-engagement", label: "Content & Engagement Signals", level: 3 },
      { id: "how-to-monitor", label: "How to Monitor Your Deliverability", level: 2 },
      { id: "key-takeaways", label: "Key Takeaways", level: 2 },
    ],
  },
];

// ── Helpers ──
export function getBlogBySlug(slug: string): BlogDefinition | undefined {
  return BLOGS.find((b) => b.slug === slug);
}

export function getRelatedBlogs(slugs: readonly string[]): readonly BlogDefinition[] {
  return slugs
    .map((slug) => getBlogBySlug(slug))
    .filter((b): b is BlogDefinition => b !== undefined);
}

export function getBlogsByCategory(category: BlogCategory): readonly BlogDefinition[] {
  return BLOGS.filter((b) => b.category === category);
}

export function getSortedBlogs(): readonly BlogDefinition[] {
  return [...BLOGS].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime(),
  );
}
