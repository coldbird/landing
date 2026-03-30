import { BLOGS } from "@/config/blogs";

const SITE_URL = "https://www.coldbirds.com";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET(): Response {
  const items = BLOGS.map(
    (blog) => `    <item>
      <title>${escapeXml(blog.title)}</title>
      <link>${SITE_URL}/blog/${blog.slug}</link>
      <description>${escapeXml(blog.excerpt)}</description>
      <pubDate>${new Date(blog.publishDate).toUTCString()}</pubDate>
      <guid isPermaLink="true">${SITE_URL}/blog/${blog.slug}</guid>
      <category>${escapeXml(blog.category)}</category>
    </item>`,
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>coldBirds — Cold Email Infrastructure Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Expert guides on cold email deliverability, DNS authentication, infrastructure scaling, compliance, and operations.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
