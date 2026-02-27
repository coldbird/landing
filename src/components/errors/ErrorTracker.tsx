"use client";

import { useEffect } from "react";
import { usePostHog } from "posthog-js/react";

interface ErrorTrackerProps {
  readonly statusCode: number;
  readonly errorMessage?: string;
  readonly path?: string;
}

/**
 * Tracks error page views in PostHog.
 * Fires a single `error_page_viewed` event on mount.
 */
export function ErrorTracker({
  statusCode,
  errorMessage,
  path,
}: ErrorTrackerProps): null {
  const posthog = usePostHog();

  useEffect(() => {
    if (!posthog) return;

    const currentPath = path ?? (typeof window !== "undefined" ? window.location.pathname : "/");

    posthog.capture("error_page_viewed", {
      error_code: statusCode,
      error_message: errorMessage ?? `HTTP ${statusCode}`,
      error_path: currentPath,
      referrer: typeof document !== "undefined" ? document.referrer : "",
      $current_url: typeof window !== "undefined" ? window.location.href : "",
    });
  }, [posthog, statusCode, errorMessage, path]);

  return null;
}
