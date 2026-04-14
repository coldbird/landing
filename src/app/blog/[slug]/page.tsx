import { BLOGS, getBlogBySlug } from "@/config/blogs";
import {
  generateBlogMetadata,
  generateBlogJsonLd,
  generateBlogBreadcrumbJsonLd,
} from "@/lib/blog-seo";
import { BlogPostShell } from "@/components/blog/BlogPostShell";
import { useMDXComponents } from "@/components/blog/mdx-components";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";

interface BlogPostPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return BLOGS.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return {};
  return generateBlogMetadata(blog);
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  let source: string;
  try {
    const filePath = join(process.cwd(), "src", "content", "blog", `${slug}.mdx`);
    source = await readFile(filePath, "utf-8");
  } catch {
    notFound();
  }

  // eslint-disable-next-line react-hooks/rules-of-hooks
  const components = useMDXComponents({});
  const jsonLd = generateBlogJsonLd(blog);
  const breadcrumbJsonLd = generateBlogBreadcrumbJsonLd(blog);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogPostShell blog={blog}>
        <MDXRemote
          source={source}
          components={components}
          options={{
            blockJS: false,
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
            },
          }}
        />
      </BlogPostShell>
    </>
  );
}
