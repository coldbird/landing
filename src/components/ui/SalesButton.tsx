"use client";

import { useCalPopup } from "@/hooks/useCalPopup";
import { useRipple } from "@/hooks/useRipple";
import type { ButtonVariant, ButtonSize } from "@/types";
import type { MouseEvent, ReactNode } from "react";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-dark shadow-md hover:shadow-lg !font-normal text-lg",
  secondary:
    "bg-brand-accent text-white hover:bg-green-600 shadow-md hover:shadow-lg",
  outline: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
  ghost: "text-brand hover:text-brand-dark hover:underline",
  sales:
    "bg-[#2A812D] text-white hover:bg-[#236f26] shadow-none !font-normal text-lg",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
  nav: "px-6 py-2.5 text-sm",
};

interface SalesButtonProps {
  readonly children: ReactNode;
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly className?: string;
  /** Identifies where the click came from (for PostHog tracking). */
  readonly source?: string;
}

/**
 * A "Chat with Sales" button that opens a Cal.com popup on desktop
 * (instead of navigating away) and tracks the click via PostHog.
 *
 * Includes a ripple animation on click.
 */
export function SalesButton({
  children,
  variant = "sales",
  size = "lg",
  className = "",
  source = "unknown",
}: SalesButtonProps): React.JSX.Element {
  const openCal = useCalPopup();
  const handleRipple = useRipple();

  const classes = [
    "btn-ripple inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer hover:scale-[1.03] active:scale-[0.98]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    handleRipple(e);
    openCal(source);
  };

  return (
    <button type="button" onClick={handleClick} className={classes}>
      {children}
    </button>
  );
}
