"use client";

import { useCallback, type MouseEvent } from "react";

/**
 * Returns an onClick handler that creates a ripple circle
 * at the click coordinates inside the target element.
 *
 * Requires the element to have the `btn-ripple` CSS class.
 */
export function useRipple(): (e: MouseEvent<HTMLElement>) => void {
  return useCallback((e: MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const circle = document.createElement("span");
    const diameter = Math.max(target.clientWidth, target.clientHeight);
    const radius = diameter / 2;
    const rect = target.getBoundingClientRect();

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add("ripple-circle");

    // Remove any existing ripple before adding new one
    const existing = target.querySelector(".ripple-circle");
    if (existing) existing.remove();

    target.appendChild(circle);

    // Clean up after animation
    setTimeout(() => circle.remove(), 600);
  }, []);
}
