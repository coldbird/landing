import type { ButtonProps, ButtonVariant } from "@/types";
import Link from "next/link";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-md hover:shadow-lg !font-normal text-lg",
  secondary:
    "bg-brand-accent text-white hover:bg-green-600 shadow-md hover:shadow-lg",
  outline: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
  ghost: "text-brand hover:text-brand-dark hover:underline",
  sales:
    "bg-[#2A812D] text-white hover:bg-[#236f26] shadow-none !font-normal text-lg",
  glow:
    "bg-brand text-white shadow-[0_0_30px_rgba(48,124,174,0.45)] hover:bg-brand-light hover:shadow-[0_0_44px_rgba(66,147,201,0.6)] !font-medium",
  glass:
    "bg-white/10 text-white border border-white/20 backdrop-blur hover:bg-white/20 !font-medium",
};

const SIZE_CLASSES: Record<string, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

function isLink(props: ButtonProps): props is ButtonProps & { href: string } {
  return "href" in props && typeof props.href === "string";
}

export function Button(props: ButtonProps): React.JSX.Element {
  const { variant = "primary", size = "md", className = "", children } = props;

  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer hover:scale-[1.03] active:scale-[0.98]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  if (isLink(props)) {
    const { href, external } = props;

    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonType = "type" in props ? (props.type ?? "button") : "button";

  return (
    <button type={buttonType} className={classes}>
      {children}
    </button>
  );
}
