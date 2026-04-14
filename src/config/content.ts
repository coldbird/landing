import type {
  FeatureData,
  OfferBullet,
  PainPointData,
  ProviderData,
  StatItemData,
} from "@/types";

// ── Static Image Imports (build-time optimised via sharp) ──

// Dashboard screenshots
import dashboardHealth from "@/assets/dashboard/runnig-health-checks.png";
import dashboardMailboxes from "@/assets/dashboard/see-mailboxes.png";
import dashboardWarmup from "@/assets/dashboard/warmup-strategy.png";
import dashboardAnalytics from "@/assets/dashboard/warmup-analytics.png";
import dashboardReply from "@/assets/dashboard/reply.png";
import dashboardCustomer from "@/assets/dashboard/customer.png";
import dashboardBooking from "@/assets/dashboard/booking.png";

// Sequencer logos
import seqInstantly from "@/assets/sequencers/instantly.png";
import seqSmartlead from "@/assets/sequencers/smartlead.png";
import seqPlusvibe from "@/assets/sequencers/plusvibe.png";
import seqEmailbison from "@/assets/sequencers/emailbison.png";
import seqWoodpecker from "@/assets/sequencers/woodpecker.png";
import seqLemlist from "@/assets/sequencers/lemlist.png";
import seqReplyio from "@/assets/sequencers/replyio.png";
import seqMailshake from "@/assets/sequencers/mailshake.png";
import seqQuickmail from "@/assets/sequencers/quickmail.png";
import seqSaleshandy from "@/assets/sequencers/saleshandy.png";

// Testimonial avatars
import avatarJake from "@/assets/testimonials/jake.jpg";
import avatarPriya from "@/assets/testimonials/priya.jpg";
import avatarMarcus from "@/assets/testimonials/marcus.jpg";

// ── Hero Section ──
export const HERO_CONTENT = {
  titleLine1: "Right Now, Your Emails Are Going to",
  titleHighlight: "Spam.",
  titleLine2: "You Just Don't Know It Yet.",
  subtitle: "Cold email infrastructure that protects your deliverability — on autopilot.",
  description:
    "coldBirds provisions isolated mailboxes from Azure, Google Workspace & Outlook — with dedicated IPs, auto DNS, 6-hour health monitoring, and a dedicated VA per account. So you can scale outreach without inbox fires.",
  microCopy: "20 free mailboxes · No credit card · Live in under 4 hours",
  proofStrip: "Trusted by 50+ cold email agencies sending 500K+ emails/month",
} as const;

// ── Stats Section ──
export const STATS_ITEMS: readonly StatItemData[] = [
  {
    value: "1:1:1:3",
    label: "Isolation model",
    description: "1 workspace · 1 domain · 1 dedicated IP per 3 mailboxes",
  },
  {
    value: "6 hrs",
    label: "Health checks",
    description: "Auto-suspend degraded mailboxes before domain reputation damage",
  },
  {
    value: "4",
    label: "Sequencer integrations",
    description: "Instantly · Smartlead · PlusVibe · Email Bison",
  },
  {
    value: "Free",
    label: "Dedicated VA",
    description: "Dashboard management, support & onboarding — included at $0",
  },
];

// ── Pain Points Section ──
export const PAIN_POINTS_HEADING = "Sound Familiar?";

export const PAIN_POINTS_ITEMS: readonly PainPointData[] = [
  {
    title: "20 mailboxes hit spam on Tuesday. You found out Thursday.",
    description:
      "No health monitoring means silent deliverability death. By the time you notice, your domain reputation is already torched.",
    costImpact: "Cost: ~$2,400/mo in wasted mailbox spend + lost pipeline",
  },
  {
    title: "One bad mailbox took down your entire infrastructure.",
    description:
      "Shared IPs mean shared risk. When one mailbox triggers a blacklist, every mailbox on that IP goes down with it.",
    costImpact: "Cost: 50+ mailboxes offline = 2-3 weeks of zero outreach",
  },
  {
    title: "Your VA spent 3 weeks configuring DNS for 5 new clients.",
    description:
      "SPF, DKIM, DMARC, domain redirections — for every single domain. Manually. And if one record is wrong, back to spam.",
    costImpact: "Cost: 60+ hours of VA time per 5 clients @ $15/hr = $900+",
  },
];

// ── Features Section (Core USPs) ──
export const FEATURES_HEADING = {
  title: "What coldBirds Actually Does",
  highlight: "That Nobody Else Can",
} as const;

export const FEATURES_ITEMS: readonly FeatureData[] = [
  {
    title: "TRUE INFRASTRUCTURE ISOLATION",
    description:
      "1 dedicated IP per 3 mailboxes. If one burns, only 3 go down — not your entire account. Each workspace is fully isolated with its own domain and dedicated IP. No other provider offers 1:1:1:3 isolation.",
    iconName: "shield",
  },
  {
    title: "6-HOUR HEALTH MONITORING",
    description:
      "Every 6 hours we check inbox placement across every mailbox. If deliverability drops below threshold, auto-suspend kicks in within minutes — before your domain reputation takes damage. No manual checking.",
    iconName: "zap",
  },
  {
    title: "AUTO DNS CONFIGURATION",
    description:
      "SPF, DKIM, DMARC plus domain redirections to your primary domain — configured automatically via Cloudflare in under 60 seconds per domain. Zero manual DNS work. Zero misconfigurations. Zero typos.",
    iconName: "mail",
  },
  {
    title: "BULK WARMUP + 3-TIER CASCADE",
    description:
      "Apply warmup across all mailboxes at once with 11 configurable parameters. 3-tier cascade (global → customer → per-mailbox) gives you granular control. Warm 200+ mailboxes simultaneously.",
    iconName: "trending-up",
  },
];

// ── Mailbox Providers Section ──
export const PROVIDERS_HEADING = "We Provision Your Mailboxes From";

export const PROVIDERS_DESCRIPTION =
  "You tell us how many mailboxes you need. We provision them from Azure, Google Workspace, and Outlook — with dedicated IPs, proper isolation, and auto-configured DNS. No BYO accounts. No shared infrastructure.";

export const PROVIDERS_ITEMS: readonly ProviderData[] = [
  { name: "Google Workspace", color: "#4285F4", initial: "G" },
  { name: "Microsoft Outlook", color: "#F25022", initial: "O" },
  { name: "Azure", color: "#0078D4", initial: "A" },
];

// ── Sequencer Integrations ──
export const SEQUENCER_ITEMS = [
  { name: "Instantly", logo: seqInstantly },
  { name: "Smartlead", logo: seqSmartlead },
  { name: "PlusVibe", logo: seqPlusvibe },
  { name: "Email Bison", logo: seqEmailbison },
  { name: "Woodpecker", logo: seqWoodpecker },
  { name: "Lemlist", logo: seqLemlist },
  { name: "Reply.io", logo: seqReplyio },
  { name: "Mailshake", logo: seqMailshake },
  { name: "QuickMail", logo: seqQuickmail },
  { name: "Saleshandy", logo: seqSaleshandy },
] as const;

// ── Dashboard Section ──
export const DASHBOARD_TABS = [
  {
    id: "health",
    label: "Health Monitoring",
    shortLabel: "Health",
    image: dashboardHealth,
    headline: "See degradation before your clients do.",
    description:
      "Every 6 hours, coldBirds checks inbox placement across your entire fleet. Degraded mailboxes auto-suspend before your domain reputation takes a hit. You'll never find out from a client again.",
  },
  {
    id: "mailboxes",
    label: "Mailbox Fleet",
    shortLabel: "Mailboxes",
    image: dashboardMailboxes,
    headline: "320 mailboxes. One screen. Full visibility.",
    description:
      "Every mailbox, every domain, every client — visible at a glance. Status, provider, warmup stage, health score. No more checking Postmaster domain by domain.",
  },
  {
    id: "warmup",
    label: "Warmup Control",
    shortLabel: "Warmup",
    image: dashboardWarmup,
    headline: "Per-mailbox warmup. Not one-size-fits-all.",
    description:
      "11 configurable warmup parameters per mailbox. Set aggressive ramp for your SaaS clients, conservative for healthcare. Bulk-apply or fine-tune individually.",
  },
  {
    id: "analytics",
    label: "Domain Analytics",
    shortLabel: "Analytics",
    image: dashboardAnalytics,
    headline: "Warmup heatmaps and 90-day performance data.",
    description:
      "See which domains are climbing, which are lagging, and where to intervene — all from one screen. No more guessing why a domain isn't performing.",
  },
  {
    id: "replies",
    label: "Reply Management",
    shortLabel: "Replies",
    image: dashboardReply,
    headline: "Every reply. Every mailbox. One inbox.",
    description:
      "See every response across all mailboxes without logging into 50 email accounts. Respond, tag, and manage from a single unified view.",
  },
  {
    id: "onboarding",
    label: "Client Onboarding",
    shortLabel: "Clients",
    image: dashboardCustomer,
    headline: "New client → first email in hours, not weeks.",
    description:
      "Add a client, specify mailbox count, and coldBirds provisions everything: domains, DNS, mailboxes, warmup, sequencer connection. Your VA handles the rest.",
  },
  {
    id: "booking",
    label: "Booking Calendar",
    shortLabel: "Booking",
    image: dashboardBooking,
    headline: "Book meetings without leaving coldBirds.",
    description:
      "ICS invites, calendar management, no extra tool needed. One less subscription. One less context switch.",
  },
] as const;

export const DASHBOARD_CONTENT = {
  title: "One Dashboard. Zero Tool Juggling.",
  titleHighlight: "Full Lifecycle Control.",
  subtitle:
    "This is the actual coldBirds dashboard. Not a mockup. Not a concept. The real product your VA manages for you every day.",
  ctaText: "See It Live — Book a Demo",
  ctaSubtext: "15-minute walkthrough. We'll show you YOUR use case, not a generic demo.",
  features: [
    "Customer onboarding & mailbox provisioning",
    "Domain analytics with warmup heatmaps",
    "Unified reply management across all mailboxes",
    "Meeting booking calendar with ICS invites",
    "Real-time mailbox health status",
  ],
} as const;

// ── Dedicated VA Section ──
export const VA_CONTENT = {
  title: "A Dedicated VA.",
  titleHighlight: "Included Free.",
  subtitle: "Every coldBirds account gets a trained, dedicated virtual assistant.",
  bullets: [
    "Manages your dashboard and mailbox setup",
    "Handles customer onboarding in hours, not weeks",
    "Provides proactive support and troubleshooting",
    "Responds in under 2 hours",
    "No extra cost — included with every account",
  ],
  comparison: "Smartlead charges $379/mo for a dedicated manager. We include one free.",
} as const;

// ── Pricing Section ──
export const PRICING_CONTENT = {
  title: "Simple, Transparent",
  titleHighlight: "Pricing",
  subtitle: "No hidden fees. No annual contracts. Scale up or down anytime.",
  roiReframe: {
    headline: "Think of it as an investment, not a cost",
    examples: [
      { label: "Google Workspace", cost: "$4/inbox", pipeline: "~$8,000/mo pipeline", roi: "46:1 return" },
      { label: "Microsoft 365", cost: "$4.50/inbox", pipeline: "~$32,000/mo pipeline", roi: "58:1 return" },
      { label: "Microsoft Azure", cost: "$3.90/inbox", pipeline: "~$80,000/mo pipeline", roi: "Scale unlocked" },
    ],
    footnote: "Based on average cold email reply rates and meeting-to-pipeline conversion across coldBirds customers.",
  },
  competitorComparison: {
    title: "What others charge extra for, we include free",
    items: [
      { feature: "Dedicated VA / Account Manager", coldbirds: "Free / 2 Months", competitor: "$800/mo", competitorName: "No one gives it " },
      { feature: "Auto DNS (SPF/DKIM/DMARC)", coldbirds: "Free", competitor: "Manual / Not offered", competitorName: "Maildoso" },
      { feature: "6-hour health monitoring", coldbirds: "Free", competitor: "Not available", competitorName: "MailReef" },
      { feature: "Dedicated IP isolation", coldbirds: "1 IP per 3 mailboxes", competitor: "Shared IP pool", competitorName: "Mailforge" },
      { feature: "Infrastructure OS (dashboard, onboarding & analytics)", coldbirds: "Fully included", competitor: "Not offered", competitorName: "All competitors" },
    ],
  },
} as const;

export const PRICING_TIERS = [
  {
    name: "Google Workspace",
    providerLogo: "/providers/google.png",
    description: "For small teams taking their first step into automated cold outreach.",
    pricePerMailbox: "$4",
    mailboxRange: "Per inbox / month",
    features: [
      "Google Workspace mailboxes provisioned end-to-end",
      "Set up domains & DNS records (SPF, DKIM, DMARC)",
      "Build & connect 3 email inboxes ready for outreach",
      "Dedicated IP isolation (1 IP per 3 mailboxes)",
      "Bulk warmup with real G Workspace accounts",
      "6-hour health monitoring & auto-suspend",
      "Integrate with any sequencer (Instantly, Smartlead, PlusVibe, Email Bison)",
      "Run weekly deliverability checks & reputation monitoring",
      "Free dedicated VA — onboarding, DNS, troubleshooting",
    ],
    cta: "Book a Demo",
    highlighted: true,
  },
  {
    name: "Microsoft 365",
    providerLogo: "/providers/microsoft.png",
    description: "For growing teams who need scalable, multi-inbox outreach managed for them.",
    pricePerMailbox: "$4.50",
    mailboxRange: "Per inbox / month",
    features: [
      "Set up 5 Microsoft 365 inboxes optimised for cold outreach",
      "Configure multi-domain deliverability setup (SPF, DKIM, DMARC, BIMI optional)",
      "Dedicated IP isolation — 1 IP per 3 mailboxes",
      "Bulk warmup with real M365 accounts",
      "Create tailored sequences aligned to your ICP and tone",
      "Manage auto-rotation of senders and unified inbox setup",
      "Integrate with any sequencer (Instantly, Smartlead, PlusVibe, Email Bison)",
      "6-hour health monitoring & auto-suspend",
      "Provide detailed health and engagement insights every Friday",
    ],
    cta: "Book a Demo",
    highlighted: false,
  },
  {
    name: "Microsoft Azure",
    providerLogo: "/providers/azure.png",
    description: "For agencies managing multiple clients or brands under one infrastructure.",
    pricePerMailbox: "$3.90",
    mailboxRange: "Per inbox / month",
    features: [
      "Deploy full Azure-based outreach infrastructure with dedicated IPs",
      "Manage 10+ inboxes across brands or clients with auto-balancing",
      "Set up rotating domains and automated reputation scoring",
      "Configure custom dashboards for client-specific performance",
      "Integrate with any sequencer (Instantly, Smartlead, PlusVibe, Email Bison)",
      "Continuously monitor deliverability and blacklist risks",
      "6-hour health monitoring & auto-suspend",
      "Free dedicated VA — onboarding, DNS, troubleshooting",
      "Provide weekly optimisation reports with actionable improvements",
    ],
    cta: "Book a Demo",
    highlighted: false,
  },
] as const;

// ── Social Proof / Testimonials ──
export const TESTIMONIALS_CONTENT = {
  title: "Trusted by",
  titleHighlight: "Agency Operators",
  subtitle: "Here's what people running cold email at scale say about coldBirds.",
  resultsSummary: {
    avgSpamDrop: "83%",
    avgSetupTime: "<4 hrs",
    avgTimeSaved: "15 hrs/week",
  },
} as const;

export const TESTIMONIALS = [
  {
    quote: "We migrated 200+ mailboxes to coldBirds. Our spam rate dropped from 18% to under 3% in the first month. The isolation model is the real deal.",
    name: "Jake R.",
    role: "Founder, Outbound Agency",
    companyDetail: "200+ mailboxes · 12 clients · $3.2M pipeline generated",
    metric: "18% → 3%",
    metricLabel: "Spam rate drop",
    avatar: avatarJake,
  },
  {
    quote: "The dedicated VA alone saved us 15 hours a week. DNS, onboarding, troubleshooting — all handled. I just focus on selling now.",
    name: "Priya M.",
    role: "CEO, 8-person Lead Gen Agency",
    companyDetail: "350 mailboxes · 20+ clients · Scaled from 50 to 350 in 2 months",
    metric: "15 hrs/wk",
    metricLabel: "Time saved",
    avatar: avatarPriya,
  },
  {
    quote: "I used to lose 2–3 domains a month to blacklists because of shared IPs. Since switching to coldBirds, zero domain losses in 6 months.",
    name: "Marcus D.",
    role: "Director of Sales Dev, B2B SaaS",
    companyDetail: "120 mailboxes · 8 SDRs · $1.8M influenced pipeline",
    metric: "0 domains",
    metricLabel: "Lost in 6 months",
    avatar: avatarMarcus,
  },
] as const;

// ── Risk Reduction ──
export const RISK_CONTENT = {
  title: "Zero Risk.",
  titleHighlight: "Full Control.",
  subtitle: "We designed coldBirds so you never feel locked in.",
  guarantee: "If you're not seeing better deliverability within 30 days, we'll extend your trial — free — until you do. No questions asked.",
  bullets: [
    { title: "30-day deliverability guarantee", description: "See measurable inbox improvement in 30 days or we extend your trial free. No fine print." },
    { title: "Your domains stay yours", description: "We provision them, but you own them. Export and transfer anytime — we'll even help you migrate." },
    { title: "No annual contracts", description: "Month-to-month billing only. Cancel anytime — no penalties, no hoops, no retention calls." },
    { title: "Start small, scale when ready", description: "Begin with 5 mailboxes for one client. Add 500 more when you're confident." },
    { title: "Free 20-mailbox trial", description: "Test our Azure infrastructure for a full month. No credit card required. Full features unlocked." },
    { title: "Full data portability", description: "Export mailbox credentials, domain records, and 90 days of analytics data at any time. Your data is yours." },
  ],
} as const;

// ── Offer Section ──
export const OFFER_CONTENT = {
  title: "Start with 20 Free Mailboxes",
  subtitle: "No Credit Card. No Commitment. Full Infrastructure.",
  description:
    "Get 20 Azure mailboxes with dedicated IPs, auto DNS, health monitoring, and a dedicated VA — free for your first month. See the deliverability difference before you pay a cent.",
  urgency: "We onboard 10 new teams per month to maintain quality. Spots fill up.",
  valueStack: "$490+/mo value — yours free for 30 days",
  reverseQualifier: "If you're sending fewer than 100 emails/day and happy with your current setup — you probably don't need this. But if deliverability keeps you up at night, this trial was built for you.",
} as const;

export const OFFER_BULLETS: readonly OfferBullet[] = [
  { text: "20 mailboxes, fully provisioned and warmed" },
  { text: "Dedicated IP isolation (1 IP per 3 mailboxes)" },
  { text: "Auto DNS: SPF, DKIM, DMARC configured" },
  { text: "6-hour health monitoring active from day 1" },
  { text: "Dedicated VA assigned to your account" },
  { text: "No credit card required — ever" },
];

// ── Dream State Section ──
export const DREAM_STATE_CONTENT = {
  badge: "What happens after you switch",
  title: "Imagine Opening Your Dashboard to",
  titleHighlight: "This.",
  subtitle:
    "85%+ inbox placement. Zero blacklisted domains. Pipeline compounding month after month. Your infrastructure running silently in the background while you focus on what you started your business to do — close deals.",
  snapshots: [
    { value: "95%+", label: "Inbox placement rate", detail: "Across all mailboxes, sustained" },
    { value: "0", label: "Domains lost to blacklists", detail: "Auto-suspend catches issues before damage" },
    { value: "58:1", label: "ROI on infrastructure", detail: "$550/mo in → $32K/mo pipeline out" },
  ],
  encouragement:
    "You built your agency to scale outreach and book meetings — not to debug DNS records at midnight. coldBirds gives you back the freedom to do what you're great at.",
} as const;

// ── Book a Demo Page ──
export const BOOK_DEMO_CONTENT = {
  hero: {
    titleLine1: "See How coldBirds Keeps Your Emails",
    titleHighlight: "Out of Spam",
    titleLine2: "— On Autopilot",
    subtitle:
      "Get a private walkthrough of the infrastructure that 50+ cold email agencies trust to protect deliverability at scale.",
    socialProof: "Trusted by 50+ cold email agencies sending 500K+ emails/month",
    ctaText: "Book Your 1-1 Strategy Call",
  },
  valueProps: {
    title: "Your Private Demo Will Show You",
    titleHighlight: "How We...",
    items: [
      {
        title: "Isolate Infrastructure to Protect Deliverability",
        description:
          "1 workspace, 1 domain, 1 dedicated IP per 3 mailboxes — so if one sender burns, only 3 go down. Not your entire fleet.",
        iconName: "shield" as const,
      },
      {
        title: "Monitor Health Every 6 Hours Automatically",
        description:
          "Auto-suspend degraded mailboxes before domain reputation damage hits your campaigns. No manual checking. No surprises.",
        iconName: "activity" as const,
      },
      {
        title: "Set Up Everything With a Dedicated VA",
        description:
          "DNS, warmup, provisioning, and monitoring — fully managed. Your account goes live in under 4 hours with zero effort from your team.",
        iconName: "users" as const,
      },
    ],
    ratingText: "Rated 5 out of 5 by cold email agencies",
  },
  testimonials: {
    title: "Why Cold Email Teams Love",
    titleHighlight: "Partnering With Us",
    subtitle:
      "Here's what operators running cold email at scale say about coldBirds.",
    credibilityFooter:
      "60+ businesses trust coldBirds infrastructure",
  },
  finalCta: {
    title: "Ready to See It in Action?",
    description:
      "Book a 15-minute private demo. We'll show you YOUR use case — not a generic walkthrough.",
    ctaText: "Book Your 1-1 Strategy Call",
  },
} as const;

// ── Final CTA Section ──
export const FINAL_CTA_CONTENT = {
  title: "Your Best Quarter Starts with",
  titleHighlight: "Better Infrastructure.",
  description:
    "The agencies booking the most meetings aren't writing better subject lines — they're running isolated, monitored infrastructure that never lets an email hit spam unnoticed. That's what coldBirds gives you.",
  aspirationLine: "Day 1: mailboxes provisioned, DNS configured, warmup started. Day 14: first mailboxes clear warmup threshold. Day 30: 95%+ inbox placement rates across your fleet. Day 90: zero domains lost. Day 365: the infrastructure you stopped thinking about.",
  socialProof: "50+ agencies already made the switch this quarter",
  urgency: "We accept 10 new teams per month. Don't wait until next month's cohort.",
  reverseQualifier: "If you're happy with shared IPs and unmonitored mailboxes, this isn't for you.",
} as const;
