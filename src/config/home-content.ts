/* ─── Sequencer landing (home /) content ─── */
/* All copy maps to a real capability shipped in ../sequence — no invented features. */
/* Icons are stored as iconName strings and resolved by OUTCOME_ICON_MAP. */

import type {
  DiffRow,
  FaqItem,
  FeaturePillarData,
  FinalCtaContent,
  HeroContent,
  HowItWorksStep,
  PricingPlan,
  ProviderStripContent,
  TrustContent,
} from "@/types/home";

import heroShot from "@/assets/dashboard/see-mailboxes.png";
import sequencesShot from "@/assets/dashboard/warmup-strategy.png";
import aiShot from "@/assets/dashboard/customer.png";
import safeSendingShot from "@/assets/dashboard/runnig-health-checks.png";
import deliverabilityShot from "@/assets/dashboard/warmup-analytics.png";
import uniboxShot from "@/assets/dashboard/reply.png";
import hygieneShot from "@/assets/dashboard/customer.png";
import analyticsShot from "@/assets/dashboard/warmup-analytics.png";
import googleLogo from "@/assets/providers/google.png";
import m365Logo from "@/assets/providers/m365.png";
import zohoLogo from "@/assets/providers/zoho.png";
import protonLogo from "@/assets/providers/proton.png";
import icloudLogo from "@/assets/providers/icloud.png";
import yahooLogo from "@/assets/providers/yahoo.png";
import azureLogo from "@/assets/providers/azure.png";

// ── 1 · Hero ──────────────────────────────────────────────────────────────
export const HERO_CONTENT: HeroContent = {
  eyebrow: "AI-native cold-email sequencer for agencies & operators",
  title: "Cold email that lands -",
  highlight: "and replies you'll actually see.",
  subtitle:
    "Bird, your AI assistant, researches a site and writes the whole sequence — then sends safely and catches every reply in one inbox. Bring mailboxes you own or buy them from any provider inside coldBirds — we handle SPF, DKIM and DMARC so you never touch DNS.",
  microcopy:
    "15-day free trial · No credit card · Connect or buy Google, Microsoft 365, Zoho, Proton & SMTP",
  primaryCta: "Start 15-day free trial",
  secondaryCta: "Book a demo",
  chips: [
    "AI writes your sequences (Bird)",
    "15-minute reply detection",
    "$20/mo — everything included",
  ],
  screenshot: {
    src: heroShot,
    alt: "coldBirds sequencer dashboard showing connected mailboxes and live sending health",
  },
};

// ── 2 · Provider / trust strip ──────────────────────────────────────────────
export const PROVIDER_STRIP_CONTENT: ProviderStripContent = {
  title: "Connect what you own — or buy fresh",
  subtitle:
    "Google, Microsoft 365, Zoho, Proton, iCloud, Yahoo, Azure or any SMTP. One sequencer, every provider — no lock-in to a single rented pool.",
  zeroDns:
    "Zero DNS setup — we configure SPF, DKIM & DMARC for you.",
  providers: [
    { name: "Google", src: googleLogo },
    { name: "Microsoft 365", src: m365Logo },
    { name: "Zoho", src: zohoLogo },
    { name: "Proton", src: protonLogo },
    { name: "iCloud", src: icloudLogo },
    { name: "Yahoo", src: yahooLogo },
    { name: "Azure", src: azureLogo },
  ],
};

// ── 3–9 · Feature pillars (alternating FeaturePillar) ───────────────────────
export const HOME_PILLARS: readonly FeaturePillarData[] = [
  {
    id: "sequences",
    eyebrow: "Sequences",
    iconName: "rocket",
    title: "Build & launch campaigns",
    highlight: "in minutes",
    description:
      "Multi-step sequences with per-step copy, A/B variants and smart delays — set it up once and let it run.",
    outcome: "I launched a real campaign in minutes",
    subBenefits: [
      {
        iconName: "split",
        title: "A/B test every step",
        description:
          "Run subject and body variants and let the winners speak for themselves.",
      },
      {
        iconName: "calendar",
        title: "Business-day-aware delays",
        description:
          "A '3-day wait' means 3 working days — your steps never land on a Saturday.",
      },
      {
        iconName: "globe",
        title: "Timezone-correct sending",
        description:
          "Each prospect gets your email at the right local hour, automatically.",
      },
    ],
    screenshot: {
      src: sequencesShot,
      alt: "Sequence builder with multi-step campaign, delays and A/B variants",
    },
    side: "right",
  },
  {
    id: "ai",
    eyebrow: "AI — meet Bird",
    iconName: "sparkles",
    title: "AI that does",
    highlight: "the work",
    description:
      "Bird researches a website, drafts the whole sequence, rewrites your copy and helps triage replies — then hands you the keyboard.",
    outcome: "My AI already wrote the sequence for me",
    subBenefits: [
      {
        iconName: "bot",
        title: "Bird, your in-app assistant",
        description:
          "Chat to build campaigns, edit copy and run the product hands-free.",
      },
      {
        iconName: "pen-line",
        title: "AI sequence generation",
        description:
          "Point Bird at a website and get a full, on-brand sequence to refine.",
      },
      {
        iconName: "plug",
        title: "Agent-ready by design",
        description:
          "A 40-tool MCP server and REST API let your own AI agents drive coldBirds.",
      },
    ],
    screenshot: {
      src: aiShot,
      alt: "Bird AI assistant generating a cold email sequence from a website",
    },
    side: "left",
  },
  {
    id: "safe-sending",
    eyebrow: "Safe sending",
    iconName: "shield-check",
    title: "Send at scale",
    highlight: "without the fear",
    description:
      "Sleep at night knowing your mailboxes won't burn. coldBirds paces every send, respects your limits and never double-sends.",
    outcome: "I can finally sleep — my mailboxes won't burn",
    subBenefits: [
      {
        iconName: "gauge",
        title: "Per-mailbox caps & windows",
        description:
          "Daily and hourly limits, sending windows and weekend skipping, enforced for you.",
      },
      {
        iconName: "shuffle",
        title: "Smart contact distribution",
        description:
          "Volume is balanced across mailboxes so no single inbox gets pushed too hard.",
      },
      {
        iconName: "refresh",
        title: "Never double-sends",
        description:
          "Resilient send jobs resume exactly where they left off — a hiccup never emails a prospect twice.",
      },
    ],
    screenshot: {
      src: safeSendingShot,
      alt: "Campaign sending settings with per-mailbox limits and health checks",
    },
    side: "right",
  },
  {
    id: "deliverability",
    eyebrow: "Deliverability",
    iconName: "inbox",
    title: "Land in the inbox,",
    highlight: "not in spam",
    description:
      "Adaptive warmup, smart throttling and real placement analytics protect the reputation of whatever mailboxes you bring or buy.",
    outcome: "I hit the primary inbox, not spam",
    subBenefits: [
      {
        iconName: "trending-up",
        title: "Real placement analytics",
        description:
          "See genuine inbox-vs-spam placement per mailbox — not just 'delivered'.",
      },
      {
        iconName: "server",
        title: "Protects the mailboxes you bring",
        description:
          "Per-mailbox reputation tracking and velocity throttling keep the boxes you own — or buy — out of spam.",
      },
      {
        iconName: "activity",
        title: "Always-on health checks",
        description:
          "Mailbox SMTP, IMAP and DNS health is monitored and auto-flagged before it bites.",
      },
    ],
    screenshot: {
      src: deliverabilityShot,
      alt: "Warmup analytics showing real inbox-versus-spam placement per mailbox",
    },
    side: "left",
  },
  {
    id: "unibox",
    eyebrow: "Unibox",
    iconName: "mails",
    title: "One inbox for",
    highlight: "every reply",
    description:
      "Real-time reply detection brings every response into one Gmail-style inbox and pauses the sequence the moment a prospect writes back.",
    outcome: "I never miss a hot reply again",
    subBenefits: [
      {
        iconName: "clock",
        title: "15-minute reply detection",
        description:
          "We scan your mailboxes every 15 minutes so hot replies surface fast.",
      },
      {
        iconName: "messages-square",
        title: "Thread-based matching",
        description:
          "Replies are matched by thread, catching responses from forwarded or alternate addresses.",
      },
      {
        iconName: "pause",
        title: "Auto-pause on reply",
        description:
          "The sequence stops the instant someone replies — no awkward follow-ups.",
      },
    ],
    screenshot: {
      src: uniboxShot,
      alt: "Unibox showing a prospect reply with folders for replies, bounces and spam",
    },
    side: "right",
  },
  {
    id: "list-hygiene",
    eyebrow: "List hygiene",
    iconName: "list-filter",
    title: "Clean lists,",
    highlight: "protected reputation",
    description:
      "Validate contacts on import, dedupe globally and suppress permanently — so you only ever email real, reachable people.",
    outcome: "I only ever email real people",
    subBenefits: [
      {
        iconName: "filter",
        title: "Pre-import validation",
        description:
          "Invalid, duplicate, role-based and catch-all addresses are filtered before they ever send.",
      },
      {
        iconName: "users",
        title: "Global dedupe",
        description:
          "Contacts are de-duplicated across every sequence and teammate.",
      },
      {
        iconName: "ban",
        title: "Permanent suppression",
        description:
          "Unsubscribes and bounces are suppressed forever, across all campaigns.",
      },
    ],
    screenshot: {
      src: hygieneShot,
      alt: "Contact import validation filtering invalid and duplicate addresses",
    },
    side: "left",
  },
  {
    id: "analytics",
    eyebrow: "Analytics & reporting",
    iconName: "bar-chart",
    title: "Know what's",
    highlight: "actually working",
    description:
      "MPP-aware analytics separate real human engagement from Apple-proxied opens, with reports per sequence and per mailbox.",
    outcome: "I finally see the real numbers",
    subBenefits: [
      {
        iconName: "eye",
        title: "MPP-aware opens",
        description:
          "Apple-proxied opens are flagged, so your open rate reflects real humans.",
      },
      {
        iconName: "bar-chart",
        title: "Per-sequence & per-mailbox reports",
        description:
          "Drill into deliverability and engagement wherever it matters.",
      },
      {
        iconName: "link",
        title: "Custom tracking domains",
        description:
          "Clean, branded tracking links keep your sends looking legitimate.",
      },
    ],
    screenshot: {
      src: analyticsShot,
      alt: "Per-sequence analytics with MPP-aware opens, clicks and reply rates",
    },
    side: "right",
  },
];

/** Fail-fast lookup so thin section wrappers stay order-independent. */
export function getPillar(id: string): FeaturePillarData {
  const pillar = HOME_PILLARS.find((item) => item.id === id);
  if (!pillar) {
    throw new Error(`Unknown home pillar: ${id}`);
  }
  return pillar;
}

// ── 11 · How it works ───────────────────────────────────────────────────────
export const HOW_IT_WORKS_OUTCOME = "Zero to first campaign — today";

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    step: "01",
    iconName: "plug",
    title: "Connect or buy mailboxes",
    description:
      "Connect mailboxes you own or buy them from any provider — Google, M365, Zoho, Proton, SMTP. We configure SPF, DKIM & DMARC for you, no DNS work.",
  },
  {
    step: "02",
    iconName: "filter",
    title: "Import your contacts",
    description:
      "Upload a CSV or push via API. We validate, dedupe and suppress bad addresses on the way in.",
  },
  {
    step: "03",
    iconName: "sparkles",
    title: "Build it — or let Bird",
    description:
      "Compose a multi-step sequence yourself, or let Bird research a website and draft the whole thing.",
  },
  {
    step: "04",
    iconName: "inbox",
    title: "Send safely & catch replies",
    description:
      "coldBirds paces every send and surfaces every reply in one inbox. You focus on closing.",
  },
];

// ── 12 · Differentiator table ───────────────────────────────────────────────
export const DIFF_ROWS: readonly DiffRow[] = [
  {
    capability: "Mailboxes",
    coldbirds: "Buy or connect from any provider (Google, M365, Zoho, Proton…) in one place",
    typical: "Locked to one rented pool",
  },
  {
    capability: "Reply detection",
    coldbirds: "Real-time 15-min scans + thread-based matching, auto-pause",
    typical: "Periodic, address-only — replies slip through",
  },
  {
    capability: "Step delays",
    coldbirds: "Business-day aware (a 3-day wait = 3 working days)",
    typical: "Calendar days — steps land on weekends",
  },
  {
    capability: "Send safety",
    coldbirds: "Idempotent jobs + per-mailbox velocity throttling",
    typical: "Best-effort — a restart can double-send",
  },
  {
    capability: "AI",
    coldbirds: "Bird assistant + AI sequence generation, built in",
    typical: "Bolt-on copy AI",
  },
  {
    capability: "AI agents & automation",
    coldbirds:
      "Native MCP server (40 tools) + public REST API — agents run outreach end-to-end",
    typical: "No MCP server, no agent API",
  },
  {
    capability: "Warmup proof",
    coldbirds: "Real inbox-vs-spam placement analytics",
    typical: "'Delivered' counts only",
  },
  {
    capability: "Pricing",
    coldbirds: "One plan, $20/mo, every feature",
    typical: "Tiered plans + per-inbox add-ons",
  },
];

// ── 13 · Pre-launch trust ───────────────────────────────────────────────────
export const TRUST_CONTENT: TrustContent = {
  eyebrow: "Why you can trust a brand-new tool",
  title: "Built by people who live and breathe",
  highlight: "deliverability",
  subtitle:
    "We've spent years keeping cold email out of spam. The sequencer is that expertise in your hands — with the mailboxes you bring or buy, monitored 24/7.",
  points: [
    {
      iconName: "server",
      title: "Deliverability is our day job",
      description:
        "We monitor inbox placement and pace every send. Bring your boxes or buy them from any provider — we keep them healthy.",
    },
    {
      iconName: "plug",
      title: "Inspect everything",
      description:
        "A public REST API, live OpenAPI docs and an MCP manifest mean no black boxes and no lock-in — see exactly what runs.",
    },
    {
      iconName: "shield-check",
      title: "Your data, isolated",
      description:
        "Per-user isolation, idempotent sending and audited admin actions — the boring guarantees that keep your data safe.",
    },
    {
      iconName: "refresh",
      title: "Risk-free to try",
      description:
        "15-day free trial, no credit card, cancel anytime. Your mailboxes, domains and data always stay yours.",
    },
  ],
};

export const TRUST_PRICE_LOCK =
  "Founding price-lock: start now and keep $20/month for life.";

// ── 14 · Pricing ────────────────────────────────────────────────────────────
export const PRICING_PLAN: PricingPlan = {
  name: "Everything plan",
  price: "$20",
  period: "/month",
  tagline: "One plan. Every feature. No per-inbox tax.",
  trialNote: "15-day free trial · No credit card required",
  features: [
    "Unlimited multi-step sequences with A/B variants",
    "Business-day-aware delays & timezone-correct sending",
    "Bird AI assistant + AI sequence generation & rewriting",
    "Safe-sending engine — per-mailbox caps & smart throttling",
    "Warmup with real inbox-vs-spam placement analytics",
    "Unibox — real-time reply detection & auto-pause",
    "Contact import validation, global dedupe & suppression",
    "MPP-aware opens, per-mailbox reports & custom tracking domains",
    "REST API, webhooks, public OpenAPI & MCP server",
    "Connect or buy Google, Microsoft 365, Zoho, Proton, iCloud or SMTP",
    "Buy or connect mailboxes from any provider + deliverability monitoring",
  ],
  footnotes: [
    "Why $20? One simple plan — no per-inbox fees, no feature gates. We'd rather you scale than nickel-and-dime your mailboxes.",
    "Founding price-lock: start now and keep $20/month for life.",
    "Fair use: generous per-mailbox sending caps tuned for deliverability — cancel anytime, your data stays yours.",
  ],
  ctaLabel: "Start 15-day free trial",
  secondaryCtaLabel: "Book a demo",
};

// ── 15 · FAQ ────────────────────────────────────────────────────────────────
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Do I have to bring my own mailboxes?",
    answer:
      "Bring mailboxes you already own — Google, Microsoft 365, Zoho, Proton, SMTP — or buy fresh ones from any provider right inside coldBirds. No lock-in to a single rented pool. Your call.",
  },
  {
    question: "Do I need to touch DNS?",
    answer:
      "No. For mailboxes you buy through coldBirds we configure SPF, DKIM and DMARC automatically. Bring-your-own mailboxes keep their existing setup.",
  },
  {
    question: "Is $20/month really everything?",
    answer:
      "Yes — every feature on one plan, with a 15-day free trial and no credit card. No per-inbox fees, no feature gates. Fair-use sending caps are generous and tuned for deliverability, not throttling. We make money when you scale, not by metering mailboxes.",
  },
  {
    question: "I'm switching from Instantly or Smartlead — can I move over?",
    answer:
      "Yes. Import your sequences, contacts and suppression lists by CSV or API, connect your mailboxes, and run coldBirds in parallel until you're ready to cut over.",
  },
  {
    question: "How does reply detection work?",
    answer:
      "We scan connected mailboxes every 15 minutes over IMAP and match replies by thread (In-Reply-To), so you catch responses even from forwarded or alternate addresses. The sequence auto-pauses the moment a prospect replies.",
  },
  {
    question: "Is there any lock-in?",
    answer:
      "None. The full REST API and OpenAPI docs are public, there's an MCP server for agents, and you can export your data anytime. Your mailboxes and domains always stay yours.",
  },
  {
    question: "Who's behind coldBirds sequence?",
    answer:
      "It's built by people who've spent years on cold-email deliverability — connecting mailboxes across every major provider and keeping them out of spam at scale.",
  },
];

// ── 16 · Final CTA ──────────────────────────────────────────────────────────
export const FINAL_CTA_CONTENT: FinalCtaContent = {
  title: "Start sending cold email",
  highlight: "that actually lands",
  subtitle:
    "Spin up your first sequence today. Connect mailboxes you own or buy them from any provider — we handle deliverability.",
  primaryCta: "Start 15-day free trial",
  secondaryCta: "Book a demo",
  microcopy:
    "15-day free trial · No credit card · Your mailboxes and data stay yours",
};
