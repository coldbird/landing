"use client";

import { getCalApi } from "@calcom/embed-react";
import posthog from "posthog-js";
import { useCallback, useEffect, useRef } from "react";
import { CTA_LINKS } from "@/config/site";

const CAL_LINK = "elitale/coldbirds";

/**
 * Initialises Cal.com embed and returns a callback that
 * opens the booking modal (desktop) or falls back to redirect (mobile).
 *
 * Every open is tracked via PostHog as `cal_booking_popup_opened`.
 * After a successful booking the user is redirected to the signup page.
 */
export function useCalPopup(): (source?: string) => void {
  const calReady = useRef(false);

  useEffect(() => {
    void (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#307cae" } },
      });

      // Redirect to signup after a successful booking
      cal("on", {
        action: "bookingSuccessful",
        callback: () => {
          posthog.capture("cal_booking_completed", {
            url: window.location.href,
          });
          window.location.href = CTA_LINKS.startNow;
        },
      });

      calReady.current = true;
    })();
  }, []);

  const openPopup = useCallback((source?: string) => {
    // Track the click in PostHog
    posthog.capture("cal_booking_popup_opened", {
      source: source ?? "unknown",
      device: window.innerWidth >= 1024 ? "desktop" : "mobile",
      url: window.location.href,
    });

    // On large screens open the modal; on mobile redirect
    if (window.innerWidth >= 1024 && calReady.current) {
      void (async () => {
        const cal = await getCalApi();
        cal("modal", {
          calLink: CAL_LINK,
          config: { layout: "month_view" },
        });
      })();
    } else {
      window.open(`https://cal.com/${CAL_LINK}`, "_blank", "noopener");
    }
  }, []);

  return openPopup;
}
