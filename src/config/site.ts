import type { SiteConfig, NavLink, FooterLinkGroup, ContactItem } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "coldBirds",
  tagline: "Cold email infrastructure that protects your deliverability — on autopilot.",
  description:
    "coldBirds provisions isolated mailboxes from Azure, Google Workspace & Outlook with dedicated IPs, auto DNS, 6-hour health monitoring, and a free dedicated VA per account.",
  url: "https://www.coldbirds.com",
};

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Tools", href: "/tools" },
  { label: "Blog", href: "/blog" },
];

export const CTA_LINKS = {
  chatWithSales: "https://cal.com/elitale/coldbirds",
  startNow: "https://sequencer.coldbirds.com/signup",
  login: "https://sequencer.coldbirds.com/login",
  claimFree: "https://sequencer.coldbirds.com/signup?trial=20",
  exploreProviders: "#providers",
  // ── Sequencer (home /) ──
  startTrial: "https://sequencer.coldbirds.com/signup",
  sequencerLogin: "https://sequencer.coldbirds.com/login",
  bookDemo: "https://cal.com/elitale/coldbirds",
  apiDocs: "https://sequencer.coldbirds.com/api/docs",
} as const;

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Dashboard", href: "/#dashboard" },
      { label: "Book a Demo", href: "/book-a-demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Tool", href: "/tools" },
      { label: "sitemap.xml", href: "/sitemap.xml" },
      { label: "RSS Feed", href: "/blog/feed.xml" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "All Tools", href: "/tools" },
      { label: "Subject Line Analyzer", href: "/tools/subject-line-analyzer" },
      { label: "Mailbox Calculator", href: "/tools/mailbox-calculator" },
      { label: "DNS Record Generator", href: "/tools/dns-record-generator" },
      { label: "Inbox Placement Test", href: "/tools/inbox-placement-test" },
      { label: "ROI Calculator", href: "/tools/cold-email-roi-calculator" },
    ],
  },
];

export const CONTACT_ITEMS: readonly ContactItem[] = [
  { label: "Email", value: "contact@coldbirds.com", href: "mailto:contact@coldbirds.com" },
  { label: "Support", value: "support@coldbirds.com", href: "mailto:support@coldbirds.com" },
];

export const COPYRIGHT_TEXT =
  `© ${new Date().getFullYear()} Elitale Software. All rights reserved.`;
