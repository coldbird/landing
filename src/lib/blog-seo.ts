import type { Metadata } from "next";
import type { BlogDefinition } from "@/types/blog";
import { getAuthorBySlug } from "@/config/blogs";

const SITE_URL = "https://www.coldbirds.com";

export function generateBlogMetadata(blog: BlogDefinition): Metadata {
  const url = `${SITE_URL}/blog/${blog.slug}`;
  const ogImageUrl = `${SITE_URL}/blog/og?slug=${blog.slug}`;
  const author = getAuthorBySlug(blog.author);

  return {
    title: `${blog.title} | coldBirds Blog`,
    description: blog.excerpt,
    alternates: { canonical: `/blog/${blog.slug}` },
    authors: author ? [{ name: author.name }] : undefined,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url,
      type: "article",
      siteName: "coldBirds",
      publishedTime: blog.publishDate,
      modifiedTime: blog.updatedDate,
      authors: author ? [author.name] : undefined,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    keywords: [...blog.seoKeywords],
  };
}

export function generateBlogJsonLd(blog: BlogDefinition): object {
  const author = getAuthorBySlug(blog.author);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: `${SITE_URL}${blog.featuredImage}`,
    url: `${SITE_URL}/blog/${blog.slug}`,
    datePublished: blog.publishDate,
    dateModified: blog.updatedDate,
    wordCount: blog.wordCount,
    author: {
      "@type": "Person",
      name: author?.name ?? "coldBirds Team",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "coldBirds",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo-icon.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${blog.slug}`,
    },
    keywords: blog.seoKeywords.join(", "),
  };
}

export function generateBlogBreadcrumbJsonLd(blog: BlogDefinition): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: `${SITE_URL}/blog/${blog.slug}`,
      },
    ],
  };
}

export function generateBlogListJsonLd(blogs: readonly BlogDefinition[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Cold Email Infrastructure Blog — coldBirds",
    description:
      "Expert guides on cold email deliverability, DNS authentication, infrastructure scaling, compliance, and operations.",
    url: `${SITE_URL}/blog`,
    isPartOf: {
      "@type": "WebSite",
      name: "coldBirds",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogs.map((blog, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: blog.title,
        url: `${SITE_URL}/blog/${blog.slug}`,
      })),
    },
  };
}
