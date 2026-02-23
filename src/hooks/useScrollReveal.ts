"use client";

import { useEffect, useRef } from "react";

/**
 * Custom hook that observes elements with .reveal, .reveal-left, .reveal-right, .reveal-scale
 * classes and adds .visible when they enter the viewport.
 *
 * Usage: call useScrollReveal() in any client component that wraps reveal-animated elements.
 */
export function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = root.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .img-reveal, .reveal-bounce, .reveal-rotate, .reveal-blur, .reveal-slide-bounce, .reveal-flip"
    );

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
