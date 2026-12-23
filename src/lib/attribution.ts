/**
 * First-touch attribution: where a visitor came from, captured once per browser.
 * Values are sent to HubSpot contact properties with the same internal names.
 */

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "first_referrer",
  "landing_page",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORAGE_KEY = "cb_first_touch";
const MAX_VALUE_LENGTH = 200;

/**
 * Allowlist the known keys, force strings, trim, cap length, drop empties.
 * Safe for untrusted input (used on the server before writing to HubSpot).
 */
export function sanitizeAttribution(input: unknown): Attribution {
  const result: Attribution = {};
  if (typeof input !== "object" || input === null) return result;
  const record = input as Record<string, unknown>;
  for (const key of ATTRIBUTION_KEYS) {
    const value = record[key];
    if (typeof value !== "string") continue;
    const clean = value.trim().slice(0, MAX_VALUE_LENGTH);
    if (clean) result[key] = clean;
  }
  return result;
}

/** Host + path of an external referrer, no query string. Empty if same host or invalid. */
function externalReferrer(referrer: string, currentHost: string): string {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    if (url.host === currentHost) return "";
    return `${url.host}${url.pathname}`;
  } catch {
    return "";
  }
}

/** Read the stored first-touch attribution (empty object on server or if none). */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeAttribution(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

/** Capture first-touch attribution once; never overwrites an existing record. */
export function captureFirstTouchAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const attribution = sanitizeAttribution({
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      first_referrer: externalReferrer(document.referrer, window.location.host),
      landing_page: window.location.pathname,
    });
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Storage blocked: attribution is best effort.
  }
}
