"use client";

import { NEXT_PUBLIC_POSTHOG_HOST, NEXT_PUBLIC_POSTHOG_KEY } from "@/config/constant";
import posthog from "posthog-js";
import { PostHogProvider as PHProvider, usePostHog } from "posthog-js/react";
import { useEffect, type ReactNode } from "react";

/** Initialise PostHog once on the client. */
function usePostHogInit(): void {
  useEffect(() => {
    if (!NEXT_PUBLIC_POSTHOG_KEY) return;

    posthog.init(NEXT_PUBLIC_POSTHOG_KEY, {
      api_host: NEXT_PUBLIC_POSTHOG_HOST,
      person_profiles: "identified_only",
      capture_pageview: false, // we fire manually for SPA route changes
      capture_pageleave: true,
      autocapture: true,
    });
  }, []);
}

/** Track SPA page views on route change. */
function PostHogPageView(): null {
  const ph = usePostHog();

  useEffect(() => {
    if (!ph) return;

    const url = window.location.href;
    ph.capture("$pageview", {
      $current_url: url,
    });
  }, [ph]);

  return null;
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

  return (
    <PHProvider client={posthog}>
      <PostHogPageView />
      {children}
    </PHProvider>
  );
}
