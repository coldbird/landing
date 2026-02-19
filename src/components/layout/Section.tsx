import type { SectionProps } from "@/types";

const BG_CLASSES: Record<string, string> = {
  white: "bg-white",
  light: "bg-surface",
  dark: "bg-brand-navy",
};

export function Section({
  children,
  className = "",
  id,
  background = "white",
}: SectionProps): React.JSX.Element {
  return (
    <section id={id} className={`${BG_CLASSES[background]} py-16 md:py-20 lg:py-24 ${className}`}>
      {children}
    </section>
  );
}
