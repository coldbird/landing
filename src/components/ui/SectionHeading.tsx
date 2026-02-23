import type { SectionHeadingProps } from "@/types";

export function SectionHeading({
  title,
  highlight,
  subtitle,
  centered = true,
  className = "",
  light = false,
}: SectionHeadingProps): React.JSX.Element {
  const alignment = centered ? "text-center" : "text-left";
  const titleColor = light ? "text-white" : "text-text-primary";
  const subtitleColor = light ? "text-white/70" : "text-text-secondary";

  return (
    <div className={`reveal ${alignment} ${className}`}>
      <h2
        className={`text-2xl leading-snug font-bold sm:text-3xl lg:text-4xl ${titleColor}`}
      >
        {title}{" "}
        {highlight && (
          <span className="relative inline-block text-brand">{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-base sm:text-lg ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
