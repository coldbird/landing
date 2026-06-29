# Landing Repositioning — Infra → Pure Sequencer

> **Created**: 2026-06-29 · **Status**: Planning (awaiting go-ahead)
> **Goal**: Strip the infrastructure-vendor framing from the home page and reposition coldBirds as a **pure sequencer**. Infra is not the product — it's a benefit ("we protect the mailboxes you bring"). Validated against all 11 buyer agents.
> **Constraint**: copy/data only. Edits live in `src/config/home-content.ts`, `src/app/page.tsx` metadata, and 2 components (`DevPlatformSection.tsx`, `ProviderStrip.tsx`). No layout rewrites. `/infra` untouched.

---

## 1. Problem
13 infra-vendor references read like we sell infrastructure, not a sequencer: hero eyebrow "Powered by coldBirds isolated infrastructure", "1 dedicated IP : 3 mailboxes" chips, a Trust section built on "deliverability people / isolated mailboxes / dedicated IPs", an "Infrastructure" differentiator row, IP/DNS provisioning copy in FAQ + pricing + metadata. Buyers compare us to infra vendors (a fight we lose) instead of to Instantly/Smartlead (a fight we win).

**Key nuance:** coldBirds is NOT a single infra vendor — the sequencer is provider-agnostic. Inside the product you connect mailboxes you own **or buy infrastructure from multiple providers** (Google, M365, Zoho, Proton, iCloud, Yahoo, Azure, SMTP). So we don't hide infra — we reframe it: "a sequencer that lets you buy & connect mailboxes from any provider, in one place" — not lock-in to one rented pool. That's a differentiator vs Instantly/Smartlead.

## 2. Buyer Panel Verdict (11 personas, sequencer pivot)
| Persona | Trial | Pay $20 | Score | Pivot read |
|---|---|---|---|---|
| Mike — core ICP agency (320) | ✅ | ✅ | 6.5 | Helps; cuts a fight we'd lose. Cut infra, keep deliverability reframed |
| Raj — solo (25) | ✅ | ✅ | 7.5 | Clearer. Cut jargon, keep "zero DNS" |
| Sofia — dev (500+) | ✅ | ✅¹ | 6.5 | Better fit; needs rate limits/sandbox/SDK/status |
| Carlos — mega-agency (1,200) | ✅ | ⚠️ | 5 | Needs RBAC + scale pricing |
| Marcus — high-volume (5,200) | ✅ | ❌ | 5 | Keep infra reframed as per-client isolation; needs SLA |
| Jessica — VP Sales (80) | ✅ | ✅ personal | 5 | Needs ROI + Outreach coexistence |
| Lena — EU (150) | ✅ | ❌ | 5 | Needs DPA/EU residency/EUR |
| Priya — rev-ops (100) | ✅ | ❌ | 4 | Needs CRM sync / augment story |
| Sarah — ent SDR (150) | ✅ | ❌ | 4 | "Don't fully delete infra — reframe"; needs SSO/SOC2 |
| Emma — compliance (60) | ❌ | ❌ | 3 | Needs /security, SOC2, DPA |
| David — white-label (800) | ❌ | ❌ | 2 | Out of ICP (needs reseller program) |

**Trial 9/11 · Pay 2.5/11 · avg ≈4.8.** Pivot raises the ICP it converts; enterprise/intl/compliance/reseller blocked on product, not copy.

**Cross-cutting consensus:** CUT infra-first hero; KEEP exactly one reframed infra line ("zero DNS"); LEAD with bring-your-own mailboxes; reframe warmup/isolation as *protecting their boxes*. Don't claim to be infra — claim to be the sequencer that respects it.

## 3. P0 Content Edits (do now — protects the converting ICP)

### Hero (`HERO_CONTENT`)
- eyebrow: "Powered by coldBirds isolated infrastructure" → **"The cold-email sequencer for agencies & operators"**
- subtitle: drop "We provision the dedicated IP and DNS…" → **"…catch every reply in one inbox. Bring mailboxes you own or buy them from any provider inside coldBirds — we handle the SPF/DKIM/DMARC so you never touch DNS."** (keep zero-DNS, multi-provider purchasing, drop dedicated-IP)
- chips: replace "1 dedicated IP : 3 mailboxes" → **"Buy or connect mailboxes from any provider"**; keep "15-minute reply detection" + "$20/mo — everything included"

### Provider strip (`PROVIDER_STRIP_CONTENT`)
- subtitle: drop "or run on coldBirds' isolated infrastructure" → **"Connect what you own or buy fresh — Google, M365, Zoho, Proton, iCloud, Yahoo, Azure or SMTP. One sequencer, every provider."**
- zeroDns: keep, drop "dedicated IP" → **"Zero DNS setup — we configure SPF, DKIM & DMARC for you."**
- expand provider logos to the full multi-provider set (assets already in `public/providers/`): google, m365, zoho, proton, icloud, yahoo, azure

### Deliverability pillar (id `deliverability`)
- eyebrow "Deliverability · the moat" → **"Deliverability"**; description drop "1 dedicated IP for every 3 mailboxes" → warmup + placement analytics; replace "Isolated infrastructure" subBenefit → **"Protects the mailboxes you bring"** (reputation, throttling) — Marcus/Sarah reframe, not delete

### How-it-works step 01
- drop "spin up coldBirds isolated mailboxes. We handle the dedicated IP" → **"Connect mailboxes you own or buy them from any provider (Google, M365, Zoho, Proton, SMTP…) — we configure SPF/DKIM/DMARC for you, no DNS work."**

### Differentiator (`DIFF_ROWS`)
- Replace "Infrastructure / 1 dedicated IP per 3 mailboxes" row → **"Mailboxes / Buy or connect from any provider (Google, M365, Zoho, Proton…) in one place" vs "Locked to one rented pool"**

### Trust section (`TRUST_CONTENT`) — biggest rewrite
- title "Built by the team behind coldBirds infrastructure" → **"Built by people who live and breathe deliverability"**; point 1 reframe "runs on same rails" → expertise; keep Inspect-everything, Isolation-by-design (→ "Your data, isolated"), Risk-free

### Pricing + FAQ + metadata
- Pricing feature "Powered by coldBirds isolated infrastructure" → **"Buy or connect mailboxes from any provider + deliverability monitoring"**
- FAQ: fold dedicated-IP answers into "connect or buy from any provider" + zero-DNS; keep reply-detection, lock-in, who's-behind
- metadata: "powered by coldBirds' isolated infrastructure" → **"the cold-email sequencer where you buy & connect mailboxes from any provider"**

### New P0 sections (high-demand, low-build)
1. **"vs Instantly & Smartlead"** mini-table (Mike, Carlos, Raj) — features + honest price
2. **"Switching is easy"** import line (CSV/API, run parallel) — already in FAQ, surface visually
3. **Unibox demo** GIF/30s — top ask (Mike, Raj)

## 4. P1 / P2 (roadmap signals, gated on product)
- **P1**: "Scale/Platform — talk to us" band (Carlos/Marcus); ROI calculator + "works with Outreach" (Jessica/Sarah/Priya); dev rate-limits/sandbox/SDK/status (Sofia); RBAC/team note.
- **P2**: `/security` + DPA/SOC2 (Emma/Lena/Sarah); EU residency + EUR billing (Lena); reseller program (David).

## 5. Out of scope
Touch `/infra`, `components/sections/**`, `config/content.ts`. No fabricated proof. No infra-vendor claims.
