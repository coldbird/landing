import type { SiteConfig, NavLink, FooterLinkGroup, ContactItem } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "Coldbirds",
  tagline: "Enterprise-grade email delivery made simple.",
  description:
    "Stop losing revenue to poor email deliverability. Coldbirds delivers reliable, scalable email infrastructure designed for cold outreach.",
  url: "https://coldbirds.com",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Pricing", href: "#pricing" },
];

export const CTA_LINKS = {
  chatWithSales: "#chat-with-sales",
  startNow: "#start-now",
  login: "#login",
  claimFree: "#claim-free",
  exploreProviders: "#providers",
} as const;

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Pricing", href: "#pricing" },
      { label: "Features", href: "#features" },
      { label: "Dashboard", href: "#dashboard" },
    ],
  },
];

export const CONTACT_ITEMS: readonly ContactItem[] = [
  { label: "Email", value: "contact@coldbirds.com", href: "mailto:contact@coldbirds.com" },
  { label: "Support", value: "support@coldbirds.com", href: "mailto:support@coldbirds.com" },
];

export const COPYRIGHT_TEXT =
  "© 2025 Elitale Software Private Limited. All rights reserved.";
