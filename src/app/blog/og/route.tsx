import { ImageResponse } from "@vercel/og";
import { type NextRequest } from "next/server";
import { BLOGS, BLOG_CATEGORIES } from "@/config/blogs";

const LOGO_URL = "https://www.coldbirds.com/logo-icon.png";

export const runtime = "edge";

const CATEGORY_COLORS: Record<string, string> = {
  deliverability: "#3b82f6",
  infrastructure: "#f97316",
  scaling: "#22c55e",
  compliance: "#a855f7",
  guides: "#06b6d4",
  "case-studies": "#f59e0b",
  comparisons: "#f43f5e",
};

export function GET(request: NextRequest): ImageResponse {
  const slug = request.nextUrl.searchParams.get("slug");
  const blog = slug ? BLOGS.find((b) => b.slug === slug) : null;

  if (!blog) {
    return new ImageResponse(
      (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            background: "linear-gradient(135deg, #0b1e3d 0%, #122d54 50%, #184a6b 100%)",
            padding: "60px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_URL} alt="coldBirds" height={56} style={{ height: "56px" }} />
            <span style={{ fontSize: "32px", fontWeight: 700, color: "white" }}>coldBirds</span>
          </div>
          <span style={{ fontSize: "56px", fontWeight: 700, color: "white", textAlign: "center" }}>
            Cold Email Blog
          </span>
          <span style={{ fontSize: "24px", color: "rgba(255,255,255,0.7)", marginTop: "16px", textAlign: "center" }}>
            Deliverability guides, infrastructure deep-dives & scaling playbooks
          </span>
          <div style={{ display: "flex", marginTop: "40px", padding: "10px 28px", borderRadius: "999px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}>
            <span style={{ fontSize: "18px", color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>www.coldbirds.com/blog</span>
          </div>
        </div>
      ),
      { width: 1200, height: 630 },
    );
  }

  const catColor = CATEGORY_COLORS[blog.category] ?? "#307cae";
  const catLabel = BLOG_CATEGORIES[blog.category]?.label ?? blog.category;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #0b1e3d 0%, #122d54 50%, #184a6b 100%)",
          padding: "60px 70px",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_URL} alt="coldBirds" height={48} style={{ height: "48px" }} />
            <span style={{ fontSize: "26px", fontWeight: 700, color: "white" }}>coldBirds</span>
          </div>
          <div style={{ display: "flex", padding: "8px 20px", borderRadius: "999px", background: catColor }}>
            <span style={{ fontSize: "16px", fontWeight: 600, color: "white" }}>{catLabel}</span>
          </div>
        </div>

        {/* Blog title */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center", gap: "20px" }}>
          <span style={{ fontSize: "48px", fontWeight: 700, color: "white", lineHeight: 1.15, maxWidth: "900px" }}>
            {blog.title}
          </span>
          <span style={{ fontSize: "20px", color: "rgba(255,255,255,0.65)", lineHeight: 1.5, maxWidth: "850px" }}>
            {blog.excerpt.length > 140 ? `${blog.excerpt.slice(0, 140)}…` : blog.excerpt}
          </span>
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)" }}>
            www.coldbirds.com/blog/{blog.slug}
          </span>
          <span style={{ fontSize: "16px", color: "rgba(255,255,255,0.5)" }}>
            {blog.readingTime} min read
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
