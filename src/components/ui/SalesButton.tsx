"use client";

import { useStrategyCall } from "@/components/booking";
import { useRipple } from "@/hooks/useRipple";
import type { ButtonVariant, ButtonSize } from "@/types";
import type { MouseEvent, ReactNode } from "react";
import posthog from "posthog-js";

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
 * A "Book Your 1-1 Strategy Call" button that opens the strategy call popup
 * and tracks the click via PostHog.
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
  const { openFormPopupDirect } = useStrategyCall();
  const handleRipple = useRipple();

  const classes = [
    "btn-ripple inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer hover:scale-[1.03] active:scale-[0.98]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    handleRipple(e);
    posthog.capture("strategy_call_form_opened", {
      source,
      device: window.innerWidth >= 1024 ? "desktop" : "mobile",
      url: window.location.href,
    });
    openFormPopupDirect();
  };

  return (
    <button type="button" onClick={handleClick} className={classes}>
      {children}
    </button>
  );
}
