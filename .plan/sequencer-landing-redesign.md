# Sequencer Landing Page Redesign — Plan

> **Created**: 2026-06-29 · **Updated**: 2026-06-29 (grounded in the real `../sequence` product; single-plan pricing; pre-launch positioning; **component-per-file architecture mirroring `/infra`**; outcome-led copy 🎯)
> **Status**: Planning (awaiting go-ahead to implement)
> **Goal**: Replace the empty home page (`/`) with a new landing page that sells **coldBirds sequence** — the real, shipped cold-email **sequencer** in `../sequence` — modelled on the Instantly + Smartlead playbook. Preserve the old email-infrastructure landing untouched at **`/infra`**.

---

## 1. Locked Product Decisions

| # | Decision | Choice |
|---|---|---|
| 1 | **Product the page sells** | The real, shipped sequencer in `../sequence`: connect mailboxes → import contacts → build multi-step sequences → send safely → detect replies (unibox) → track & report. AI-assisted and API/MCP-first. |
| 2 | **Routing** | New landing on home `/`. The old infra landing now lives at **`/infra`** (clean URL) — leave it **untouched**. |
| 3 | **Brand / visual** | Keep the **coldBirds** brand. Bold, modern redesign — darker, gradient, AI-forward (Instantly/Smartlead-inspired), evolving the existing blue/Poppins system, not replacing it. |
| 4 | **Feature pillars (all REAL, see §2)** | Sequences · AI (Bird assistant + AI sequence/copy gen) · Safe sending engine · Deliverability & warmup · Unibox (reply detection) · Contacts & list hygiene · Analytics & reporting · API/Webhooks/MCP. **Moat:** powered by coldBirds isolated infrastructure. **Not featured:** lead database/finder, dialer/multi-channel. |
| 5 | **Pricing** | **One plan. $20/month. Every feature included. 15-day free trial.** No tiers, no per-inbox fees. (This simplicity is itself a differentiator vs. Instantly/Smartlead tiered pricing.) |
| 6 | **Social proof** | **New SaaS — no customers yet.** Do NOT fabricate testimonials, logos, or "trusted by X" metrics. Use honest pre-launch trust instead (see §3.3). |
| 7 | **Primary CTA** | `Start 15-day free trial` (primary) + `Book a demo` (secondary), everywhere. |

### Architecture principle (applies to the whole build) 🧱
**Mirror `src/app/infra/page.tsx`:** the page is a *thin composition root* and **every section is its own component file**, built to **SOLID · KISS · YAGNI** (see §6). Routing is now clean — the old `/sequencer` route was renamed to **`/infra`**, so `/` is free for the new sequencer landing.

---

## 2. Product Reality — What `../sequence` Actually Ships

> Source of truth: `../sequence` `README.md`, `MEMORY.md`, `AGENTS.md`, `.plan/*.md`, and `0.content/cold-email-problems-content-strategy.csv`. The app is feature-complete and battle-tested (330+ test suites). **All landing copy must map to a real capability below — no invented features.**

| Pillar | Real capabilities (verbatim from the codebase) |
|---|---|
| **A. Sequences** | Multi-step (Step 1 → wait N → Step 2…), per-step subject/body; **A/B variants**; **business-day-aware delays** with calendar preview (a "3-day delay" = 3 business days, not 72h); conditions; **timezone-aware scheduling** (prospect-local, stored UTC); variable/personalization system + conditional logic + enrichment hooks; **spam-trigger content analysis** pre-launch; data-driven delay suggestions; inline saved-HTML signature via `{{ mailbox_signature }}`; **dynamic list sync** (rolling auto-enrollment of newly-added leads). |
| **B. AI** | **"Bird"** in-app AI assistant (chat to run the product; read+act via MCP bridge); **AI sequence generation** (website research → full sequence); **AI copy improvement/rewrite**; AI reply drafting; **MCP server** (`@coldbirds/mcp-server`, 40 tools) + REST API ⇒ **AI-agent-ready / bring-your-own-agent**. |
| **C. Safe sending engine** | Per-mailbox daily/hourly caps (`dailyLimit` is per-mailbox × mailbox count); sending windows + weekend/holiday skipping; **global per-mailbox queue** (many campaigns share one safe cap); **idempotent send jobs** (resume exactly where interrupted); dynamic per-mailbox velocity throttling (back off degrading mailboxes); intelligent contact→mailbox distribution/rebalancing; sending gates + limit-v2 enforcement. |
| **D. Deliverability + Unibox** | **Real-time reply detection** (15-min IMAP scans) → **auto-pause** on reply; **thread-based matching** (`In-Reply-To`) catches replies from forwarded/other addresses; per-campaign domain suppression on positive reply; **Gmail-style Unibox** (Inbox · Replies · Auto-replies · Bounces · Spam · All); classifier `REPLY/AUTO_REPLY/BOUNCE/SPAM_COMPLAINT/UNKNOWN`; mailbox health (SMTP/IMAP/DNS) with auto status flips; **one-click list-unsubscribe** + branded unsubscribe pages; **global bounce suppression** across all mailboxes; soft-bounce auto-pause after 3. |
| **E. Warmup** | 3-tier adaptive warmup engine; per-mailbox & per-label **warmup analytics** (real inbox-vs-spam placement, not just "delivered"); anti-fingerprinting/randomized patterns; warmup alerts. |
| **F. Contacts & list hygiene** | CSV + API import, custom fields; **pre-import validation** (filters invalid/duplicate/role-based/catch-all); **global dedupe** across sequences/team; **permanent suppression lists** (persist across campaigns + team members); continuous hygiene (bounce-based suppression, re-validation). |
| **G. Tracking, analytics & reporting** | Opens/clicks/replies/bounces (opt-in per sequence); **MPP-aware analytics** (flags Apple-proxied opens vs. real humans); custom tracking domains (clean URLs); per-sequence & per-mailbox deliverability + engagement reports; contact-list analytics; campaign runway estimate. |
| **H. Platform & integrations** | REST API v1 (OpenAPI at `/api/docs`); webhooks (typed events); MCP server; connect **GSuite OAuth / M365 OAuth / SMTP**; import mailboxes from **coldBirds** infra via API; multi-tenant per-user isolation; internal admin panel; onboarding + activation/Hall-of-Fame gamification (delight, not a landing pillar). |
| **MOAT. Infrastructure** | **Powered by coldBirds** (sister project `../app`): isolated infra — 1 workspace · 1 domain · **1 dedicated IP per 3 mailboxes**, auto-DNS, health checks. Bring your own mailboxes **or** run on coldBirds' isolated infra. Most sequencers run on shared pools. |

**Mailbox providers (legit logos we CAN show):** Google Workspace, Microsoft 365, generic SMTP.

---

## 3. Reference Analysis & Positioning

### 3.1 The "sequencer" category playbook (instantly.ai + smartlead.ai)
- **Outcome-first hero** ("Find Clients", "AI Outbound — close more deals"), not feature-first.
- **AI + automation** as the modern hook (AI agents, "GTM engineers on autopilot").
- **Deliverability + warmup** as the trust spine; **unified inbox** to run the revenue cycle.
- **Scale** language ("unlimited mailboxes", "send at scale").
- **Branded feature pillars** with product screenshots + anchored tab nav; **FAQ**; free-trial-led CTA.
- ⚠️ Both lean on **heavy metric-driven testimonials + enterprise logos**. **We deliberately DO NOT copy this** — we're pre-launch (decision #6).

**Section template we adapt:** `Hero → providers/trust strip → alternating feature pillars (headline + 2–3 sub-benefits + real screenshot) → how it works → differentiator → pricing (single plan) → FAQ → final CTA`.

### 3.2 Design language to borrow
Dark/deep gradient backgrounds with glows; **real product screenshots** anchoring each pillar; glassy cards, soft borders, big bold display headings; muted provider logo strip.

### 3.3 Pre-launch trust (replaces testimonials)
No customers yet, so build trust honestly:
- **"Built by the team behind coldBirds infrastructure."** (real credibility — the deliverability people.)
- **Founder note / "why we built this"** short section.
- **Transparency**: open API + public OpenAPI docs + MCP manifest = "no lock-in, inspect everything."
- **Security/architecture** signals: per-user isolation, idempotent sending, audited admin actions.
- **Risk reversal**: 15-day free trial, no credit card, cancel anytime, your mailboxes/data stay yours.
- **Early-adopter framing**: "Be among the first" (optional founding-user perk — confirm).
- Provider logos (Google Workspace / M365 / SMTP) — legitimate, not implied endorsements.

### 3.4 Hero directions (pick at build; default = A)
- **A — Outcome + moat (recommended):** H1 *"Cold email that lands - and replies you'll actually see."* Sub: *"Build multi-step sequences, send safely from your own mailboxes, and catch every reply in one inbox. Powered by coldBirds' isolated infrastructure."*
- **B — AI-forward:** H1 *"Your AI runs the outreach. You close the deals."* Sub: *"Bird builds, sends, and triages your sequences — on infrastructure built for deliverability."*
- **C — Simplicity/price:** H1 *"Every cold-email feature. One plan. $20/month."*

**Hero micro-copy (honest):** "15-day free trial · No credit card · Connect Google, Microsoft 365 or SMTP."
**CTA pair:** primary `Start free trial` → sequencer app signup (confirm URL, default `https://sequencer.coldbirds.com/signup`); secondary `Book a demo` → `cal.com/elitale/coldbirds`.

---

## 4. Information Architecture — Section Blueprint

Order top → bottom for `/`. Each pillar = headline + 2–3 sub-benefits + **real screenshot**, alternating side. The **🎯 You'll achieve** column is the human-happy outcome we lead with in copy — it ships as **data** on each section (an `outcome` field), not an afterthought.

| # | Section | 🎯 You'll achieve (the happy moment) | Maps §2 | Ref |
|---|---|---|---|---|
| 0 | 🧭 **Navbar** (dark) | "I can find anything in one glance" | — | both |
| 1 | 🚀 **Hero** — outcome promise, dual CTA, product visual, honest micro-copy | "Whoa — this is *exactly* what I need" | §3.4 | both |
| 2 | 🤝 **Provider / trust strip** — Google Workspace · Microsoft 365 · SMTP + "built by the coldBirds infra team" | "I can use the mailboxes I already own" | H, §3.3 | logo bar |
| 3 | 🎉 **Build & launch sequences** — multi-step, A/B, business-day delays, timezone-correct, personalization | "I launched a real campaign in minutes" | A | Smartlead "Scale outreach" |
| 4 | ✨ **AI that does the work (Bird)** — AI sequence gen, copy rewrite, reply drafting, MCP/agent-ready | "My AI already wrote the sequence for me" | B | Smartlead "GTM on autopilot" |
| 5 | 😌 **Send safely at scale** — per-mailbox caps, idempotent jobs, smart throttling, contact→mailbox distribution | "I can finally sleep — my mailboxes won't burn" | C | category |
| 6 | 📬 **Land in the inbox** *(MOAT)* — warmup analytics, health monitoring + coldBirds isolated infra (1 IP : 3 mailboxes) | "I hit the primary inbox, not spam" | E + MOAT | Smartlead "Deliverability engine" |
| 7 | 🙌 **One inbox for every reply (Unibox)** — real-time 15-min reply detection, thread-based matching, auto-pause, folders | "I never miss a hot reply again" | D | Smartlead "Master Inbox" |
| 8 | 🧼 **Clean lists, protected reputation** — pre-import validation, global dedupe, permanent suppression, bounce/unsub | "I only ever email real people" | F | category |
| 9 | 🔍 **Know what's working** — MPP-aware opens, per-sequence/per-mailbox reports, custom tracking domains | "I finally see the real numbers" | G | Instantly "Optimized for Revenue" |
| 10 | 🧩 **Built for builders** — REST API, webhooks, public OpenAPI, MCP server, no lock-in | "I can plug it into anything — or let my agent run it" | H | Instantly "Connect Your Tools" |
| 11 | 🪄 **How it works** — connect → import → build (or let Bird) → send & track replies | "Zero to first campaign — today" | A–D | both |
| 12 | 🏆 **Why coldBirds sequence** — differentiator table vs. a typical sequencer | "Now I get why this one's different" | §3 + MOAT | unique |
| 13 | 💙 **Pre-launch trust** — built-by-coldBirds, founder note, transparency/security, risk reversal | "These people clearly know deliverability" | §3.3 | (NOT a testimonial wall) |
| 14 | 💚 **Pricing** — single card: $20/mo, all features, 15-day free trial, no credit card | "Everything's included — no nasty surprises" | §1.5 | both |
| 15 | ✅ **FAQ** — deliverability, "do I bring mailboxes?", trial/billing, lock-in, data ownership | "My last doubt — answered" | §2 | Smartlead FAQ |
| 16 | 🎁 **Final CTA** — start free trial + book demo | "I'm starting free, right now" | §3.4 | both |
| 17 | 🗺️ **Footer** (dark) | "Everything I need, one click away" | — | both |

> Pillars 3–10 are thin section files that all render the shared `FeaturePillar` (alternating layout) — see §6. Differentiator, pricing, FAQ are bespoke. **Every pillar carries its 🎯 outcome line as data** in `home-content.ts`.

---

## 5. Visual & Design System Direction

Evolve existing tokens in `globals.css` — **add, don't replace** (old `/infra` page must render identically).

- **Dark surfaces:** navy `#0b1e3d` (existing `--color-brand-navy`) → deeper `#081325`/`#0a1a30`.
- **Accents:** brand `#307CAE` + `#4293c9` for gradients/glows; success `#22c55e` for "landed/positive".
- **Gradients & glow:** blue→cyan hero gradient; radial glow blobs behind hero + pillar visuals.
- **Glass cards:** `bg-white/5 backdrop-blur border border-white/10` on dark.
- **New additive utilities:** `.bg-gradient-hero`, `.glow-blue`, `.glass-card`, `.text-gradient-brand`. Reuse existing `.reveal*`, `.hover-lift`, `.animate-float`, `.animate-cta-pulse`.
- **Type:** keep **Poppins**; larger fluid display headings (`clamp()`).
- Mobile-first; alternate light/dark sections; test 375 / 768 / 1024 / 1440 / 1920.

---

## 6. Component & File Architecture — SOLID · KISS · YAGNI

Mirror `src/app/infra/page.tsx`: a **thin composition root** + **one file per section**. Same primitives (`Section`, `Container`, `SectionHeading`), same `ICON_MAP` trick for config-held icons, same "keep single-use markup inline" restraint. **No file does two jobs.**

### 6.1 Hard isolation rule (preserve the old landing)
**Do NOT modify:** `src/app/infra/page.tsx`, `src/components/sections/**`, `src/config/content.ts`. All new work lands in new files so `/infra` keeps rendering byte-for-byte.

### 6.2 Composition root (`src/app/page.tsx`) — order only, nothing else
```tsx
export default function Home(): React.JSX.Element {
  return (
    <>
      <Navbar theme="dark" />
      <ScrollRevealProvider>
        <main>
          <HomeHero />              {/* 🚀 hook */}
          <ProviderStrip />         {/* 🤝 connect what you own */}
          <SequencesSection />      {/* 🎉 launch in minutes */}
          <AiSection />             {/* ✨ AI does the work */}
          <SafeSendingSection />    {/* 😌 send without fear */}
          <DeliverabilitySection /> {/* 📬 land in the inbox */}
          <UniboxSection />         {/* 🙌 catch every reply */}
          <ListHygieneSection />    {/* 🧼 protect your name */}
          <AnalyticsSection />      {/* 🔍 see the truth */}
          <DevPlatformSection />    {/* 🧩 plug in anything */}
          <HowItWorksSection />     {/* 🪄 zero → first send */}
          <DifferentiatorSection /> {/* 🏆 why us */}
          <TrustSection />          {/* 💙 safe to try */}
          <PricingSection />        {/* 💚 $20, all-in */}
          <FaqSection />            {/* ✅ doubts gone */}
          <FinalCtaSection />       {/* 🎁 start free */}
        </main>
      </ScrollRevealProvider>
      <Footer theme="dark" />
    </>
  );
}
```

### 6.3 How each principle is applied (concretely)
| Principle | Concrete rule in this build |
|---|---|
| **S** — Single Responsibility | Page = order only. Each section file owns ONE section. Copy/data/icons live OUTSIDE the JSX (config + `icon-map.ts`). |
| **O** — Open/Closed | Add a pillar by appending to `HOME_PILLARS` + dropping a thin section file — never edit a working section. |
| **L** — Liskov | Every pillar renders through the same `FeaturePillarData` contract → fully interchangeable. |
| **I** — Interface Segregation | Minimal props: `FeaturePillar`, `PricingPlan`, `FaqItem` each expose only what their consumer needs. |
| **D** — Dependency Inversion | Sections depend on `home-content.ts` data + an `iconName→component` map abstraction, not hardcoded strings or icon imports inside data. |
| **KISS** | Reuse `Section`/`Container`/`SectionHeading`. No tabs/carousel framework unless a section truly needs it. |
| **YAGNI** | Extract a component ONLY at 2+ consumers (§6.4 `shared/`). Single-use markup (hero stat row, footer columns, FAQ accordion item) stays inline. |

### 6.4 File tree (granular — every section its own file)
```
src/
  app/page.tsx                 # composition root (§6.2) + export const metadata
  types/home.ts                # FeaturePillarData · FaqItem · PricingPlan · ProviderLogo · DiffRow · OutcomeIconName
  config/home-content.ts       # HOME_PILLARS[] · FAQ_ITEMS[] · PRICING_PLAN · PROVIDERS[] · DIFF_ROWS[] · HERO/TRUST/FINAL copy
  components/home/
    HomeHero.tsx
    ProviderStrip.tsx
    SequencesSection.tsx       # ← each = ~10-line wrapper: import data + <FeaturePillar … />
    AiSection.tsx
    SafeSendingSection.tsx
    DeliverabilitySection.tsx
    UniboxSection.tsx
    ListHygieneSection.tsx
    AnalyticsSection.tsx
    DevPlatformSection.tsx
    HowItWorksSection.tsx
    DifferentiatorSection.tsx
    TrustSection.tsx
    PricingSection.tsx
    FaqSection.tsx
    FinalCtaSection.tsx
    shared/                    # reusable building blocks — 2+ consumers (YAGNI-justified)
      FeaturePillar.tsx        # alternating headline + sub-benefits + screenshot (the 8 pillars)
      OutcomeBadge.tsx         # the "✨ What you achieve" 🎯 pill (every pillar + final CTA)
      ScreenshotFrame.tsx      # glass/glow frame around every screenshot (hero + 8 pillars)
      CheckItem.tsx            # ✓ row (pricing list, hygiene bullets, FAQ answers)
      icon-map.ts              # OUTCOME_ICON_MAP: iconName → lucide component (keeps icons out of data)
```

### 6.5 Data vs. inline (DRY applied judgmentally)
- **In `home-content.ts` (shared, mapped):** pillar array, FAQ items, pricing plan, providers, differentiator rows. Each `HOME_PILLARS` entry = `{ id, eyebrow, title, subBenefits[], outcome, iconName, screenshot, side }` — the human-happy 🎯 `outcome` line is **first-class data**.
- **Inline in the section file (single-use shape):** hero headline composition, trust-section founder note, footer columns. Not promoted to config — KISS/YAGNI.
- **Icons:** config stores `iconName` strings; `icon-map.ts` resolves to components (icons are UI deps and must not live in data — matches the repo's existing `ICON_MAP` convention).

### 6.6 Routing, runtime, CTA
- `/` = new page; `/infra` unchanged. `export const metadata` on `page.tsx` (sequencer SEO/OG); read root `layout.tsx` before touching shared metadata.
- Default **server components**; `"use client"` only where needed (FAQ accordion, mobile nav, any pillar tab). Wrap with existing `ScrollRevealProvider`.
- `Navbar`/`Footer` gain `theme?: "light" | "dark"` (default `"light"` so `/infra` is untouched).
- Add the 15-day-trial signup URL to `config/site.ts` `CTA_LINKS` (confirm domain).

### 6.7 Deliberately NOT extracted (KISS / YAGNI calls)
- **8 thin section wrappers kept** (not collapsed into one mapped `<PillarsSection>`) — chosen for parity with `/infra` (named sections in the composition root) + per-section anchor id / background / screenshot side. Tradeoff: a little wrapper boilerplate, bought back in readability.
- **No `PillarBenefit` file** — the icon+text row lives inside `FeaturePillar` (single consumer).
- **No design-token "theme" abstraction** — Tailwind utilities + a few additive CSS vars are enough (§5).

---

## 7. Asset Dependencies — capture REAL screenshots

The `../sequence` app is live and feature-complete → use **real screenshots**, not mocks. Capture from these app surfaces:

| Pillar | Capture from `../sequence` |
|---|---|
| Sequences | Sequence builder (steps/delays/variants), calendar preview |
| AI (Bird) | Bird chat panel; AI sequence-generation flow |
| Safe sending | Campaign settings (per-mailbox limits), runway estimate |
| Deliverability/Warmup | Warmup analytics, label-warmup, mailbox health badges |
| Unibox | Unibox UI (folder list + thread) |
| List hygiene | Contact import validation, suppression list |
| Analytics | Per-sequence/per-mailbox report, contact-list analytics |
| Dev platform | `/api/docs` (Scalar) screenshot |

**Interim:** reuse `src/assets/dashboard/*` (warmup/health shots already in the landing repo) as placeholders. **Action:** request a fresh screenshot pass from the live app before launch. Provider logos (Google Workspace / M365 / SMTP) needed.

---

## 8. Quality Gates (after each section)
1. `npx tsc --noEmit` — zero errors.
2. `npm run lint` — zero warnings (no-unused-vars is error-level).
3. Visual diff at 375 / 768 / 1024 / 1440 / 1920.
4. A11y: semantic landmarks, alt text, focus states, contrast on dark sections.
5. `npm test` — confirm/setup Jest+RTL; co-locate `*.test.tsx`. (House rules mandate TDD.)

---

## 9. Phased Execution Plan
- [ ] **Phase 0 — Foundations:** confirm Jest+RTL; add additive design tokens/utilities; add `theme` prop to `Navbar`/`Footer` + dark `Button` variant; create `types/home.ts` + `config/home-content.ts` skeleton; add trial `CTA_LINKS`.
- [ ] **Phase 1 — Hero + trust strip:** `HomeHero` (dual CTA, honest micro-copy, product visual) + `ProviderStrip`; rewrite `page.tsx` shell + metadata.
- [ ] **Phase 2 — Feature pillars:** first the shared building blocks (`FeaturePillar`, `OutcomeBadge`, `ScreenshotFrame`, `CheckItem`, `icon-map.ts`), then the 8 thin section files (Sequences, AI, Safe sending, Deliverability [moat], Unibox, List hygiene, Analytics, Dev platform) — each carrying its 🎯 outcome line.
- [ ] **Phase 3 — Conversion & trust:** How it works, Differentiator table, **Pre-launch Trust** section, **single-plan Pricing**, FAQ, Final CTA.
- [ ] **Phase 4 — Polish:** responsive + a11y pass, reveal animations, image optimization/lazy-load, tests, final gate sweep; update `MEMORY.md`/`AGENT.md`.

---

## 10. Open Questions / Risks
1. **Screenshots** — schedule a capture pass from the live `../sequence` app (biggest dependency).
2. **Trial/signup URL** — confirm sequencer app signup link + that the 15-day trial requires no credit card.
3. **Founding-user perk** — do we offer an early-adopter incentive in the Trust section?
4. **White-label** — requested earlier but **not found** in `../sequence`. Treat as roadmap; omit from launch unless confirmed shipped.
5. **Provider logos** — confirm we can display Google Workspace / Microsoft 365 marks (brand-guideline compliant).
6. **Routing** — ✅ resolved: the old infra landing already moved to `/infra`; `/` is free for the new sequencer landing.
7. **Team / RBAC model** — Carlos, Sarah, Jessica & Emma reject a single-seat product. Add roles (admin / team-lead / operator / viewer) + per-client scoped dashboards, and can the page promise it (shipped vs. "at launch")? See §12.
8. **Security & compliance artifacts** — Emma & Lena gate on SOC2 status, DPA, SSO/SAML, MFA, encryption, data residency, subprocessor list. Publish a `/security` page + DPA now? SOC2 timeline? See §12.
9. **Stack integrations vs. "replaces Outreach"** — the in-house SaaS cluster (Sarah, Jessica, Priya) reads the sequencer as an Outreach competitor with no integration. Decide positioning (augments vs. replaces) + whether to ship/roadmap native Salesforce/HubSpot/Outreach/Salesloft sync. See §12.
10. **Scale / platform pricing door** — Marcus, Carlos & Sofia find a single flat $20 plan reads "SMB-only" (and "suspiciously cheap" to Mike). Add a "Running 1,000+ mailboxes? Talk to us" / platform-volume path without breaking the one-simple-price story? See §12.
11. **White-label / reseller** — David's entire model; currently roadmap (item 4 above). Decide master-sub accounts + wholesale pricing + channel-conflict promise. See §12.
12. **International billing / residency** — Lena needs EUR/£ + VAT invoices and an EU data region / EU IP routing. In or out for launch? See §12.

## 11. Out of Scope
- Lead database/finder, dialer/multi-channel, CRM/pipeline sections.
- Fabricated testimonials, customer logos, or "trusted by X" metrics (decision #6).
- Touching `/infra`, existing `src/components/sections/**`, or `src/config/content.ts`.
- Blog, tools, legal pages.

---

## 12. Buyer-Panel Validation (11 personas) — Verdict & Required Revisions

> Ran the full coldBirds buyer panel (`.github/agents/buyer*`) against this plan on 2026-06-29. Each persona gave a buy / no-buy verdict + requested changes. **Panel average ≈ 4.3/10 · Trial intent: 8/11 · Paid intent: 2/11.**

### 12.1 Scoreboard
| Persona (scale) | Verdict | Trial | Pay $20 | Score | #1 blocker |
|---|---|---|---|---|---|
| **Mike** — core ICP agency (320) | Conditional | ✅ | ✅¹ | 7 | "Too cheap to trust" + no proof |
| **Raj** — solo operator (25) | Conditional | ✅ | ✅¹ | 7 | Jargon-dense; DNS fear; pre-launch risk |
| **Sofia** — dev / embed (500+) | Conditional | ✅ | ❌ | 6 | No rate limits/sandbox/status/SDK; no platform pricing |
| **Carlos** — mega-agency (1,200) | No-buy | ✅ | ❌ | 4 | No team/RBAC; unknown fair-use ceiling |
| **Priya** — rev-ops (100) | No-buy | ✅ | ❌ | 4 | No native Salesforce/Outreach; CRM out-of-scope |
| **Lena** — EU agency (150) | No-buy | ✅ | ❌ | 4 | No DPA/residency; USD-only |
| **David** — white-label (800) | No-buy | ✅ | ❌ | 3 | No white-label/master-sub; brand leakage |
| **Marcus** — high-volume (5,200) | No-buy | ✅ | ❌ | 3 | No SLA / scale proof / enterprise tier |
| **Sarah** — enterprise SDR (150) | No-buy | ❌ | ❌ | 3 | No Outreach/SF integ; no SSO/SOC2; no team view |
| **Jessica** — VP Sales (80) | No-buy | ❌ | ❌ | 3 | Replaces (not augments) Outreach; no ROI number |
| **Emma** — compliance (60) | No-buy | ❌ | ❌ | 3 | No `/security` page; no SOC2/DPA/SSO |

¹ Pay = yes **only if the 15-day trial proves** reply-detection + inbox-placement are real.

### 12.2 The strategic read
- **The page wins exactly who a $20 self-serve PLG product should win:** the agency-founder ICP (Mike), the solo operator (Raj), and the AI/dev builder (Sofia) all lean in, and **8/11 will start the free trial** — the trial mechanics (free, no card, BYO mailboxes) are the strongest asset.
- **It loses every team / enterprise / compliance / international / reseller buyer** — not on price, but on **missing rails**: no team roles, no security artifacts, no stack integrations, no scale signal, no i18n. These are **product decisions, not copy fixes** (§12.5 + §10 items 7–12).
- **The single biggest conversion risk is trust, not interest:** the same flat $20 that delights Raj makes Mike, Carlos & Marcus suspicious ("what's the catch / where's the ceiling?"). Pre-launch placeholder screenshots compound it.
- **Recommendation:** commit the page to the **self-serve SMB-agency / solo / AI-builder ICP it already converts** (P0), then make a deliberate call on chasing enterprise/compliance/reseller/international (P1/P2). Speaking to all 11 on one page dilutes what's working.

### 12.3 P0 — do now (protects the buyers already leaning in)
| # | Change | Section | Unlocks |
|---|---|---|---|
| 1 | **Kill the "too-cheap" suspicion:** on the pricing card + FAQ state plain-number sending limits / fair-use + one honest "why it's $20" line | §4 #14, FAQ | Mike, Carlos, Marcus, Raj, Sofia |
| 2 | **"Zero DNS, zero setup" headline:** pull the 1-IP:3-mailbox moat up to hero/trust strip — "we provision the IP + DNS; you never touch SPF/DKIM/DMARC" | Hero, §2 strip | Raj, Sarah, Jessica |
| 3 | **Beef up pre-launch trust:** founding-user price-lock ($20 forever), live "inspect everything" OpenAPI/MCP links, a "who's behind this / longevity" line, **real** screenshots, risk-reversal on the pricing card | §13 Trust, §14 | Mike, Raj, Emma, Sofia |
| 4 | **Human-first copy on Safe-sending:** lead with "sleep at night — your mailboxes won't burn", bury "idempotent jobs / per-mailbox queue" | §4 #5 | Raj + all non-technical |
| 5 | **"Switching from Instantly / Smartlead" section:** concrete import path (sequences, mailboxes, suppression via API) | new pillar / FAQ | Mike, Carlos |
| 6 | **Developer proof + `/developers` nav link:** curl example, rate limits, webhook event list (incl. `mailbox.health.degraded`), SDK, sandbox, status page, versioning, data-portability FAQ | §4 #10, navbar | Sofia, Priya, Marcus |

### 12.4 P1 — unlocks whole segments (needs a product/roadmap call)
| # | Change | Unlocks |
|---|---|---|
| 7 | **"Works with your stack" section** + clear *augments-vs-replaces* positioning; roadmap native Outreach/Salesloft/Salesforce/HubSpot; move CRM out of "Out of Scope" | Sarah, Jessica, Priya |
| 8 | **`/security` + Trust page:** SOC2 status/roadmap, DPA download, AES-256/TLS1.3, data residency, subprocessor list, SSO/SAML, MFA, RBAC, retention, breach SLA, exit/portability | Emma, Lena, Sarah, Jessica |
| 9 | **Team / RBAC story:** admin / team-lead / operator / viewer + per-client scoped dashboards (even "at launch") | Carlos, Sarah, Jessica, Emma |
| 10 | **Deliverability ROI calculator** + CRO-outcome language ("X% more inbox = N more meetings/SDR/mo") + exportable leadership report + "for in-house SaaS teams" above-the-fold signal | Jessica, Sarah, Priya, Marcus |
| 11 | **Scale path:** "Running 1,000+ mailboxes? Talk to us" enterprise/platform band; quantify blast radius; publish safe-sending architecture + API rate limits | Marcus, Carlos, Sofia |

### 12.5 P2 — bigger product bets
| # | Change | Unlocks |
|---|---|---|
| 12 | **White-label / master-sub accounts** + wholesale pricing + channel-conflict ("we don't sell to your clients") + founding-reseller price-lock | David |
| 13 | **International:** EUR/£ billing + VAT-compliant invoices, EU data region / EU IP routing, multi-language warmup, EU support hours | Lena |

> **Consistency with locked decisions:** every trust addition above is an **honest artifact** (price-lock, live OpenAPI, security docs) — none reintroduces fabricated proof (decision #6). The only tension is decision #5 (one $20 plan): keep $20 as the self-serve headline, add a single **"Scale / Platform — talk to us"** contact door (a path, not a pricing maze) so the simplicity story survives while high-volume buyers see a ceiling-free route.
