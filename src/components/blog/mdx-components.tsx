import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";
import {
  Info,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

function CalloutIcon({ type }: { readonly type: string }): React.JSX.Element {
  switch (type) {
    case "warning":
      return <AlertTriangle size={20} className="shrink-0 text-amber-500" />;
    case "tip":
      return <Lightbulb size={20} className="shrink-0 text-emerald-500" />;
    default:
      return <Info size={20} className="shrink-0 text-blue-500" />;
  }
}

const CALLOUT_STYLES: Record<string, string> = {
  info: "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30",
  warning: "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30",
  tip: "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30",
};

// ── Custom Components for MDX ──

export function Callout({
  type = "info",
  children,
}: {
  readonly type?: "info" | "warning" | "tip";
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div
      className={`my-6 flex gap-3 rounded-xl border p-4 ${CALLOUT_STYLES[type] ?? CALLOUT_STYLES.info}`}
    >
      <CalloutIcon type={type} />
      <div className="text-sm leading-relaxed text-text-primary">{children}</div>
    </div>
  );
}

export function ProTip({
  children,
}: {
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
      <Lightbulb size={20} className="shrink-0 text-emerald-500" />
      <div>
        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          Pro Tip
        </span>
        <div className="text-sm leading-relaxed text-text-primary">{children}</div>
      </div>
    </div>
  );
}

export function StatCard({
  value,
  label,
}: {
  readonly value: string;
  readonly label: string;
}): React.JSX.Element {
  return (
    <div className="my-6 flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <span className="text-3xl font-bold text-brand sm:text-4xl">{value}</span>
      <span className="text-sm leading-snug text-text-secondary">{label}</span>
    </div>
  );
}

export function ComparisonTable({
  headers,
  rows,
}: {
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
}): React.JSX.Element {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold text-text-primary">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-gray-50 last:border-0 dark:border-gray-800"
            >
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-text-secondary">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ConversionCta({
  hook,
  text,
  href,
}: {
  readonly hook: string;
  readonly text: string;
  readonly href: string;
}): React.JSX.Element {
  return (
    <div className="my-8 rounded-2xl bg-gradient-to-br from-brand-navy to-[#122d54] p-8 text-center">
      <p className="mb-4 text-lg leading-relaxed text-white/90">{hook}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
      >
        {text} <ArrowRight size={16} />
      </a>
    </div>
  );
}

// ── MDX Component Map ──

function MdxImage(
  props: React.ImgHTMLAttributes<HTMLImageElement>,
): React.JSX.Element {
  const { src, alt, width, height } = props;
  if (!src || typeof src !== "string") return <></>;

  return (
    <span className="my-6 block overflow-hidden rounded-xl">
      <Image
        src={src}
        alt={alt ?? ""}
        width={Number(width) || 800}
        height={Number(height) || 450}
        className="w-full"
      />
    </span>
  );
}

function MdxLink(
  props: React.AnchorHTMLAttributes<HTMLAnchorElement>,
): React.JSX.Element {
  const { href, children, ...rest } = props;
  if (!href) return <>{children}</>;

  const isExternal = href.startsWith("http") || href.startsWith("//");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
      {...rest}
    >
      {children}
    </Link>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    // Override default HTML elements
    h2: (props) => (
      <h2
        className="mb-4 mt-10 scroll-mt-24 text-2xl font-bold text-text-primary"
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className="mb-3 mt-8 scroll-mt-24 text-xl font-semibold text-text-primary"
        {...props}
      />
    ),
    h4: (props) => (
      <h4
        className="mb-2 mt-6 scroll-mt-24 text-lg font-semibold text-text-primary"
        {...props}
      />
    ),
    p: (props) => (
      <p className="mb-4 leading-relaxed text-text-secondary" {...props} />
    ),
    ul: (props) => (
      <ul className="mb-4 ml-6 list-disc space-y-2 text-text-secondary" {...props} />
    ),
    ol: (props) => (
      <ol className="mb-4 ml-6 list-decimal space-y-2 text-text-secondary" {...props} />
    ),
    li: (props) => <li className="leading-relaxed" {...props} />,
    blockquote: (props) => (
      <blockquote
        className="my-6 border-l-4 border-brand/30 pl-4 italic text-text-secondary"
        {...props}
      />
    ),
    code: (props) => (
      <code
        className="rounded bg-gray-100 px-1.5 py-0.5 text-sm font-mono text-brand-dark dark:bg-gray-800 dark:text-brand-light"
        {...props}
      />
    ),
    pre: (props) => (
      <pre className="my-6 overflow-x-auto rounded-xl bg-gray-900 p-4 text-sm text-gray-100">
        {props.children}
      </pre>
    ),
    table: (props) => (
      <div className="my-6 overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-800">
        <table className="w-full text-left text-sm" {...props} />
      </div>
    ),
    th: (props) => (
      <th
        className="border-b border-gray-100 bg-gray-50 px-4 py-3 font-semibold text-text-primary dark:border-gray-800 dark:bg-gray-900"
        {...props}
      />
    ),
    td: (props) => (
      <td
        className="border-b border-gray-50 px-4 py-3 text-text-secondary last:border-0 dark:border-gray-800"
        {...props}
      />
    ),
    hr: () => <hr className="my-8 border-gray-200 dark:border-gray-800" />,
    strong: (props) => <strong className="font-semibold text-text-primary" {...props} />,
    img: MdxImage,
    a: MdxLink,
    // Custom components
    Callout,
    ProTip,
    StatCard,
    ComparisonTable,
    ConversionCta,
  };
}
