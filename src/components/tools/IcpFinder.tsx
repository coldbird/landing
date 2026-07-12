"use client";

import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  FileText,
  Download,
  RotateCcw,
} from "lucide-react";
import { IcpReport } from "./IcpReport";
import {
  CRITERIA,
  type CriterionKey,
  type IcpState,
  type Persona,
  type VerdictTone,
  defaultScores,
  namedSegments,
  rankSegments,
  segmentTotal,
  scoreVerdict,
  MAX_SEGMENT_SCORE,
  SCORE_MIN,
  SCORE_MAX,
  PAIN_LEVELS,
  TECH_MATURITY,
  SALES_MOTIONS,
  SIGNAL_PRESETS,
  DECISION_MAKER_PRESETS,
  CHANNEL_PRESETS,
} from "./icp-finder.logic";

const STEPS: readonly { readonly title: string; readonly subtitle: string }[] = [
  { title: "Business", subtitle: "Understand the business" },
  { title: "Value", subtitle: "Define the value you create" },
  { title: "Segments", subtitle: "List candidate markets" },
  { title: "Score", subtitle: "Rank each segment" },
  { title: "ICP", subtitle: "Build the profile" },
  { title: "Personas", subtitle: "Map the buyers" },
  { title: "GTM", subtitle: "Go-to-market plan" },
];

// Quick-pick suggestion presets rendered under each text input.
const SUGGEST = {
  product: [
    "Custom software development",
    "SaaS product",
    "AI & automation",
    "Team augmentation",
    "Data & analytics",
    "Cloud migration",
    "Mobile app development",
    "Cybersecurity",
    "IT consulting",
    "UX / design",
  ],
  pricingModel: [
    "Fixed-bid projects",
    "Monthly retainer",
    "Subscription / SaaS",
    "Time & materials",
    "Usage-based",
    "Per-seat licensing",
    "Value-based",
  ],
  acv: ["< $5k", "$5k – $25k", "$25k – $100k", "$100k – $500k", "$500k+"],
  geography: [
    "North America",
    "United States",
    "Europe / EU",
    "UK & Ireland",
    "APAC",
    "India",
    "Middle East",
    "LATAM",
    "Global",
  ],
  competitor: [
    "In-house team",
    "Freelancers",
    "Offshore agencies",
    "Big consultancies",
    "Status quo / no tool",
  ],
  goal: [
    "Add $1M ARR in 12 months",
    "Land 10 new logos",
    "Enter a new vertical",
    "Increase average deal size",
    "Build a repeatable outbound motion",
    "Improve retention",
  ],
  problem: [
    "Manual, error-prone processes",
    "Legacy systems slow them down",
    "No in-house engineering",
    "Poor data visibility",
    "Slow product delivery",
    "High operational cost",
    "Compliance / security risk",
    "Can't scale operations",
  ],
  outcome: [
    "Less manual work",
    "Lower operating cost",
    "Faster time to market",
    "Fewer errors",
    "More revenue",
    "Better data & decisions",
    "Improved compliance",
  ],
  impact: [
    "Lower operating costs",
    "Higher revenue",
    "Reduced risk",
    "Faster growth",
    "Improved margins",
  ],
  costOfInaction: [
    "$10k+/month wasted",
    "Lost deals to competitors",
    "Compliance fines / risk",
    "Team burnout & turnover",
    "Missed growth targets",
  ],
  differentiator: [
    "Deep domain expertise",
    "Faster delivery",
    "AI-native approach",
    "Dedicated senior team",
    "Proven case studies",
    "Better price-performance",
    "End-to-end ownership",
  ],
  companySize: [
    "1–50 (SMB)",
    "50–200",
    "200–1,000 (mid-market)",
    "1,000–5,000",
    "5,000+ (enterprise)",
  ],
  revenue: ["< $10M", "$10M – $50M", "$50M – $250M", "$250M – $1B", "$1B+"],
  budget: ["< $25k", "$25k – $100k", "$100k – $500k", "$500k+"],
  buyingProcess: [
    "Single decision-maker",
    "Small committee",
    "Formal RFP / procurement",
    "2–4 month cycle",
    "6+ month enterprise cycle",
  ],
  risks: [
    "Long sales cycle",
    "Budget not allocated",
    "Incumbent lock-in",
    "Low buyer access",
    "Not a top-3 priority",
    "Security / compliance review",
  ],
  expansion: [
    "Upsell more modules",
    "Cross-sell services",
    "Expand to new teams",
    "Multi-year contracts",
    "Managed services / support",
  ],
  pricingStrategy: [
    "Value-based",
    "Land-and-expand",
    "Tiered packages",
    "Freemium → paid",
    "Annual contracts",
    "Usage-based",
  ],
  personaRole: [
    "CEO / Founder",
    "CTO / VP Engineering",
    "COO",
    "CFO",
    "Head of Operations",
    "IT Director",
    "Head of Digital Transformation",
    "Procurement",
  ],
  personaChannel: ["Email", "LinkedIn", "Phone / cold call", "Referral / warm intro", "Events / webinars"],
  personaGoals: ["Hit growth targets", "Reduce cost", "Modernize operations", "Reduce risk", "Ship faster"],
  personaKpis: ["Revenue", "Cost savings", "Uptime / reliability", "Delivery speed", "CSAT"],
  personaPains: ["Manual work", "Legacy tech", "Understaffed team", "Poor visibility", "Slow delivery"],
  personaObjections: [
    "Too expensive",
    "No budget now",
    "Happy with current vendor",
    "Security concerns",
    "Switching risk",
  ],
  personaMotivations: [
    "Career growth",
    "Look good to leadership",
    "Reduce firefighting",
    "Innovation",
    "Risk avoidance",
  ],
} satisfies Record<string, readonly string[]>;

// Common customer segments shown as one-click chips on the Segments step.
const SEGMENT_PRESETS: readonly string[] = [
  "Manufacturing",
  "Logistics & 3PL",
  "Healthcare",
  "FinTech",
  "E-commerce / Retail",
  "SaaS companies",
  "Startups",
  "Enterprises",
  "Agencies",
  "Education",
  "Insurance",
  "Real estate",
  "Professional services",
  "Construction",
  "Energy & utilities",
  "Telecom",
  "Automotive",
  "Hospitality",
  "Media & entertainment",
  "Government / public sector",
];

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

function makeInitialState(): IcpState {
  return {
    businessName: "",
    product: "",
    pricingModel: "",
    acv: "",
    geography: "",
    currentCustomers: "",
    competitor: "",
    goal: "",
    problem: "",
    outcome: "",
    impact: "",
    painSeverity: "",
    costOfInaction: "",
    differentiator: "",
    segments: [{ id: uid(), name: "", scores: defaultScores() }],
    companySize: "",
    revenue: "",
    icpGeography: "",
    budget: "",
    techMaturity: "",
    triggers: [],
    decisionMakers: [],
    buyingProcess: "",
    risks: "",
    expansion: "",
    personas: [],
    positioning: "",
    channels: [],
    pricingStrategy: "",
    salesMotion: "",
  };
}

export function IcpFinder(): React.JSX.Element {
  const [state, setState] = useState<IcpState>(makeInitialState);
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [showReport, setShowReport] = useState(false);

  const patch = (p: Partial<IcpState>): void => setState((s) => ({ ...s, ...p }));

  const setSegmentName = (id: string, name: string): void =>
    setState((s) => ({
      ...s,
      segments: s.segments.map((seg) => (seg.id === id ? { ...seg, name } : seg)),
    }));

  const setScore = (id: string, key: CriterionKey, value: number): void =>
    setState((s) => ({
      ...s,
      segments: s.segments.map((seg) =>
        seg.id === id ? { ...seg, scores: { ...seg.scores, [key]: value } } : seg,
      ),
    }));

  const addSegment = (): void =>
    setState((s) => ({
      ...s,
      segments: [...s.segments, { id: uid(), name: "", scores: defaultScores() }],
    }));

  const removeSegment = (id: string): void =>
    setState((s) => ({
      ...s,
      segments: s.segments.length > 1 ? s.segments.filter((seg) => seg.id !== id) : s.segments,
    }));

  const toggleSegmentPreset = (name: string): void =>
    setState((s) => {
      const exists = s.segments.some((seg) => seg.name.trim() === name);
      if (exists) {
        const filtered = s.segments.filter((seg) => seg.name.trim() !== name);
        return {
          ...s,
          segments:
            filtered.length > 0 ? filtered : [{ id: uid(), name: "", scores: defaultScores() }],
        };
      }
      const firstEmpty = s.segments.findIndex((seg) => seg.name.trim() === "");
      if (firstEmpty >= 0) {
        return {
          ...s,
          segments: s.segments.map((seg, i) => (i === firstEmpty ? { ...seg, name } : seg)),
        };
      }
      return { ...s, segments: [...s.segments, { id: uid(), name, scores: defaultScores() }] };
    });

  const addPersona = (): void =>
    setState((s) => ({
      ...s,
      personas: [
        ...s.personas,
        {
          id: uid(),
          role: "",
          goals: "",
          kpis: "",
          pains: "",
          objections: "",
          motivations: "",
          channel: "",
        },
      ],
    }));

  const setPersona = (id: string, field: keyof Omit<Persona, "id">, value: string): void =>
    setState((s) => ({
      ...s,
      personas: s.personas.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));

  const removePersona = (id: string): void =>
    setState((s) => ({ ...s, personas: s.personas.filter((p) => p.id !== id) }));

  const canProceed = (s: number): boolean => {
    if (s === 0) return state.product.trim() !== "";
    if (s === 1) return state.problem.trim() !== "";
    if (s === 2) return namedSegments(state.segments).length >= 1;
    return true;
  };

  const isLast = step === STEPS.length - 1;

  const goNext = (): void => {
    if (!canProceed(step)) return;
    if (isLast) {
      setShowReport(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const nextStep = step + 1;
    setStep(nextStep);
    setReached((r) => Math.max(r, nextStep));
  };

  const goBack = (): void => setStep((s) => Math.max(0, s - 1));

  const reset = (): void => {
    setState(makeInitialState());
    setStep(0);
    setReached(0);
    setShowReport(false);
  };

  if (showReport) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setShowReport(false)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary"
          >
            <ChevronLeft size={16} /> Back to edit
          </button>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              <Download size={16} /> Download PDF
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-text-secondary hover:bg-gray-50"
            >
              <RotateCcw size={14} /> Start over
            </button>
          </div>
        </div>
        <IcpReport state={state} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Stepper step={step} reached={reached} onJump={(i) => i <= reached && setStep(i)} />

      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand">
          Step {step + 1} of {STEPS.length}
        </p>
        <h2 className="mb-6 mt-1 text-xl font-bold text-text-primary">{STEPS[step]?.subtitle}</h2>

        {step === 0 && <BusinessStep state={state} patch={patch} />}
        {step === 1 && <ValueStep state={state} patch={patch} />}
        {step === 2 && (
          <SegmentsStep
            state={state}
            onName={setSegmentName}
            onAdd={addSegment}
            onRemove={removeSegment}
            onTogglePreset={toggleSegmentPreset}
          />
        )}
        {step === 3 && <ScoreStep state={state} onScore={setScore} />}
        {step === 4 && <IcpStep state={state} patch={patch} />}
        {step === 5 && (
          <PersonasStep
            state={state}
            onAdd={addPersona}
            onChange={setPersona}
            onRemove={removePersona}
          />
        )}
        {step === 6 && <GtmStep state={state} patch={patch} />}
      </div>

      {/* Nav */}
      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={goBack}
          disabled={step === 0}
          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary disabled:opacity-30"
        >
          <ChevronLeft size={16} /> Back
        </button>
        <div className="flex flex-col items-end gap-1.5">
          <button
            onClick={goNext}
            disabled={!canProceed(step)}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isLast ? (
              <>
                <FileText size={16} /> Generate report
              </>
            ) : (
              <>
                Next <ChevronRight size={16} />
              </>
            )}
          </button>
          {!canProceed(step) && (
            <span className="text-xs text-text-muted">
              {step === 0
                ? "Enter your product or service to continue"
                : step === 1
                  ? "Describe the core problem to continue"
                  : "Add at least one named segment to continue"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Stepper ──────────────────────────────────────────────── */

function Stepper({
  step,
  reached,
  onJump,
}: {
  readonly step: number;
  readonly reached: number;
  readonly onJump: (i: number) => void;
}): React.JSX.Element {
  return (
    <div className="-mx-1 overflow-x-auto pb-1">
      <div className="flex min-w-max gap-2">
        {STEPS.map((s, i) => {
          const done = i < step;
          const current = i === step;
          const clickable = i <= reached;
          return (
            <button
              key={s.title}
              onClick={() => clickable && onJump(i)}
              disabled={!clickable}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                current
                  ? "bg-brand text-white"
                  : done
                    ? "bg-brand/10 text-brand hover:bg-brand/20"
                    : "bg-gray-100 text-text-muted"
              } ${clickable ? "cursor-pointer" : "cursor-not-allowed"}`}
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                  current ? "bg-white/20" : done ? "bg-brand/20" : "bg-gray-200"
                }`}
              >
                {i + 1}
              </span>
              {s.title}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Steps ────────────────────────────────────────────────── */

interface StepProps {
  readonly state: IcpState;
  readonly patch: (p: Partial<IcpState>) => void;
}

function BusinessStep({ state, patch }: StepProps): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        label="Product / service"
        required
        value={state.product}
        onChange={(v) => patch({ product: v })}
        placeholder="e.g. Custom software & AI automation"
        suggestions={SUGGEST.product}
      />
      <TextField
        label="Business name"
        value={state.businessName}
        onChange={(v) => patch({ businessName: v })}
        placeholder="e.g. Elitale"
      />
      <TextField
        label="Pricing / revenue model"
        value={state.pricingModel}
        onChange={(v) => patch({ pricingModel: v })}
        placeholder="e.g. Fixed-bid projects + retainer"
        suggestions={SUGGEST.pricingModel}
      />
      <TextField
        label="Average deal size (ACV)"
        value={state.acv}
        onChange={(v) => patch({ acv: v })}
        placeholder="e.g. $25k – $500k"
        suggestions={SUGGEST.acv}
      />
      <TextField
        label="Geography"
        value={state.geography}
        onChange={(v) => patch({ geography: v })}
        placeholder="e.g. North America, EU"
        suggestions={SUGGEST.geography}
        suggestionMode="append"
      />
      <TextField
        label="Main competitor"
        value={state.competitor}
        onChange={(v) => patch({ competitor: v })}
        placeholder="e.g. Local dev agencies"
        suggestions={SUGGEST.competitor}
        suggestionMode="append"
      />
      <TextArea
        className="sm:col-span-2"
        label="Current best customers (optional)"
        value={state.currentCustomers}
        onChange={(v) => patch({ currentCustomers: v })}
        placeholder="Who buys today and loves you? List a few."
      />
      <TextArea
        className="sm:col-span-2"
        label="Primary business goal"
        value={state.goal}
        onChange={(v) => patch({ goal: v })}
        placeholder="e.g. Add $2M ARR in 12 months from a repeatable segment"
        suggestions={SUGGEST.goal}
      />
    </div>
  );
}

function ValueStep({ state, patch }: StepProps): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextArea
        className="sm:col-span-2"
        label="Core problem you solve"
        required
        value={state.problem}
        onChange={(v) => patch({ problem: v })}
        placeholder="What painful problem do you remove for customers?"
        suggestions={SUGGEST.problem}
      />
      <TextArea
        label="Customer outcome"
        value={state.outcome}
        onChange={(v) => patch({ outcome: v })}
        placeholder="What result do they get? (e.g. 30% less downtime)"
        suggestions={SUGGEST.outcome}
      />
      <TextArea
        label="Business impact"
        value={state.impact}
        onChange={(v) => patch({ impact: v })}
        placeholder="How does that impact revenue, cost, or risk?"
        suggestions={SUGGEST.impact}
      />
      <SelectField
        label="Pain severity"
        value={state.painSeverity}
        onChange={(v) => patch({ painSeverity: v })}
        options={PAIN_LEVELS}
      />
      <TextField
        label="Cost of inaction"
        value={state.costOfInaction}
        onChange={(v) => patch({ costOfInaction: v })}
        placeholder="e.g. $50k/month in manual rework"
        suggestions={SUGGEST.costOfInaction}
        suggestionMode="append"
      />
      <TextArea
        className="sm:col-span-2"
        label="Key differentiator"
        value={state.differentiator}
        onChange={(v) => patch({ differentiator: v })}
        placeholder="Why you, and not the alternatives?"
        suggestions={SUGGEST.differentiator}
      />
    </div>
  );
}

function SegmentsStep({
  state,
  onName,
  onAdd,
  onRemove,
  onTogglePreset,
}: {
  readonly state: IcpState;
  readonly onName: (id: string, name: string) => void;
  readonly onAdd: () => void;
  readonly onRemove: (id: string) => void;
  readonly onTogglePreset: (name: string) => void;
}): React.JSX.Element {
  return (
    <div>
      <p className="mb-4 text-sm text-text-secondary">
        List every viable customer segment — industry, company type, or use case. Add 3–6 to compare
        properly. You&apos;ll score them next.
      </p>
      <div className="space-y-3">
        {state.segments.map((seg, i) => (
          <div key={seg.id} className="flex items-center gap-2">
            <span className="w-6 shrink-0 text-sm font-semibold text-text-muted">{i + 1}.</span>
            <input
              type="text"
              value={seg.name}
              onChange={(e) => onName(seg.id, e.target.value)}
              placeholder="e.g. Manufacturing (300+ employees)"
              aria-label={`Segment ${i + 1} name`}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            <button
              onClick={() => onRemove(seg.id)}
              disabled={state.segments.length <= 1}
              aria-label={`Remove segment ${i + 1}`}
              className="shrink-0 rounded-lg p-2 text-text-muted transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-30"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={onAdd}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand/40 px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/5"
      >
        <Plus size={16} /> Add segment
      </button>

      <div className="mt-6 border-t border-gray-100 pt-4">
        <p className="mb-2 text-xs font-medium text-text-secondary">
          Or pick from common segments — click to add or remove
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SEGMENT_PRESETS.map((name) => {
            const active = state.segments.some((seg) => seg.name.trim() === name);
            return (
              <button
                key={name}
                type="button"
                onClick={() => onTogglePreset(name)}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-gray-200 text-text-muted hover:border-brand/50 hover:bg-brand/5 hover:text-text-secondary"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ScoreStep({
  state,
  onScore,
}: {
  readonly state: IcpState;
  readonly onScore: (id: string, key: CriterionKey, value: number) => void;
}): React.JSX.Element {
  const named = namedSegments(state.segments);
  if (named.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-gray-200 p-5 text-sm text-text-muted">
        Go back and name at least one segment to score it.
      </p>
    );
  }
  const ranked = rankSegments(named);
  return (
    <div className="space-y-5">
      <p className="text-sm text-text-secondary">
        Score each segment 1–10 on every criterion (higher = more attractive). The ranking updates
        live.
      </p>
      <div className="rounded-xl bg-surface p-4 text-sm">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
          Live ranking
        </p>
        <ol className="space-y-1">
          {ranked.map((s, i) => (
            <li key={s.id} className="flex items-center justify-between">
              <span className="text-text-primary">
                {i + 1}. {s.name}
              </span>
              <span className="font-semibold text-brand">
                {segmentTotal(s)}/{MAX_SEGMENT_SCORE}
              </span>
            </li>
          ))}
        </ol>
      </div>

      {named.map((seg) => {
        const total = segmentTotal(seg);
        const verdict = scoreVerdict(total);
        return (
          <div key={seg.id} className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold text-text-primary">{seg.name}</span>
              <span className="flex items-center gap-2">
                <span className="text-sm font-bold text-text-primary">
                  {total}/{MAX_SEGMENT_SCORE}
                </span>
                <VerdictBadge tone={verdict.tone} label={verdict.label} />
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {CRITERIA.map((c) => (
                <ScoreRow
                  key={c.key}
                  label={c.label}
                  hint={c.hint}
                  value={seg.scores[c.key]}
                  onChange={(v) => onScore(seg.id, c.key, v)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function IcpStep({ state, patch }: StepProps): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField
        label="Company size"
        value={state.companySize}
        onChange={(v) => patch({ companySize: v })}
        placeholder="e.g. 300+ employees"
        suggestions={SUGGEST.companySize}
      />
      <TextField
        label="Revenue band"
        value={state.revenue}
        onChange={(v) => patch({ revenue: v })}
        placeholder="e.g. $50M – $500M"
        suggestions={SUGGEST.revenue}
      />
      <TextField
        label="Geography"
        value={state.icpGeography}
        onChange={(v) => patch({ icpGeography: v })}
        placeholder="e.g. US & Western Europe"
        suggestions={SUGGEST.geography}
        suggestionMode="append"
      />
      <TextField
        label="Budget"
        value={state.budget}
        onChange={(v) => patch({ budget: v })}
        placeholder="e.g. $100k+ transformation budget"
        suggestions={SUGGEST.budget}
      />
      <SelectField
        label="Technology maturity"
        value={state.techMaturity}
        onChange={(v) => patch({ techMaturity: v })}
        options={TECH_MATURITY}
      />
      <TextField
        label="Buying process"
        value={state.buyingProcess}
        onChange={(v) => patch({ buyingProcess: v })}
        placeholder="e.g. Committee, 2–4 month cycle"
        suggestions={SUGGEST.buyingProcess}
      />
      <ChipMultiSelect
        className="sm:col-span-2"
        label="Buying triggers"
        options={SIGNAL_PRESETS}
        selected={state.triggers}
        onChange={(v) => patch({ triggers: v })}
        placeholder="Add a custom trigger…"
      />
      <ChipMultiSelect
        className="sm:col-span-2"
        label="Decision makers"
        options={DECISION_MAKER_PRESETS}
        selected={state.decisionMakers}
        onChange={(v) => patch({ decisionMakers: v })}
        placeholder="Add a custom role…"
      />
      <TextArea
        label="Key risks"
        value={state.risks}
        onChange={(v) => patch({ risks: v })}
        placeholder="What could stall or kill a deal here?"
        suggestions={SUGGEST.risks}
      />
      <TextArea
        label="Expansion potential"
        value={state.expansion}
        onChange={(v) => patch({ expansion: v })}
        placeholder="Upsell / cross-sell / land-and-expand paths"
        suggestions={SUGGEST.expansion}
      />
    </div>
  );
}

function PersonasStep({
  state,
  onAdd,
  onChange,
  onRemove,
}: {
  readonly state: IcpState;
  readonly onAdd: () => void;
  readonly onChange: (id: string, field: keyof Omit<Persona, "id">, value: string) => void;
  readonly onRemove: (id: string) => void;
}): React.JSX.Element {
  return (
    <div>
      <p className="mb-4 text-sm text-text-secondary">
        Map each key stakeholder in the buying group. Optional, but it sharpens messaging. Skip if
        you&apos;re not there yet.
      </p>
      <div className="space-y-4">
        {state.personas.map((p, i) => (
          <div key={p.id} className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-text-muted">Persona {i + 1}</span>
              <button
                onClick={() => onRemove(p.id)}
                aria-label={`Remove persona ${i + 1}`}
                className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-red-50 hover:text-red-500"
              >
                <Trash2 size={15} />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField
                label="Role / title"
                value={p.role}
                onChange={(v) => onChange(p.id, "role", v)}
                placeholder="e.g. CTO"
                suggestions={SUGGEST.personaRole}
              />
              <TextField
                label="Preferred channel"
                value={p.channel}
                onChange={(v) => onChange(p.id, "channel", v)}
                placeholder="e.g. Email + peer referral"
                suggestions={SUGGEST.personaChannel}
                suggestionMode="append"
              />
              <TextField
                label="Goals"
                value={p.goals}
                onChange={(v) => onChange(p.id, "goals", v)}
                placeholder="What are they trying to achieve?"
                suggestions={SUGGEST.personaGoals}
                suggestionMode="append"
              />
              <TextField
                label="KPIs"
                value={p.kpis}
                onChange={(v) => onChange(p.id, "kpis", v)}
                placeholder="How are they measured?"
                suggestions={SUGGEST.personaKpis}
                suggestionMode="append"
              />
              <TextField
                label="Pain points"
                value={p.pains}
                onChange={(v) => onChange(p.id, "pains", v)}
                placeholder="What frustrates them?"
                suggestions={SUGGEST.personaPains}
                suggestionMode="append"
              />
              <TextField
                label="Objections"
                value={p.objections}
                onChange={(v) => onChange(p.id, "objections", v)}
                placeholder="Why might they say no?"
                suggestions={SUGGEST.personaObjections}
                suggestionMode="append"
              />
              <TextField
                className="sm:col-span-2"
                label="Motivations"
                value={p.motivations}
                onChange={(v) => onChange(p.id, "motivations", v)}
                placeholder="What personally drives them?"
                suggestions={SUGGEST.personaMotivations}
                suggestionMode="append"
              />
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={onAdd}
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-brand/40 px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/5"
      >
        <Plus size={16} /> Add persona
      </button>
    </div>
  );
}

function GtmStep({ state, patch }: StepProps): React.JSX.Element {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextArea
        className="sm:col-span-2"
        label="Positioning statement"
        value={state.positioning}
        onChange={(v) => patch({ positioning: v })}
        placeholder="For [segment] who [need], we are the [category] that [benefit] — unlike [alternative]."
      />
      <SelectField
        label="Primary sales motion"
        value={state.salesMotion}
        onChange={(v) => patch({ salesMotion: v })}
        options={SALES_MOTIONS}
      />
      <TextField
        label="Pricing strategy"
        value={state.pricingStrategy}
        onChange={(v) => patch({ pricingStrategy: v })}
        placeholder="e.g. Value-based, land-and-expand"
        suggestions={SUGGEST.pricingStrategy}
        suggestionMode="append"
      />
      <ChipMultiSelect
        className="sm:col-span-2"
        label="Acquisition channels"
        options={CHANNEL_PRESETS}
        selected={state.channels}
        onChange={(v) => patch({ channels: v })}
        placeholder="Add a custom channel…"
      />
    </div>
  );
}

/* ── Reusable inputs ──────────────────────────────────────── */

function toggleSegment(current: string, s: string): string {
  const parts = current
    .split(";")
    .map((p) => p.trim())
    .filter((p) => p !== "");
  const idx = parts.indexOf(s);
  if (idx >= 0) parts.splice(idx, 1);
  else parts.push(s);
  return parts.join("; ");
}

function hasSegment(current: string, s: string): boolean {
  return current
    .split(";")
    .map((p) => p.trim())
    .includes(s);
}

function SuggestionRow({
  suggestions,
  value,
  mode,
  onChange,
}: {
  readonly suggestions: readonly string[];
  readonly value: string;
  readonly mode: "replace" | "append";
  readonly onChange: (v: string) => void;
}): React.JSX.Element {
  const pick = (s: string): void => {
    if (mode === "append") onChange(toggleSegment(value, s));
    else onChange(value.trim() === s ? "" : s);
  };
  const active = (s: string): boolean =>
    mode === "append" ? hasSegment(value, s) : value.trim() === s;
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {suggestions.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => pick(s)}
          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
            active(s)
              ? "border-brand bg-brand text-white"
              : "border-gray-200 text-text-muted hover:border-brand/50 hover:bg-brand/5 hover:text-text-secondary"
          }`}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  required,
  className = "",
  suggestions,
  suggestionMode = "replace",
}: {
  readonly label: string;
  readonly value: string;
  readonly onChange: (v: string) => void;
  readonly placeholder?: string;
  readonly required?: boolean;
  readonly className?: string;
  readonly suggestions?: readonly string[];
  readonly suggestionMode?: "replace" | "append";
}): React.JSX.Element {
  return (
    <div className={`block ${className}`}>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-text-secondary">
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
      </label>
      {suggestions && suggestions.length > 0 && (
        <SuggestionRow suggestions={suggestions} value={value} mode={suggestionMode} onChange={onChange} />
      )}
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  required,
  className = "",
  suggestions,
  suggestionMode = "append",
}: {
  readonly label: string;
  readonly value: string;
  readonly onChange: (v: string) => void;
  readonly placeholder?: string;
  readonly required?: boolean;
  readonly className?: string;
  readonly suggestions?: readonly string[];
  readonly suggestionMode?: "replace" | "append";
}): React.JSX.Element {
  return (
    <div className={`block ${className}`}>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-text-secondary">
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </span>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
      </label>
      {suggestions && suggestions.length > 0 && (
        <SuggestionRow suggestions={suggestions} value={value} mode={suggestionMode} onChange={onChange} />
      )}
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  className = "",
}: {
  readonly label: string;
  readonly value: string;
  readonly onChange: (v: string) => void;
  readonly options: readonly string[];
  readonly className?: string;
}): React.JSX.Element {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-medium text-text-secondary">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function ChipMultiSelect({
  label,
  options,
  selected,
  onChange,
  placeholder,
  className = "",
}: {
  readonly label: string;
  readonly options: readonly string[];
  readonly selected: readonly string[];
  readonly onChange: (v: string[]) => void;
  readonly placeholder?: string;
  readonly className?: string;
}): React.JSX.Element {
  const [custom, setCustom] = useState("");
  const toggle = (v: string): void =>
    onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
  const addCustom = (): void => {
    const v = custom.trim();
    if (v !== "" && !selected.includes(v)) onChange([...selected, v]);
    setCustom("");
  };
  const customSelected = selected.filter((s) => !options.includes(s));

  return (
    <div className={`block ${className}`}>
      <span className="mb-2 block text-xs font-medium text-text-secondary">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => toggle(o)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              selected.includes(o)
                ? "border-brand bg-brand text-white"
                : "border-gray-200 text-text-secondary hover:border-brand/50 hover:bg-brand/5"
            }`}
          >
            {o}
          </button>
        ))}
        {customSelected.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => toggle(o)}
            className="inline-flex items-center gap-1 rounded-full border border-brand bg-brand px-3 py-1 text-xs font-medium text-white"
          >
            {o} <span aria-hidden>×</span>
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input
          type="text"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addCustom();
            }
          }}
          placeholder={placeholder ?? "Add your own…"}
          aria-label={`Add custom ${label}`}
          className="w-full max-w-xs rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-text-primary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <button
          type="button"
          onClick={addCustom}
          className="shrink-0 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-gray-50"
        >
          Add
        </button>
      </div>
    </div>
  );
}

function ScoreRow({
  label,
  hint,
  value,
  onChange,
}: {
  readonly label: string;
  readonly hint: string;
  readonly value: number;
  readonly onChange: (v: number) => void;
}): React.JSX.Element {
  return (
    <div className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <label className="block text-xs font-medium text-text-primary" title={hint}>
          {label}
        </label>
        <input
          type="range"
          min={SCORE_MIN}
          max={SCORE_MAX}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="mt-1 w-full accent-brand"
        />
      </div>
      <span className="w-7 shrink-0 rounded-md bg-brand/10 py-1 text-center text-xs font-bold text-brand">
        {value}
      </span>
    </div>
  );
}

function VerdictBadge({
  tone,
  label,
}: {
  readonly tone: VerdictTone;
  readonly label: string;
}): React.JSX.Element {
  const cls: Record<VerdictTone, string> = {
    strong: "bg-green-100 text-green-700",
    moderate: "bg-yellow-100 text-yellow-700",
    weak: "bg-red-100 text-red-700",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${cls[tone]}`}>{label}</span>
  );
}
