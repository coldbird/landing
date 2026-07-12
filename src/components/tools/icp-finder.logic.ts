// ──────────────────────────────────────────────────────────────
// ICP Finder — pure domain logic (no React, no side effects)
// Deterministic scoring + templated report builders. NO AI, NO
// fabricated market data — output is derived only from user input.
// ──────────────────────────────────────────────────────────────

/* ── Scoring criteria (Step 4) ────────────────────────────── */

export type CriterionKey =
  | "pain"
  | "budget"
  | "urgency"
  | "market"
  | "access"
  | "fit"
  | "speed"
  | "whitespace"
  | "retention"
  | "expansion";

export interface Criterion {
  readonly key: CriterionKey;
  readonly label: string;
  readonly hint: string;
}

export const CRITERIA: readonly Criterion[] = [
  { key: "pain", label: "Pain severity", hint: "How acute is the pain for this segment?" },
  { key: "budget", label: "Budget", hint: "Ability and willingness to pay for a solution." },
  { key: "urgency", label: "Urgency", hint: "How time-pressured is the need to solve it now?" },
  { key: "market", label: "Market size", hint: "How many reachable companies fit this segment?" },
  { key: "access", label: "Accessibility", hint: "How easily can you reach and engage buyers?" },
  { key: "fit", label: "Product fit", hint: "How well does your solution fit their problem?" },
  { key: "speed", label: "Sales speed", hint: "How fast is the buying cycle? (fast = high)" },
  { key: "whitespace", label: "Whitespace", hint: "How little competition / how much open space? (open = high)" },
  { key: "retention", label: "Retention", hint: "How sticky are customers once they buy?" },
  { key: "expansion", label: "Expansion", hint: "Upsell / cross-sell / land-and-expand potential." },
];

export const SCORE_MIN = 1;
export const SCORE_MAX = 10;
export const MAX_SEGMENT_SCORE = CRITERIA.length * SCORE_MAX; // 100

export type CriterionScores = Record<CriterionKey, number>;

export function defaultScores(): CriterionScores {
  const base = {} as CriterionScores;
  for (const c of CRITERIA) base[c.key] = 5;
  return base;
}

/* ── Entities ─────────────────────────────────────────────── */

export interface Segment {
  readonly id: string;
  readonly name: string;
  readonly scores: CriterionScores;
}

export interface Persona {
  readonly id: string;
  readonly role: string;
  readonly goals: string;
  readonly kpis: string;
  readonly pains: string;
  readonly objections: string;
  readonly motivations: string;
  readonly channel: string;
}

export interface IcpState {
  // Step 1 — Understand the business
  businessName: string;
  product: string;
  pricingModel: string;
  acv: string;
  geography: string;
  currentCustomers: string;
  competitor: string;
  goal: string;
  // Step 2 — Define the value
  problem: string;
  outcome: string;
  impact: string;
  painSeverity: string;
  costOfInaction: string;
  differentiator: string;
  // Step 3 + 4 — Segments & scores
  segments: Segment[];
  // Step 5 — Build the ICP
  companySize: string;
  revenue: string;
  icpGeography: string;
  budget: string;
  techMaturity: string;
  triggers: string[];
  decisionMakers: string[];
  buyingProcess: string;
  risks: string;
  expansion: string;
  // Step 6 — Personas
  personas: Persona[];
  // Step 7 — GTM
  positioning: string;
  channels: string[];
  pricingStrategy: string;
  salesMotion: string;
}

/* ── Preset option lists ──────────────────────────────────── */

export const PAIN_LEVELS = ["Critical", "High", "Moderate", "Low"] as const;
export const TECH_MATURITY = ["Cutting-edge", "Modern", "Mixed", "Legacy"] as const;
export const SALES_MOTIONS = [
  "Product-led",
  "Inbound / marketing-led",
  "Outbound / sales-led",
  "Partner / channel",
  "Hybrid",
] as const;

export const SIGNAL_PRESETS: readonly string[] = [
  "Hiring for the role",
  "Headcount expansion",
  "New office / plant / location",
  "Funding round",
  "New leadership",
  "Digital transformation",
  "ERP / system migration",
  "Automation initiative",
  "M&A activity",
  "Compliance / regulation change",
  "Tech-stack change",
  "Rapid growth",
];

export const DECISION_MAKER_PRESETS: readonly string[] = [
  "CEO / Founder",
  "COO",
  "CTO / VP Engineering",
  "CFO",
  "CMO / VP Marketing",
  "VP Sales / CRO",
  "Head of Operations",
  "IT Director / Manager",
  "Head of Digital Transformation",
  "Plant / Site Head",
  "Procurement",
  "Product Lead",
];

export const CHANNEL_PRESETS: readonly string[] = [
  "Cold email / outbound",
  "LinkedIn / social selling",
  "SEO / content",
  "Paid ads",
  "Webinars / events",
  "Partnerships / channel",
  "Referrals",
  "Community",
  "Cold calling",
  "Account-based marketing",
];

export const FIND_COMPANIES: readonly string[] = [
  "LinkedIn Sales Navigator — filter by industry, size, and role",
  "Google + industry directories & association member lists",
  "Trade shows, conferences, and event attendee lists",
  "Job boards — hiring for the role signals active pain",
  "Review sites (G2, Capterra) and competitor case studies",
  "Funding databases (Crunchbase) for recently-funded companies",
];

export const DISCOVERY_QUESTIONS: readonly string[] = [
  "What's the single biggest challenge in this area right now?",
  "How are you solving it today, and what does that cost you?",
  "What happens if this stays unsolved for another 12 months?",
  "Who else is involved in a decision like this?",
  "What would need to be true to prioritise fixing it this quarter?",
  "What budget range do you set aside for problems like this?",
];

/* ── Pure scoring functions ───────────────────────────────── */

export function segmentTotal(segment: Segment): number {
  return CRITERIA.reduce((sum, c) => sum + (segment.scores[c.key] ?? 0), 0);
}

export function namedSegments(segments: readonly Segment[]): Segment[] {
  return segments.filter((s) => s.name.trim() !== "");
}

export function rankSegments(segments: readonly Segment[]): Segment[] {
  return [...segments].sort((a, b) => segmentTotal(b) - segmentTotal(a));
}

export function topSegments(segments: readonly Segment[], n: number): Segment[] {
  return rankSegments(namedSegments(segments)).slice(0, n);
}

export type VerdictTone = "strong" | "moderate" | "weak";

export interface Verdict {
  readonly tone: VerdictTone;
  readonly label: string;
}

export function scoreVerdict(total: number): Verdict {
  const pct = (total / MAX_SEGMENT_SCORE) * 100;
  if (pct >= 75) return { tone: "strong", label: "Strong fit" };
  if (pct >= 55) return { tone: "moderate", label: "Moderate fit" };
  return { tone: "weak", label: "Weak fit" };
}

/* ── ICP assembly ─────────────────────────────────────────── */

export interface IcpProfile {
  readonly segment: string;
  readonly score: number;
  readonly verdict: Verdict;
  readonly companySize: string;
  readonly revenue: string;
  readonly geography: string;
  readonly budget: string;
  readonly techMaturity: string;
  readonly triggers: readonly string[];
  readonly decisionMakers: readonly string[];
  readonly buyingProcess: string;
  readonly risks: string;
  readonly expansion: string;
  readonly problem: string;
  readonly outcome: string;
  readonly differentiator: string;
}

export function buildIcp(state: IcpState): IcpProfile | null {
  const top = topSegments(state.segments, 1)[0];
  if (!top) return null;
  const score = segmentTotal(top);
  return {
    segment: top.name,
    score,
    verdict: scoreVerdict(score),
    companySize: state.companySize,
    revenue: state.revenue,
    geography: state.icpGeography || state.geography,
    budget: state.budget,
    techMaturity: state.techMaturity,
    triggers: state.triggers,
    decisionMakers: state.decisionMakers,
    buyingProcess: state.buyingProcess,
    risks: state.risks,
    expansion: state.expansion,
    problem: state.problem,
    outcome: state.outcome,
    differentiator: state.differentiator,
  };
}

/* ── Confidence (data completeness, not a market claim) ───── */

export type ConfidenceLevel = "High" | "Medium" | "Low";

export interface Confidence {
  readonly level: ConfidenceLevel;
  readonly pct: number;
  readonly filled: number;
  readonly total: number;
}

export function computeConfidence(state: IcpState): Confidence {
  const named = namedSegments(state.segments);
  const checks: boolean[] = [
    state.product.trim() !== "",
    state.problem.trim() !== "",
    state.outcome.trim() !== "",
    state.differentiator.trim() !== "",
    named.length >= 2,
    state.companySize.trim() !== "",
    state.budget.trim() !== "",
    state.triggers.length > 0,
    state.decisionMakers.length > 0,
    state.personas.length > 0,
    state.channels.length > 0,
    state.positioning.trim() !== "",
  ];
  const total = checks.length;
  const filled = checks.filter(Boolean).length;
  const pct = Math.round((filled / total) * 100);
  const level: ConfidenceLevel = pct >= 75 ? "High" : pct >= 45 ? "Medium" : "Low";
  return { level, pct, filled, total };
}

/* ── Templated narrative (deterministic, input-driven) ────── */

export function buildExecutiveSummary(state: IcpState): string {
  const ranked = rankSegments(namedSegments(state.segments));
  const business = state.businessName.trim() || state.product.trim() || "Your business";
  const top = ranked[0];
  if (!top) {
    return `${business}: add and score at least one customer segment to generate a ranked recommendation.`;
  }
  const total = segmentTotal(top);
  const verdict = scoreVerdict(total);
  const runnersUp = ranked.slice(1, 3).map((s) => s.name);
  const secondary =
    runnersUp.length > 0
      ? ` ${runnersUp.join(" and ")} rank next and warrant a lighter-touch, secondary play.`
      : "";
  const problemLine = state.problem.trim()
    ? ` The core problem — ${state.problem.trim()} — is most acute in this segment.`
    : "";
  return `${business} should concentrate its go-to-market on the ${top.name} segment first, which scored ${total}/${MAX_SEGMENT_SCORE} (${verdict.label.toLowerCase()}).${secondary} This segment shows the strongest composite of pain severity, budget, and product fit — the factors most correlated with fast, repeatable, and expandable revenue.${problemLine}`;
}

export interface PlanPhase {
  readonly title: string;
  readonly window: string;
  readonly actions: readonly string[];
}

export function build90DayPlan(state: IcpState): PlanPhase[] {
  const top = topSegments(state.segments, 1)[0];
  const seg = top ? top.name : "your top segment";
  const channels =
    state.channels.length > 0
      ? state.channels
      : ["cold email / outbound", "LinkedIn / social selling"];
  const dms = state.decisionMakers.length > 0 ? state.decisionMakers : ["the economic buyer"];
  const outcome = state.outcome.trim() || "the outcome they care about";
  const expansion =
    state.expansion.trim() || "map upsell and cross-sell paths for closed accounts";
  return [
    {
      title: "Validate",
      window: "Days 1–30",
      actions: [
        `Build a list of 50–100 ${seg} companies that match your firmographics.`,
        `Run 10–15 discovery calls with ${dms.join(", ")} to confirm pain and buying process.`,
        `Confirm budget, buying triggers, and the cost of inaction before scaling spend.`,
      ],
    },
    {
      title: "Build pipeline",
      window: "Days 31–60",
      actions: [
        `Launch outreach on ${channels.slice(0, 2).join(" and ")}, messaging around ${outcome}.`,
        `Test 2–3 positioning angles and track reply and meeting rates by persona.`,
        `Stand up a simple pipeline with clear qualification criteria.`,
      ],
    },
    {
      title: "Scale what works",
      window: "Days 61–90",
      actions: [
        `Double down on the highest-converting channel and message.`,
        `Codify the winning ICP definition and hand it to sales and marketing.`,
        `Design the expansion motion: ${expansion}.`,
      ],
    },
  ];
}
