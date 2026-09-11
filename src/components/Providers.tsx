"use client";

import { PostHogProvider } from "@/components/PostHogProvider";
import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google'
import {
  StrategyCallProvider,
  StrategyCallPopup,
  BookingFormPopup,
} from "@/components/booking";
import type { ReactNode } from "react";
import FaceBookPixel from "@/marketing/facebook";
import HubspotTracking from "@/marketing/hubspot";

interface ProvidersProps {
  readonly children: ReactNode;
}

/**
 * Client-side providers wrapper that includes:
 * - PostHog analytics
 * - Strategy call booking popups
 */
export function Providers({ children }: ProvidersProps): React.JSX.Element {
  return (
    <PostHogProvider>
      <StrategyCallProvider>
        {children}
        <StrategyCallPopup />
        <BookingFormPopup />
      </StrategyCallProvider>
      <GoogleAnalytics gaId="G-E1ZSYYP1NT" />
      <GoogleTagManager gtmId="G-E1ZSYYP1NT"/>
      <FaceBookPixel />
      <HubspotTracking />
    </PostHogProvider>
  );
}
