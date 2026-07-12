import {
  Trophy,
  Target,
  Users,
  Rocket,
  AlertTriangle,
  CalendarCheck,
  Search,
  MessageSquareQuote,
  ClipboardList,
} from "lucide-react";
import {
  CRITERIA,
  type CriterionKey,
  type IcpState,
  type VerdictTone,
  segmentTotal,
  scoreVerdict,
  namedSegments,
  rankSegments,
  buildIcp,
  buildExecutiveSummary,
  build90DayPlan,
  computeConfidence,
  MAX_SEGMENT_SCORE,
  FIND_COMPANIES,
  DISCOVERY_QUESTIONS,
} from "./icp-finder.logic";

const ABBR: Record<CriterionKey, string> = {
  pain: "Pain",
  budget: "Budg",
  urgency: "Urg",
  market: "Mkt",
  access: "Acc",
  fit: "Fit",
  speed: "Spd",
  whitespace: "Wht",
  retention: "Ret",
  expansion: "Exp",
};

const TONE_CLASS: Record<VerdictTone, string> = {
  strong: "bg-green-100 text-green-700",
  moderate: "bg-yellow-100 text-yellow-700",
  weak: "bg-red-100 text-red-700",
};

const CONFIDENCE_CLASS: Record<string, string> = {
  High: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-red-100 text-red-700",
};

function tbd(value: string): string {
  return value.trim() !== "" ? value.trim() : "To validate";
}

function joinOrTbd(values: readonly string[]): string {
  return values.length > 0 ? values.join(", ") : "To validate";
}

export function IcpReport({ state }: { readonly state: IcpState }): React.JSX.Element {
  const ranked = rankSegments(namedSegments(state.segments));
  const top3 = ranked.slice(0, 3);
  const icp = buildIcp(state);
  const summary = buildExecutiveSummary(state);
  const plan = build90DayPlan(state);
  const confidence = computeConfidence(state);
  const business = state.businessName.trim() || state.product.trim() || "Your business";

  const messagingAngles = buildMessagingAngles(state);
  const openQuestions = buildOpenQuestions(state);

  return (
    <div
      id="icp-report"
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Header */}
      <header className="mb-8 border-b border-gray-100 pb-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-coldbirds.png" alt="coldBirds" className="h-8 w-auto" />
          <span className="rounded-full bg-brand/10 px-3 py-1 text-[11px] font-semibold text-brand">
            ICP Finder
          </span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand">
              ICP & GTM Recommendation
            </p>
            <h2 className="mt-1 text-2xl font-bold text-text-primary sm:text-3xl">{business}</h2>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${CONFIDENCE_CLASS[confidence.level]}`}
          >
            Confidence: {confidence.level} ({confidence.pct}% inputs)
          </span>
        </div>
      </header>

      {/* Executive summary */}
      <Section icon={ClipboardList} title="Executive summary">
        <p className="text-sm leading-relaxed text-text-secondary">{summary}</p>
      </Section>

      {/* Ranking matrix */}
      <Section icon={Target} title="Segment ranking matrix">
        {ranked.length === 0 ? (
          <Empty>No segments were scored.</Empty>
        ) : (
          <>
            <div className="-mx-1 overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs print:min-w-0 print:text-[10px]">
                <thead>
                  <tr className="border-b border-gray-200 text-text-muted">
                    <th className="px-2 py-2 font-semibold">#</th>
                    <th className="px-2 py-2 font-semibold">Segment</th>
                    {CRITERIA.map((c) => (
                      <th key={c.key} className="px-1.5 py-2 text-center font-semibold" title={c.hint}>
                        {ABBR[c.key]}
                      </th>
                    ))}
                    <th className="px-2 py-2 text-center font-semibold">Total</th>
                    <th className="px-2 py-2 font-semibold">Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {ranked.map((seg, i) => {
                    const total = segmentTotal(seg);
                    const verdict = scoreVerdict(total);
                    return (
                      <tr
                        key={seg.id}
                        className={`border-b border-gray-100 ${i === 0 ? "bg-brand/5" : ""}`}
                      >
                        <td className="px-2 py-2 font-semibold text-text-primary">
                          {i === 0 ? <Trophy size={13} className="inline text-brand" /> : i + 1}
                        </td>
                        <td className="px-2 py-2 font-medium text-text-primary">{seg.name}</td>
                        {CRITERIA.map((c) => (
                          <td key={c.key} className="px-1.5 py-2 text-center text-text-secondary">
                            {seg.scores[c.key]}
                          </td>
                        ))}
                        <td className="px-2 py-2 text-center font-bold text-text-primary">
                          {total}
                          <span className="text-text-muted">/{MAX_SEGMENT_SCORE}</span>
                        </td>
                        <td className="px-2 py-2">
                          <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${TONE_CLASS[verdict.tone]}`}>
                            {verdict.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-text-muted">
              {CRITERIA.map((c) => `${ABBR[c.key]} = ${c.label}`).join(" · ")}. Each scored 1–10
              (higher = more attractive); total out of {MAX_SEGMENT_SCORE}.
            </p>
          </>
        )}
      </Section>

      {/* Top 3 ICPs */}
      <Section icon={Trophy} title="Top 3 opportunities (ranked)">
        {top3.length === 0 ? (
          <Empty>Add segments to see ranked opportunities.</Empty>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            {top3.map((seg, i) => {
              const total = segmentTotal(seg);
              const verdict = scoreVerdict(total);
              return (
                <div key={seg.id} className="rounded-xl border border-gray-200 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-muted">#{i + 1}</span>
                    <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${TONE_CLASS[verdict.tone]}`}>
                      {verdict.label}
                    </span>
                  </div>
                  <p className="font-semibold text-text-primary">{seg.name}</p>
                  <p className="mt-1 text-2xl font-bold text-brand">
                    {total}
                    <span className="text-sm font-medium text-text-muted">/{MAX_SEGMENT_SCORE}</span>
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </Section>

      {/* Best ICP */}
      {icp && (
        <Section icon={Target} title={`Best-fit ICP — ${icp.segment}`}>
          <div className="rounded-xl border border-brand/20 bg-brand/5 p-5">
            <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              <KV label="Segment / industry" value={icp.segment} />
              <KV label="Composite score" value={`${icp.score}/${MAX_SEGMENT_SCORE} — ${icp.verdict.label}`} />
              <KV label="Company size" value={tbd(icp.companySize)} />
              <KV label="Revenue band" value={tbd(icp.revenue)} />
              <KV label="Geography" value={tbd(icp.geography)} />
              <KV label="Budget" value={tbd(icp.budget)} />
              <KV label="Tech maturity" value={tbd(icp.techMaturity)} />
              <KV label="Buying process" value={tbd(icp.buyingProcess)} />
              <KV label="Buying triggers" value={joinOrTbd(icp.triggers)} />
              <KV label="Decision makers" value={joinOrTbd(icp.decisionMakers)} />
              <KV label="Pain points" value={tbd(icp.problem)} />
              <KV label="Target outcome" value={tbd(icp.outcome)} />
              <KV label="Why us (differentiator)" value={tbd(icp.differentiator)} />
              <KV label="Expansion potential" value={tbd(icp.expansion)} />
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            <strong className="text-text-primary">Rationale:</strong> {icp.segment} ranked #1 on a
            composite of 10 weighted-equal criteria. It combines the strongest pain, budget, and
            product-fit signals — the mix most correlated with fast, repeatable, and expandable
            revenue. Win here first, then use the same playbook on the runner-up segments.
          </p>
        </Section>
      )}

      {/* Personas */}
      <Section icon={Users} title="Buyer personas">
        {state.personas.length === 0 ? (
          <Empty>No personas captured yet — interview each key stakeholder to build these.</Empty>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {state.personas.map((p) => (
              <div key={p.id} className="rounded-xl border border-gray-200 p-4">
                <p className="mb-2 font-semibold text-text-primary">{tbd(p.role)}</p>
                <div className="space-y-1.5 text-xs">
                  <KVInline label="Goals" value={tbd(p.goals)} />
                  <KVInline label="KPIs" value={tbd(p.kpis)} />
                  <KVInline label="Pains" value={tbd(p.pains)} />
                  <KVInline label="Objections" value={tbd(p.objections)} />
                  <KVInline label="Motivations" value={tbd(p.motivations)} />
                  <KVInline label="Preferred channel" value={tbd(p.channel)} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {/* GTM */}
      <Section icon={Rocket} title="Go-to-market strategy">
        <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          <KV label="Positioning" value={tbd(state.positioning)} />
          <KV label="Sales motion" value={tbd(state.salesMotion)} />
          <KV label="Acquisition channels" value={joinOrTbd(state.channels)} />
          <KV label="Pricing strategy" value={tbd(state.pricingStrategy)} />
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
            Suggested messaging angles
          </p>
          <ul className="space-y-1.5">
            {messagingAngles.map((a) => (
              <li key={a} className="flex items-start gap-2 text-sm text-text-secondary">
                <MessageSquareQuote size={14} className="mt-0.5 shrink-0 text-brand" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Risks */}
      <Section icon={AlertTriangle} title="Key risks">
        <p className="text-sm leading-relaxed text-text-secondary">
          {state.risks.trim() !== ""
            ? state.risks.trim()
            : "No risks captured. Validate: buyer access, sales-cycle length, competitive displacement cost, and whether the pain is a top-3 priority for the buyer this year."}
        </p>
      </Section>

      {/* 90-day plan */}
      <Section icon={CalendarCheck} title="Next 90-day action plan">
        <div className="grid gap-4 sm:grid-cols-3">
          {plan.map((phase) => (
            <div key={phase.title} className="rounded-xl border border-gray-200 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                {phase.window}
              </p>
              <p className="mt-0.5 font-semibold text-text-primary">{phase.title}</p>
              <ul className="mt-2 space-y-1.5">
                {phase.actions.map((action) => (
                  <li key={action} className="text-xs leading-relaxed text-text-secondary">
                    • {action}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Guidance: find + discovery */}
      <div className="grid gap-6 sm:grid-cols-2">
        <Section icon={Search} title="Where to find them">
          <ul className="space-y-1.5">
            {FIND_COMPANIES.map((f) => (
              <li key={f} className="text-sm leading-relaxed text-text-secondary">
                • {f}
              </li>
            ))}
          </ul>
        </Section>
        <Section icon={MessageSquareQuote} title="Discovery questions to ask">
          <ul className="space-y-1.5">
            {DISCOVERY_QUESTIONS.map((q) => (
              <li key={q} className="text-sm leading-relaxed text-text-secondary">
                • {q}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Open questions */}
      <Section icon={ClipboardList} title="Open questions to validate">
        <ul className="space-y-1.5">
          {openQuestions.map((q) => (
            <li key={q} className="text-sm leading-relaxed text-text-secondary">
              • {q}
            </li>
          ))}
        </ul>
      </Section>

      <footer className="mt-6 flex flex-col items-center gap-2 border-t border-gray-100 pt-4 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-coldbirds.png" alt="coldBirds" className="h-5 w-auto opacity-80" />
        <p className="text-[11px] text-text-muted">
          Generated with the coldBirds ICP Finder — coldbirds.com/tools/icp-finder. Estimates are
          derived from your inputs and should be validated with real customer conversations.
        </p>
      </footer>
    </div>
  );
}

/* ── Local presentational helpers ─────────────────────────── */

function Section({
  icon: Icon,
  title,
  children,
}: {
  readonly icon: React.ComponentType<{ size?: number; className?: string }>;
  readonly title: string;
  readonly children: React.ReactNode;
}): React.JSX.Element {
  return (
    <section className="mb-7 last:mb-0">
      <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-text-primary">
        <Icon size={16} className="text-brand" />
        {title}
      </h3>
      {children}
    </section>
  );
}

function KV({ label, value }: { readonly label: string; readonly value: string }): React.JSX.Element {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wide text-text-muted">{label}</p>
      <p className="text-sm text-text-primary">{value}</p>
    </div>
  );
}

function KVInline({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string;
}): React.JSX.Element {
  return (
    <p className="text-text-secondary">
      <span className="font-semibold text-text-primary">{label}:</span> {value}
    </p>
  );
}

function Empty({ children }: { readonly children: React.ReactNode }): React.JSX.Element {
  return (
    <p className="rounded-lg border border-dashed border-gray-200 p-4 text-sm text-text-muted">
      {children}
    </p>
  );
}

/* ── Local derivations (deterministic) ────────────────────── */

function buildMessagingAngles(state: IcpState): string[] {
  const top = rankSegments(namedSegments(state.segments))[0];
  const seg = top ? top.name : "your best-fit segment";
  const angles: string[] = [];
  if (state.outcome.trim() !== "") angles.push(`Lead with the outcome: "${state.outcome.trim()}".`);
  if (state.differentiator.trim() !== "")
    angles.push(`Differentiate on: ${state.differentiator.trim()}.`);
  angles.push(
    state.costOfInaction.trim() !== ""
      ? `Quantify the cost of inaction: ${state.costOfInaction.trim()}.`
      : `Anchor the pitch on the cost of inaction for ${seg}.`,
  );
  return angles;
}

function buildOpenQuestions(state: IcpState): string[] {
  const questions: string[] = [];
  if (namedSegments(state.segments).length < 2)
    questions.push("Add more candidate segments to compare the top pick against alternatives.");
  if (state.revenue.trim() === "")
    questions.push("Confirm the revenue band of your best-fit accounts.");
  if (state.budget.trim() === "")
    questions.push("Validate the budget available for this problem.");
  if (state.triggers.length === 0)
    questions.push("Identify the buying triggers that signal a segment is ready to buy.");
  if (state.personas.length === 0)
    questions.push("Interview each key stakeholder to build data-backed personas.");
  questions.push("Test the ICP with real outreach and refine it from reply and meeting data.");
  return questions;
}
