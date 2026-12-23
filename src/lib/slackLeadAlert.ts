import { after } from "next/server";
import type { Attribution } from "@/lib/attribution";

/**
 * Slack alert for new leads. Server-only.
 *
 * The webhook URL(s) come from SLACK_LEADS_WEBHOOK_URL (comma separated for
 * several channels). Never put a URL in code. The alert is best effort: it
 * never throws and never delays a lead save by more than the timeout.
 */

const HUBSPOT_PORTAL_ID = "244251384";
const HUBSPOT_APP_HOST = "https://app-na2.hubspot.com";
const SLACK_WEBHOOK_PREFIX = "https://hooks.slack.com/services/";
const TIMEOUT_MS = 2500;
const MAX_FIELD_LENGTH = 200;

export type LeadStage = "new" | "submitted";

export interface LeadAlertDetails {
  fullName?: string;
  email?: string;
  countryCode?: string;
  phoneNumber?: string;
  country?: string;
  timezone?: string;
  segment?: string;
  mailbox_count?: string;
  monthly_email_volume?: string;
  primary_pain?: string;
  current_tool?: string;
  preferredDate?: string | null;
}

export interface LeadAlert {
  stage: LeadStage;
  contactId?: string;
  details: LeadAlertDetails;
  attribution?: Attribution;
}

/** Slack mrkdwn escape: neutralises <@user>, <!channel> and links from form text. */
function escapeSlack(value: string): string {
  return value
    .slice(0, MAX_FIELD_LENGTH)
    .replace(/[\r\n]+/g, " ")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .trim();
}

function line(label: string, value: string | null | undefined): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  return `*${label}:* ${escapeSlack(value)}`;
}

export function hubspotContactUrl(contactId: string | undefined): string | null {
  if (!contactId || !/^\d+$/.test(contactId)) return null;
  return `${HUBSPOT_APP_HOST}/contacts/${HUBSPOT_PORTAL_ID}/record/0-1/${contactId}`;
}

function section(title: string, rows: Array<string | null>): string | null {
  const present = rows.filter((row): row is string => row !== null);
  return present.length > 0 ? [`*${title}*`, ...present].join("\n") : null;
}

export function buildLeadAlertText(alert: LeadAlert): string {
  const { stage, details: d, attribution: a } = alert;
  const phone = d.phoneNumber ? `${d.countryCode ?? ""}${d.phoneNumber}` : undefined;
  const title =
    stage === "submitted"
      ? ":white_check_mark: *New lead: demo form completed*"
      : ":eyes: *New lead: started the demo form but has not finished*";

  const who = section("Who they are", [
    line("Name", d.fullName),
    line("Email", d.email),
    line("Phone", phone),
    line("Business type", d.segment),
    line("Mailboxes", d.mailbox_count),
    line("Monthly email volume", d.monthly_email_volume),
    line("Main pain", d.primary_pain),
    line("Current tool", d.current_tool),
  ]);

  const meeting = section("Meeting", [
    stage === "submitted"
      ? line("Preferred date (from the form)", d.preferredDate ?? "none chosen")
      : "No call date yet (form not finished)",
  ]);

  const hasSource = a && Object.values(a).some((v) => typeof v === "string" && v.trim());
  const how = section("How they found us", [
    line("Source", a?.utm_source),
    line("Medium", a?.utm_medium),
    line("Campaign", a?.utm_campaign),
    line("Came from", a?.first_referrer),
    line("First page seen", a?.landing_page),
    hasSource ? null : "Direct or unknown (no source captured)",
  ]);

  const where = section("Where they are from", [
    line("Country", d.country),
    line("Timezone", d.timezone),
  ]);

  const url = hubspotContactUrl(alert.contactId);
  const link = url ? `<${url}|Open this contact in HubSpot>` : "_HubSpot contact link not available_";
  const time = `_${new Date().toISOString().replace("T", " ").slice(0, 16)} UTC_`;

  return [title, who, meeting, how, where, link, time]
    .filter((part): part is string => part !== null)
    .join("\n\n");
}

function webhookUrls(): string[] {
  return (process.env.SLACK_LEADS_WEBHOOK_URL ?? "")
    .split(",")
    .map((url) => url.trim())
    .filter((url) => url.startsWith(SLACK_WEBHOOK_PREFIX));
}

/**
 * Fire the alert after the response is sent when Next allows it, so the visitor
 * never waits on Slack. Outside a request scope (tests) it simply awaits.
 */
export async function notifyLead(alert: LeadAlert): Promise<void> {
  try {
    after(() => sendLeadAlert(alert));
  } catch {
    await sendLeadAlert(alert);
  }
}

/** Post the alert. Resolves in all cases; failures are logged without the URL. */
export async function sendLeadAlert(alert: LeadAlert): Promise<void> {
  const urls = webhookUrls();
  if (urls.length === 0) return;

  const body = JSON.stringify({ text: buildLeadAlertText(alert) });
  const results = await Promise.allSettled(
    urls.map((url) =>
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }),
    ),
  );
  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Slack lead alert failed:", result.reason instanceof Error ? result.reason.name : "error");
    } else if (!result.value.ok) {
      console.error("Slack lead alert rejected, status", result.value.status);
    }
  }
}
