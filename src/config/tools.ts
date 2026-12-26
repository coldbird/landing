import {
  Mail,
  ShieldCheck,
  FileCode2,
  Calculator,
  DollarSign,
  Inbox,
  CalendarClock,
  PenLine,
  Scale,
  FileSearch,
  BarChart3,
  Building2,
  Send,
  Globe,
  Lock,
  BookOpen,
  FileBarChart,
  Gauge,
  Target,
  ShieldQuestion,
  Crosshair,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ToolDefinition {
  readonly slug: string;
  readonly name: string;
  readonly shortName: string;
  readonly description: string;
  /** Optional search-result overrides; fall back to `name` / `description`. */
  readonly seoTitle?: string;
  readonly seoDescription?: string;
  readonly shortDescription: string;
  readonly icon: LucideIcon;
  readonly category: ToolCategory;
  readonly priority: number;
  readonly seoKeywords: readonly string[];
  readonly conversionHook: string;
  readonly ctaText: string;
  readonly ctaHref: string;
  readonly relatedTools: readonly string[];
}

export type ToolCategory =
  | "deliverability"
  | "calculator"
  | "compliance"
  | "infrastructure"
  | "analysis";

export const TOOL_CATEGORIES: Record<
  ToolCategory,
  { readonly label: string; readonly color: string }
> = {
  deliverability: { label: "Deliverability", color: "bg-blue-100 text-blue-700" },
  calculator: { label: "Calculator", color: "bg-green-100 text-green-700" },
  compliance: { label: "Compliance", color: "bg-purple-100 text-purple-700" },
  infrastructure: { label: "Infrastructure", color: "bg-orange-100 text-orange-700" },
  analysis: { label: "Analysis", color: "bg-rose-100 text-rose-700" },
};

export const TOOLS: readonly ToolDefinition[] = [
  {
    slug: "email-sending-limits",
    name: "Email Sending Limits Reference Guide",
    shortName: "Sending Limits",
    description:
      "Interactive, searchable reference for daily and hourly sending limits across Google Workspace, Microsoft 365, Outlook.com, Zoho, and Yahoo — by account type, method, and plan.",
    shortDescription:
      "Look up email sending limits for every major provider — Google Workspace, Microsoft 365, Outlook, Zoho and more.",
    icon: Send,
    category: "infrastructure",
    priority: 1,
    seoKeywords: [
      "Google Workspace sending limits",
      "email sending limits",
      "Gmail daily send limit",
      "Microsoft 365 email limits",
      "cold email daily limit",
      "SMTP sending limits",
    ],
    conversionHook:
      "Google Workspace limits you to 2,000 emails/day per user. With coldBirds' 1:1:1:3 isolation and automatic send scheduling, you stay safely within limits while maximizing delivery.",
    ctaText: "Let coldBirds Manage Your Sending Limits →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["mailbox-calculator", "warmup-schedule-planner", "dns-record-generator"],
  },
  {
    slug: "subject-line-analyzer",
    name: "Cold Email Subject Line Analyzer",
    shortName: "Subject Line Analyzer",
    description:
      "Paste a subject line and get an instant analysis: spam trigger word detection, length score, personalization check, capitalization audit, reading level, and A/B test variant suggestions. Scored 0–100.",
    shortDescription:
      "Analyze your email subject lines for spam triggers, length, personalization, and get a deliverability-safe score.",
    icon: PenLine,
    category: "analysis",
    priority: 2,
    seoKeywords: [
      "email subject line tester",
      "spam word checker",
      "subject line analyzer",
      "cold email subject line generator",
      "email subject line checker",
      "subject line spam checker",
    ],
    conversionHook:
      "Great subject line — but even perfect subject lines go to spam if your email infrastructure has reputation issues. coldBirds monitors your deliverability every 6 hours and auto-suspends degraded mailboxes before your domain tanks.",
    ctaText: "Protect Your Sending Reputation →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["compliance-checker", "domain-health-checker", "email-sending-limits"],
  },
  {
    slug: "dns-record-generator",
    name: "SPF / DKIM / DMARC Record Generator",
    shortName: "DNS Record Generator",
    seoTitle: "DMARC, SPF & DKIM Record Generator (Free)",
    seoDescription:
      "Create a DMARC or SPF record and get DKIM setup steps for Google Workspace or Microsoft 365, with copy-paste steps for Cloudflare, GoDaddy and Namecheap.",
    description:
      "Select your email provider and enter your domain to generate copy-paste-ready SPF, DKIM, and DMARC records with step-by-step setup instructions for Cloudflare, GoDaddy, Namecheap, and Route53.",
    shortDescription:
      "Generate copy-paste DNS records (SPF, DKIM, DMARC) for your email provider with step-by-step instructions.",
    icon: FileCode2,
    category: "infrastructure",
    priority: 3,
    seoKeywords: [
      "SPF record generator",
      "DKIM record generator",
      "DMARC record generator",
      "SPF record for Google Workspace",
      "how to set up DMARC",
      "email DNS records setup",
    ],
    conversionHook:
      "Tired of setting up DNS for every new domain? coldBirds provisions mailboxes with DNS auto-configured — SPF, DKIM, DMARC, and MX records handled automatically via Cloudflare. Zero DNS. Zero anxiety.",
    ctaText: "Zero DNS. Zero Anxiety. Start Free →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["domain-health-checker", "email-sending-limits", "blacklist-checker"],
  },
  {
    slug: "mailbox-calculator",
    name: "How Many Mailboxes Do I Need? Calculator",
    shortName: "Mailbox Calculator",
    description:
      "Enter your SDR count, daily emails per SDR, target meetings, and reply rate to get the recommended mailbox count, domain count, warmup timeline, and estimated monthly cost at coldBirds pricing.",
    shortDescription:
      "Calculate exactly how many mailboxes and domains you need to hit your cold email targets.",
    icon: Calculator,
    category: "calculator",
    priority: 4,
    seoKeywords: [
      "how many mailboxes for cold email",
      "cold email mailbox calculator",
      "how many domains for cold email",
      "cold email scaling calculator",
      "SDR email infrastructure planning",
      "mailbox to domain ratio cold email",
    ],
    conversionHook:
      "On coldBirds' Growth plan — DNS auto-configured, warmup included, and health monitoring every 6 hours.",
    ctaText: "Claim 20 Free Mailboxes to Start →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: [
      "cold-email-roi-calculator",
      "warmup-schedule-planner",
      "infrastructure-cost-calculator",
    ],
  },
  {
    slug: "cold-email-roi-calculator",
    name: "Cold Email ROI Calculator",
    shortName: "ROI Calculator",
    seoTitle: "Cold Email ROI Calculator — Cost per Meeting",
    seoDescription:
      "Free cold email ROI calculator: enter mailboxes, volume, reply and meeting rates and deal size to see cost per meeting, cost per reply, ROI and payback.",
    description:
      "Input your mailbox count, emails/day, open rate, reply rate, meeting rate, and average deal size. Get cost per meeting, cost per reply, monthly ROI, annual ROI, and payback period.",
    shortDescription:
      "Calculate your cold email ROI — cost per meeting, cost per reply, monthly returns and payback period.",
    icon: DollarSign,
    category: "calculator",
    priority: 5,
    seoKeywords: [
      "cold email ROI calculator",
      "outbound email ROI",
      "cost per meeting cold email",
      "cold email metrics calculator",
      "SDR productivity calculator",
      "email marketing ROI calculator",
    ],
    conversionHook:
      "Cold email reaches more people when your mailboxes stay healthy. See what coldBirds costs for your volume.",
    ctaText: "Calculate Your ROI with coldBirds →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: [
      "icp-finder",
      "mailbox-calculator",
      "infrastructure-cost-calculator",
    ],
  },
  {
    slug: "domain-health-checker",
    name: "Email Domain Health Checker",
    shortName: "Domain Health",
    seoTitle: "Email Domain Health Check: SPF, DKIM, DMARC (Demo)",
    seoDescription:
      "Preview a 0–100 email domain health score covering SPF, DKIM, DMARC, MX, PTR and blacklist checks. This is a demo with simulated results, not a live DNS lookup.",
    description:
      "Enter a domain to preview a 0–100 health score for SPF, DKIM, DMARC, MX records, PTR and blacklist status. The results are simulated for this demo and are not a live DNS lookup.",
    shortDescription:
      "Demo preview of an email domain health score: SPF, DKIM, DMARC, MX records, and blacklist status (simulated results).",
    icon: ShieldCheck,
    category: "deliverability",
    priority: 6,
    seoKeywords: [
      "email deliverability checker",
      "SPF record checker",
      "DMARC checker",
      "domain health check",
      "email authentication check",
      "check email deliverability",
    ],
    conversionHook:
      "coldBirds auto-configures SPF/DKIM/DMARC and monitors health every 6 hours — so you never score low again.",
    ctaText: "Start with 20 Free Mailboxes →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["blacklist-checker", "dns-record-generator", "sender-reputation-checker"],
  },
  {
    slug: "blacklist-checker",
    name: "Email Blacklist Checker",
    shortName: "Blacklist Checker",
    seoTitle: "Email Blacklist Checker: Domain & IP Lookup (Demo)",
    seoDescription:
      "Preview a blacklist check of a domain or IP against 25 lists such as Spamhaus, Barracuda, SpamCop and SORBS. Demo with simulated results, not a live DNSBL lookup.",
    description:
      "Enter a domain or IP address to preview a check against 25 email blacklists including Spamhaus, SORBS, Barracuda, and SpamCop. The results are simulated for this demo, not a live DNSBL lookup.",
    shortDescription:
      "Demo preview of a domain or IP blacklist check across 25 lists (simulated results).",
    icon: Globe,
    category: "deliverability",
    priority: 7,
    seoKeywords: [
      "email blacklist checker",
      "IP blacklist check",
      "blacklist lookup",
      "am I on a spam blacklist",
      "domain blacklist removal",
      "Spamhaus check",
    ],
    conversionHook:
      "coldBirds' 6-hour health monitoring catches blacklisting within hours — and our 1:1:1:3 isolation means one blacklisted mailbox affects only 3 mailboxes, not your entire fleet.",
    ctaText: "See How Isolation Protects You →",
    ctaHref: "https://www.coldbirds.com/#isolation",
    relatedTools: ["domain-health-checker", "sender-reputation-checker", "email-header-analyzer"],
  },
  {
    slug: "email-header-analyzer",
    name: "Email Header Analyzer",
    shortName: "Header Analyzer",
    seoTitle: "Analyze Email Headers: SPF, DKIM, DMARC, Delays",
    seoDescription:
      "Paste raw email headers to analyze them: see SPF, DKIM and DMARC results, each server hop and its delay, TLS status and any spam score line. Free, in your browser.",
    description:
      "Paste raw email headers for a decoded, human-readable analysis: sending server, authentication results (SPF/DKIM/DMARC), hop-by-hop delays from the Received timestamps, TLS status, and the spam score line if your provider added one.",
    shortDescription:
      "Decode email headers into a human-readable analysis — authentication, routing, delays, and spam indicators.",
    icon: FileSearch,
    category: "analysis",
    priority: 8,
    seoKeywords: [
      "email header analyzer",
      "email header checker",
      "analyze email headers",
      "read email headers",
      "email routing analyzer",
      "email authentication results",
    ],
    conversionHook:
      "coldBirds auto-configures DKIM for every mailbox and monitors authentication every 6 hours. Failures get caught and fixed before they reach your prospects.",
    ctaText: "See How Auto-Healing Works →",
    ctaHref: "https://www.coldbirds.com/#features",
    relatedTools: ["domain-health-checker", "blacklist-checker", "inbox-placement-test"],
  },
  {
    slug: "warmup-schedule-planner",
    name: "Email Warmup Schedule Planner",
    shortName: "Warmup Planner",
    description:
      "Enter your new mailbox count, provider type, target send volume, and start date to get an interactive day-by-day warmup calendar with volume ramps, safe-to-send dates, and risk indicators.",
    shortDescription:
      "Generate a day-by-day warmup schedule for your new mailboxes with safe-to-send dates and volume ramps.",
    icon: CalendarClock,
    category: "infrastructure",
    priority: 9,
    seoKeywords: [
      "email warmup schedule",
      "how long to warm up email",
      "email warmup plan",
      "mailbox warmup timeline",
      "cold email warmup best practices",
      "warmup ramp up schedule",
    ],
    conversionHook:
      "coldBirds' 3-tier warmup cascade warms mailboxes automatically with proven settings. No schedule needed. No manual tracking.",
    ctaText: "Start Warmup on Autopilot →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["mailbox-calculator", "email-sending-limits", "domain-health-checker"],
  },
  {
    slug: "infrastructure-cost-calculator",
    name: "Email Infrastructure Cost Comparison",
    shortName: "Cost Comparison",
    description:
      "Compare monthly costs side-by-side across coldBirds, Maildoso, MailReef, Mailforge, Instantly SmartSenders, ScaledMail, and DIY Google Workspace. Includes hidden costs: warmup, DNS management, monitoring.",
    shortDescription:
      "Compare cold email infrastructure costs across providers — including hidden costs most vendors don't mention.",
    icon: BarChart3,
    category: "calculator",
    priority: 10,
    seoKeywords: [
      "cold email infrastructure cost",
      "Instantly vs Smartlead pricing",
      "Mailforge pricing",
      "email infrastructure comparison",
      "cold email tool pricing comparison",
      "cheapest cold email tool",
    ],
    conversionHook:
      "coldBirds includes DNS automation, health monitoring, and warmup — competitors charge extra for each. See the real cost difference.",
    ctaText: "Switch and Save →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: [
      "cold-email-roi-calculator",
      "mailbox-calculator",
      "agency-profit-calculator",
    ],
  },
  {
    slug: "agency-profit-calculator",
    name: "Agency Profit Margin Calculator",
    shortName: "Agency Profit",
    description:
      "Input your client count, mailboxes per client, infrastructure cost, monthly fee, ops hours, and hourly rate. Get per-client profit margin, total margin, effective hourly rate, and breakeven point.",
    shortDescription:
      "Calculate your agency's per-client profit margins and see how infrastructure costs impact your bottom line.",
    icon: Building2,
    category: "calculator",
    priority: 11,
    seoKeywords: [
      "cold email agency pricing",
      "outbound agency profit margin",
      "how to price cold email services",
      "cold email agency cost structure",
      "agency pricing calculator",
      "lead gen agency margins",
    ],
    conversionHook:
      "coldBirds is one $20/month plan with no per-inbox fees, so adding clients does not add sequencer cost. Run every client's sequences from one place.",
    ctaText: "See How Agencies Pocket More →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: [
      "cold-email-roi-calculator",
      "infrastructure-cost-calculator",
      "mailbox-calculator",
    ],
  },
  {
    slug: "compliance-checker",
    name: "Cold Email Compliance Checker",
    shortName: "Compliance Check",
    description:
      "Paste your cold email to check compliance against CAN-SPAM (US), GDPR (EU), and CASL (Canada). Get pass/fail per framework with specific remediation suggestions for each failure.",
    shortDescription:
      "Check your cold email against CAN-SPAM, GDPR, and CASL compliance rules with fix suggestions.",
    icon: Scale,
    category: "compliance",
    priority: 12,
    seoKeywords: [
      "cold email GDPR compliance",
      "CAN-SPAM checker",
      "is cold email legal",
      "GDPR cold email rules",
      "cold email compliance check",
      "CASL email compliance",
    ],
    conversionHook:
      "Even compliant emails fail if they land in spam. coldBirds' infrastructure keeps your emails in the inbox — so your compliance work actually reaches prospects.",
    ctaText: "Get Started with coldBirds →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["vendor-security-comparison", "subject-line-analyzer", "domain-health-checker"],
  },
  {
    slug: "sender-reputation-checker",
    name: "Check Domain Reputation: Sender & IP Lookup",
    shortName: "Reputation Lookup",
    seoTitle: "Check Domain Reputation — Sender & IP Sources",
    seoDescription:
      "Check your domain or IP reputation: see a demo score preview and open Google Postmaster, Microsoft SNDS, Talos, SenderScore and Barracuda for live data.",
    description:
      "Enter a domain or IP to see a demo reputation score preview, then open Google Postmaster, Microsoft SNDS, Talos Intelligence, SenderScore, and Barracuda for your real, live data.",
    shortDescription:
      "Demo score preview, plus links to check your real domain and IP reputation on Google Postmaster, Microsoft SNDS, SenderScore, and more.",
    icon: Mail,
    category: "deliverability",
    priority: 13,
    seoKeywords: [
      "domain reputation checker",
      "email sender reputation",
      "IP reputation check",
      "sender score lookup",
      "Google Postmaster reputation",
      "check email reputation",
    ],
    conversionHook:
      "coldBirds' 1:1:1:3 isolation prevents one mailbox from tanking your entire domain reputation. Our 6-hour scans catch reputation drops before they compound.",
    ctaText: "Protect Your Sender Reputation →",
    ctaHref: "https://www.coldbirds.com/#isolation",
    relatedTools: ["domain-health-checker", "blacklist-checker", "email-header-analyzer"],
  },
  {
    slug: "vendor-security-comparison",
    name: "Vendor Security & Compliance Comparison",
    shortName: "Security Comparison",
    description:
      "Interactive checklist for evaluating a cold email vendor on 25 security and compliance criteria: SOC2, GDPR, DPA, SSO, RBAC, audit logs, encryption, uptime SLA, and more. Answer each row and get a score for your shortlist.",
    shortDescription:
      "Score a cold email vendor on security and compliance — SOC2, GDPR, DPA, encryption, SLA, and more.",
    icon: Lock,
    category: "compliance",
    priority: 14,
    seoKeywords: [
      "email vendor security comparison",
      "SOC2 compliant email tools",
      "GDPR compliant cold email",
      "vendor security assessment email",
      "cold email HIPAA compliance",
      "email infrastructure security",
    ],
    conversionHook:
      "Have security questions about coldBirds? Book a call and ask us directly.",
    ctaText: "Book a Call About Security →",
    ctaHref: "https://www.coldbirds.com/book-a-demo",
    relatedTools: ["compliance-checker", "domain-health-checker", "blacklist-checker"],
  },
  {
    slug: "inbox-placement-test",
    name: "Inbox Placement Tester",
    shortName: "Inbox Placement",
    seoTitle: "Inbox Placement Test Tool: Gmail, Outlook, Yahoo, iCloud",
    seoDescription:
      "Send a test email to our seed mailboxes at Gmail, Outlook, Yahoo and iCloud, then see whether it landed in Primary, Promotions or Spam.",
    description:
      "Send a test email to our seed addresses across Gmail, Outlook, Yahoo, and iCloud — then see exactly where it lands: Primary inbox, Promotions, Spam, or Not delivered.",
    shortDescription:
      "Test where your emails actually land — Primary inbox, Promotions, Spam, or Not delivered — across major providers.",
    icon: Inbox,
    category: "deliverability",
    priority: 15,
    seoKeywords: [
      "inbox placement test",
      "email deliverability test",
      "where do my emails land",
      "spam test email",
      "email placement checker",
      "Gmail inbox test",
    ],
    conversionHook:
      "A test shows one send. coldBirds checks the health of your connected mailboxes every 6 hours, so a drop shows up before your next campaign.",
    ctaText: "Start 15-day free trial →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["domain-health-checker", "email-header-analyzer", "blacklist-checker"],
  },
  {
    slug: "cold-email-template-grader",
    name: "Cold Email Template Grader",
    shortName: "Email Grader",
    description:
      "Paste your cold email and get an instant grade on personalization, length, CTA clarity, reading level, mobile-friendliness, spam risk, and reply-ability — with specific fix suggestions.",
    shortDescription:
      "Grade your cold email on personalization, readability, CTA clarity, and spam risk with actionable fixes.",
    icon: BookOpen,
    category: "analysis",
    priority: 16,
    seoKeywords: [
      "cold email template grader",
      "cold email analyzer",
      "cold email score",
      "grade my cold email",
      "cold email best practices checker",
      "email copy analyzer",
    ],
    conversionHook:
      "Even a perfectly written email fails if it lands in spam. coldBirds' infrastructure ensures your emails reach the primary inbox — so your copy actually gets read.",
    ctaText: "Get 20 Free Mailboxes →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["subject-line-analyzer", "compliance-checker", "inbox-placement-test"],
  },
  {
    slug: "dmarc-report-analyzer",
    name: "DMARC Report Analyzer",
    shortName: "DMARC Analyzer",
    description:
      "Upload your DMARC aggregate XML report and get a visual dashboard showing pass/fail rates, unauthorized senders, SPF/DKIM alignment issues, and source IP breakdown.",
    shortDescription:
      "Upload a DMARC XML report and visualize pass/fail rates, unauthorized senders, and alignment issues.",
    icon: FileBarChart,
    category: "deliverability",
    priority: 17,
    seoKeywords: [
      "DMARC report analyzer",
      "DMARC aggregate report viewer",
      "parse DMARC XML",
      "DMARC report tool",
      "DMARC analysis free",
      "DMARC alignment checker",
    ],
    conversionHook:
      "coldBirds auto-configures DMARC for every domain and monitors alignment continuously — so you never have to manually parse reports again.",
    ctaText: "Auto-Configure DMARC with coldBirds →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["domain-health-checker", "dns-record-generator", "email-header-analyzer"],
  },
  {
    slug: "email-deliverability-score",
    name: "Email Deliverability Score",
    shortName: "Deliverability Score",
    description:
      "Enter your domain to get a unified 0–100 deliverability score combining SPF, DKIM, DMARC, blacklist status, MX config, and reputation signals — with a letter grade and prioritized fix list.",
    shortDescription:
      "Get a single 0–100 deliverability score for your domain combining DNS, authentication, blacklists, and reputation.",
    icon: Gauge,
    category: "deliverability",
    priority: 18,
    seoKeywords: [
      "email deliverability score",
      "deliverability checker",
      "email health score",
      "domain deliverability check",
      "email deliverability test free",
      "check email deliverability",
    ],
    conversionHook:
      "coldBirds runs this exact check every 6 hours on every mailbox — and auto-suspends mailboxes that drop below safe thresholds before they damage your sender reputation.",
    ctaText: "Get 6-Hour Auto-Monitoring →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["domain-health-checker", "blacklist-checker", "sender-reputation-checker"],
  },
  {
    slug: "lead-volume-capacity-planner",
    name: "Lead Volume Capacity Planner",
    shortName: "Capacity Planner",
    description:
      "Enter your revenue target, average deal size, and conversion rates — and get the exact number of SDRs, mailboxes, domains, and monthly budget needed to hit your goal, with a ramp timeline.",
    shortDescription:
      "Reverse-engineer from your revenue target to the exact mailboxes, SDRs, and budget needed to get there.",
    icon: Target,
    category: "calculator",
    priority: 19,
    seoKeywords: [
      "cold email capacity planner",
      "outbound capacity calculator",
      "how many SDRs do I need",
      "cold email volume planner",
      "outbound sales calculator",
      "mailbox capacity planning",
    ],
    conversionHook:
      "Now you know the numbers. coldBirds provisions the exact infrastructure — mailboxes, domains, IPs, DNS, warmup — so you can focus on closing deals.",
    ctaText: "Provision Your Infrastructure →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: ["icp-finder", "mailbox-calculator", "cold-email-roi-calculator"],
  },
  {
    slug: "gdpr-cold-email-checker",
    name: "GDPR Cold Email Legality Checker",
    shortName: "GDPR Checker",
    seoTitle: "Cold Email GDPR Checker: 12 Questions, Free",
    seoDescription:
      "Is your cold email GDPR compliant? Answer 12 questions on recipient location, data source, opt-out and legitimate interest. Get a score and the GDPR article behind each answer. General guidance, not legal advice.",
    description:
      "Answer 12 questions about your outreach (recipient location, data source, opt-out method, data processing basis) and get a score, a verdict and the GDPR article behind each answer. General guidance, not legal advice.",
    shortDescription:
      "Check your cold email outreach against GDPR with a 12-question checklist and a score per question, each tied to a GDPR article.",
    icon: ShieldQuestion,
    category: "compliance",
    priority: 20,
    seoKeywords: [
      "GDPR cold email",
      "is cold email legal in EU",
      "GDPR email compliance checker",
      "cold email GDPR rules",
      "legitimate interest cold email",
      "GDPR B2B email",
    ],
    conversionHook:
      "Check your outreach against GDPR, then run it from one place: coldBirds sets up SPF, DKIM and DMARC for the mailboxes you buy through it.",
    ctaText: "Book a Demo →",
    ctaHref: "https://www.coldbirds.com/book-a-demo",
    relatedTools: ["compliance-checker", "vendor-security-comparison", "sender-reputation-checker"],
  },
  {
    slug: "icp-finder",
    name: "ICP Finder — Ideal Customer Profile Builder",
    shortName: "ICP Finder",
    seoTitle: "ICP Finder: Free Ideal Customer Profile Builder",
    seoDescription:
      "Score your customer segments on 10 weighted criteria and build an ideal customer profile with buyer personas, a go-to-market plan and a 90-day action plan. Download it as a PDF.",
    description:
      "A guided 7-step consultant framework: define the value you create, list and score candidate segments across 10 weighted criteria, then auto-build a ranked Ideal Customer Profile with buyer personas, a go-to-market plan, key risks, and a 90-day action plan — all downloadable as a PDF report.",
    shortDescription:
      "Score your customer segments and build a downloadable Ideal Customer Profile with buyer personas, a GTM plan, and a 90-day action plan.",
    icon: Crosshair,
    category: "analysis",
    priority: 21,
    seoKeywords: [
      "ICP finder",
      "ideal customer profile template",
      "how to build an ICP",
      "ICP generator",
      "customer segment scoring",
      "B2B ideal customer profile",
      "ICP builder",
    ],
    conversionHook:
      "Now you know who to target. coldBirds is the cold email sequencer to reach them: connect your mailboxes, build the campaign and send.",
    ctaText: "Start 15-day free trial →",
    ctaHref: "https://sequencer.coldbirds.com/signup?trial=20",
    relatedTools: [
      "lead-volume-capacity-planner",
      "cold-email-roi-calculator",
      "subject-line-analyzer",
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slugs: readonly string[]): readonly ToolDefinition[] {
  return slugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => t !== undefined);
}
