"use client";

import { PostHogProvider } from "@/components/PostHogProvider";
import {
  StrategyCallProvider,
  StrategyCallPopup,
  BookingFormPopup,
} from "@/components/booking";
import type { ReactNode } from "react";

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
    </PostHogProvider>
  );
}
