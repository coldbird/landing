import type { SiteConfig, NavLink, FooterLinkGroup, ContactItem } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "coldBirds",
  tagline: "Cold email infrastructure that protects your deliverability — on autopilot.",
  description:
    "coldBirds provisions isolated mailboxes from Azure, Google Workspace & Outlook with dedicated IPs, auto DNS, 6-hour health monitoring, and a free dedicated VA per account.",
  url: "https://coldbirds.com",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "How It Works", href: "#how-it-works" },
];

export const CTA_LINKS = {
  chatWithSales: "https://calendly.com/coldbirds/demo",
  startNow: "https://app.coldbirds.com/register",
  login: "https://app.coldbirds.com/login",
  claimFree: "https://app.coldbirds.com/register?trial=20",
  exploreProviders: "#providers",
} as const;

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Dashboard", href: "#dashboard" },
    ],
  },
];

export const CONTACT_ITEMS: readonly ContactItem[] = [
  { label: "Email", value: "contact@coldbirds.com", href: "mailto:contact@coldbirds.com" },
  { label: "Support", value: "support@coldbirds.com", href: "mailto:support@coldbirds.com" },
];

export const COPYRIGHT_TEXT =
  "© 2026 Elitale Software. All rights reserved.";
