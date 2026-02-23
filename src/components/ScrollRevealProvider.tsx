"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * Wraps children with scroll-reveal observation.
 * Any child with .reveal / .reveal-left / .reveal-right / .reveal-scale
 * will animate in when scrolled into view.
 */
export function ScrollRevealProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useScrollReveal();

  return <div ref={ref}>{children}</div>;
}
