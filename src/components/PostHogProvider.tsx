"use client";

import { NEXT_PUBLIC_POSTHOG_HOST, NEXT_PUBLIC_POSTHOG_KEY } from "@/config/constant";
import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { useEffect, type ReactNode } from "react";

/** Initialise PostHog once on the client. */
function usePostHogInit(): void {
  useEffect(() => {
    if (!NEXT_PUBLIC_POSTHOG_KEY) return;

    posthog.init(NEXT_PUBLIC_POSTHOG_KEY, {
      api_host: NEXT_PUBLIC_POSTHOG_HOST,
      person_profiles: "identified_only",
      // PostHog captures the first load and every client-side route change itself.
      // A manual child-component capture ran before this init and was dropped.
      capture_pageview: "history_change",
      capture_pageleave: true,
      autocapture: true,
    });
  }, []);
}

interface PostHogProviderProps {
  readonly children: ReactNode;
}

export function PostHogProvider({ children }: PostHogProviderProps): React.JSX.Element {
  usePostHogInit();

  if (!NEXT_PUBLIC_POSTHOG_KEY) {
    // No key configured — render children without PostHog wrapper
    return <>{children}</>;
  }

  return <PHProvider client={posthog}>{children}</PHProvider>;
}
