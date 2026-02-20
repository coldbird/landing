import type {
  FeatureData,
  OfferBullet,
  PainPointData,
  ProviderData,
  StatItemData,
} from "@/types";

// ── Hero Section ──
export const HERO_CONTENT = {
  titleLine1: "Stop Losing Revenue to Poor",
  titleHighlight: "Email",
  titleLine2: "Deliverability",
  subtitle: "Enterprise-grade email delivery made simple.",
  description:
    "Most email infrastructures are unstable. Coldbirds delivers reliable, scalable email infrastructure designed for cold outreach – so your messages actually reach inboxes.",
} as const;

// ── Stats Section ──
export const STATS_ITEMS: readonly StatItemData[] = [
  {
    value: "920+",
    label: "Current users",
    description: "Trusted by professionals and enterprise companies",
  },
  {
    value: "1M+",
    label: "Email sent",
    description: "Delivering messages at scale with precision and speed",
  },
  {
    value: "95%",
    label: "Deliverability",
    description: "AI powered infrastructure ensuring optimal inbox placement",
  },
  {
    value: "20+",
    label: "Active Countries",
    description: "Serving clients and inboxes across the globe",
  },

  {
    value: "20+",
    label: "Active Countries",
    description: "Serving clients and inboxes across the globe",
  },
];

// ── Pain Points Section ──
export const PAIN_POINTS_HEADING = "The Real Cost of Unstable Infrastructure";

export const PAIN_POINTS_ITEMS: readonly PainPointData[] = [
  {
    title: "Lost Revenue",
    description:
      "Emails don't get delivered = missed opportunities and lost deals.",
  },
  {
    title: "Higher Costs",
    description:
      "Paying for leads who never see your message crashes your budget.",
  },
  {
    title: "Stalled Growth",
    description:
      "Can't safely scale your outreach without infrastructure breakdowns.",
  },
];

// ── Features Section ──
export const FEATURES_HEADING = {
  title: "Built for Stability, Scale,",
  highlight: "and Peace of Mind",
} as const;

export const FEATURES_ITEMS: readonly FeatureData[] = [
  {
    title: "ONE-CLICK MAILBOX SETUP",
    description:
      "Up and running in minutes, not days. No complex configuration required.",
    iconName: "mail",
  },
  {
    title: "ELASTIC PRICING",
    description:
      "Up and running in minutes, not days. No complex configuration required.",
    iconName: "trending-up",
  },
  {
    title: "ISOLATED SETUP",
    description:
      "Up and running in minutes, not days. No complex configuration required.",
    iconName: "shield",
  },
  {
    title: "AUTOMATED WARNINGS",
    description:
      "Up and running in minutes, not days. No complex configuration required.",
    iconName: "zap",
  },
];

// ── Mailbox Providers Section ──
export const PROVIDERS_HEADING = "Choose your Mailbox Provider";

export const PROVIDERS_DESCRIPTION =
  "With our integrations and open API, you can migrate data across multiple platforms. This empowers you to continue using the tools you already love. This empowers you to continue using the tools you already love.";

export const PROVIDERS_ITEMS: readonly ProviderData[] = [
  { name: "Google", color: "#4285F4", initial: "G" },
  { name: "Outlook", color: "#F25022", initial: "O" },
  { name: "Adobe", color: "#FF0000", initial: "A" },
  { name: "Zoho", color: "#2563EB", initial: "Z" },
  { name: "Mailchimp", color: "#16A34A", initial: "M" },
  { name: "SendGrid", color: "#1D4ED8", initial: "S" },
  { name: "AWS SES", color: "#0EA5E9", initial: "A" },
  { name: "Mailgun", color: "#EF4444", initial: "M" },
  { name: "Postmark", color: "#3B82F6", initial: "P" },
];

// ── Dashboard Section ──
export const DASHBOARD_CONTENT = {
  title: "Manage Your Emails Seamlessly with",
  titleHighlight: "Coldbirds Dashboard",
  subtitle:
    "Powerful analytics, real-time insights, and a clean interface built for professionals.",
} as const;

// ── Offer Section ──
export const OFFER_CONTENT = {
  title: "Get 20 mailboxes",
  subtitle: "FREE for Your First Month",
  description:
    "Experience enterprise-grade email infrastructure with no commitment. Test our future mailboxes at scale and see the difference in deliverability before you pay a cent.",
} as const;

export const OFFER_BULLETS: readonly OfferBullet[] = [
  { text: "Limited time offer" },
  { text: "No credit card required" },
  { text: "Try our premium infrastructure risk-free" },
];

// ── Final CTA Section ──
export const FINAL_CTA_CONTENT = {
  title: "Ready to Fix Your",
  titleHighlight: "Email Deliverability?",
  description:
    "Join as a founding member and get unbeatable early-adopter pricing. Your feedback shapes our future.",
} as const;
