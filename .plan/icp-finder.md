# Plan — ICP Finder Tool

A free, no-signup interactive tool that walks a B2B founder/marketer through a
guided **Ideal Customer Profile (ICP) discovery process** and lets them export the
finished profile as a PDF report. Lives under `/tools/icp-finder` alongside the
existing 20 cold-email tools. Framed generically (works for any B2B business) with
coldBirds positioned as the "now go reach them" outreach CTA — same pattern every
other tool uses.

## Locked product decisions (confirmed with user)

- **100% static — NO AI/LLM, no web-research API, no guardrails.** The pasted
  consultant ROLE/RULES/WORKFLOW is the *framework the static tool embodies*, not a
  live agent. Scoring/ranking is deterministic math on user-entered scores; the report
  is built from templated strings + the user's own inputs. **Never fabricate market
  stats** (spec rule 14) — only reflect user inputs + generic best-practice guidance,
  and label thin data as "To validate".
- **Slug**: `icp-finder` · **Category**: `analysis` · **Icon**: `Crosshair` (lucide).
- **Generic framing**, not cold-email specific. SEO: "ICP finder", "ideal customer
  profile template", "how to build an ICP", "ICP generator".
- **7-step guided wizard → consultant report**, mapping the 8-step workflow.
- **PDF export = browser print-to-PDF**, zero new dependencies. A dedicated
  `@media print` block isolates the report so navbar/footer/booking-popup/wizard
  chrome are hidden; only `#icp-report` prints.
- Reuse existing primitives: `ToolPageShell`, `Container`, `Button`, tool config +
  `tool-seo` metadata/JSON-LD, generic `/tools/og` image (auto from slug).

## Wizard steps (state captured) — maps the 8-step consultant workflow

| # | Step | Captures | Workflow step |
|---|------|----------|---------------|
| 0 | Business | name, product/service, pricing model, ACV, geography, current customers, main competitor, primary goal | 1 Understand the Business |
| 1 | Value | core problem, customer outcome, business impact, pain severity, cost of inaction, key differentiator | 2 Define the Value |
| 2 | Segments | list of candidate segment names (+ optional tags) | 3 Generate Candidate Markets |
| 3 | Score | per-segment 1–10 on **10 criteria** (Pain, Budget, Urgency, Market size, Accessibility, Product fit, Sales speed, Whitespace, Retention, Expansion) → /100, live ranking | 4 Score Each Segment |
| 4 | ICP details | firmographics (size, revenue, geo, budget, tech maturity), buying triggers (multi-select), decision-makers (multi-select), buying process, risks, expansion | 5 Build ICPs |
| 5 | Personas | 1–3 stakeholders: role, goals, KPIs, pains, objections, motivations, preferred channel | 6 Build Buyer Personas |
| 6 | GTM | positioning (templated+editable), acquisition channels (multi-select), pricing strategy, sales motion | 7 GTM Strategy |
| 7 | Report | full consultant deliverable + PDF | 8 Final Recommendation |

**Report sections** (Step 8 deliverable): Executive summary · Segment ranking matrix
(table, all 10 criteria + totals, sorted) · Top-3 ICPs ranked · Best ICP + rationale ·
Buyer personas · GTM strategy · Key risks · 90-day action plan (phased) · Open
questions/assumptions to validate · Confidence (High/Med/Low from data completeness).
Plus framework guidance: where to find companies, discovery questions, outreach channels.

Required to reach report: product/business name + core problem + ≥1 named segment.
Everything else optional; missing data → "To validate" + lower confidence.

## Derived logic (pure, unit-tested) — `icp-finder.logic.ts`

- Constants: `CRITERIA` (10), `SIGNAL_PRESETS`, `DECISION_MAKER_PRESETS`, `CHANNEL_PRESETS`.
- `segmentTotal(segment)` → sum of 10 criteria (0–100).
- `rankSegments(segments)` → sorted desc by total (stable).
- `topSegments(segments, n)` → top-N scorers.
- `scoreVerdict(total)` → strong (≥75) / moderate (55–74) / weak (<55) label+tone.
- `buildIcp(state)` → assembles primary ICP object from top segment + firmographics.
- `buildExecutiveSummary(state)` / `build90DayPlan(state)` / `computeConfidence(state)`
  → deterministic templated output from inputs (no fabricated data).

Types + pure fns live in `icp-finder.logic.ts` (no "use client"); imported by the
component, the report, and the test.

## Files

**Create**
- `.plan/icp-finder.md` (this file)
- `src/components/tools/icp-finder.logic.ts` — types, constants, pure fns, templates
- `src/components/tools/IcpFinder.tsx` — `"use client"` wizard state machine + step UIs
- `src/components/tools/IcpReport.tsx` — presentational printable report (`#icp-report`)
- `src/components/tools/IcpFinder.test.tsx` — logic unit tests + render/flow tests
- `src/app/tools/icp-finder/page.tsx` — server page (metadata + JSON-LD + shell)

**Edit**
- `src/config/tools.ts` — add `ToolDefinition`; add `icp-finder` to related lists of
  `lead-volume-capacity-planner` + `cold-email-roi-calculator` (reciprocal discovery)
- `src/app/globals.css` — `@media print` isolation rules + `.no-print` utility
- `src/app/tools/page.tsx` — count `20`→ `TOOLS.length` (badge + 2 SEO strings)
- `src/app/tools/og/route.tsx` — fallback count `20`→ `TOOLS.length`
- `public/sitemap.xml` — add `/tools/icp-finder` url
- `public/llms.txt` — add tool bullet; count `20`→`21` (2 places)

## PDF approach detail

```css
@media print {
  body * { visibility: hidden !important; }
  #icp-report, #icp-report * { visibility: visible !important; }
  #icp-report { position: absolute; left: 0; top: 0; width: 100%;
                -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .no-print { display: none !important; }
  @page { margin: 14mm; }
}
```

`Container`/`section` wrappers have no positioned ancestors → absolute report anchors
to the page top. Action buttons (Download / Start Over) sit **outside** `#icp-report`
so the body rule hides them in print. "Download PDF" calls `window.print()`.

## Quality gates

`npx tsc --noEmit` · `npx eslint src` (scoped — repo `next build` fails on pre-existing
`sections/**` errors) · `npx jest`. Visual check via dev server at 375/768/1440.
