# coldBirds — Buyer Agents Index

> **Last Updated**: 2026-03-28
> **Purpose**: Central directory for the 11 buyer agent personas used to evaluate coldBirds marketing assets, pricing, copy, and product positioning. Each persona simulates a distinct buyer segment with unique motivations, fears, skepticism triggers, and evaluation weightings.

---

## How to Use

1. **Single persona evaluation**: Say "Evaluate this as [Name]" or "Run buyer-[slug] on this copy."
2. **Multi-persona panel**: Say "Run the buyer panel on this" — uses the Recommended Minimum Panel (4 personas below).
3. **Full spectrum**: Say "Run all buyers on this" — all 11 personas evaluate sequentially.
4. **Segment-specific**: Say "Run agency buyers on this" — runs personas from a specific cluster.

Feed any marketing asset (landing page copy, pricing page, email sequence, ad copy, feature page) into the conversation with the activation phrase.

---

## All 11 Personas

| # | File | Name | Role | Company | Scale | Tech | Key Angle |
|---|------|------|------|---------|-------|------|-----------|
| 0 | `buyer.agent.md` | **Mike Delano** | Founder | Mid-size cold email agency | 320 mailboxes, $1.2M ARR | 5/10 | Core ICP — agency founder feeling operational ceiling |
| 1 | `buyer-mega-agency.agent.md` | **Carlos Vega** | Founder/CEO | "LeadStorm" — 30-person agency | 1,200+ mailboxes, $4M ARR | 6/10 | Scaling past ops capacity, volume pricing, multi-team coordination |
| 2 | `buyer-white-label.agent.md` | **David Kim** | Founder | "OutboundOS" — consultancy | 800 mailboxes, 25 agency clients | 6/10 | White-label, multi-tenancy, margin preservation, invisible branding |
| 3 | `buyer-high-volume.agent.md` | **Marcus Johnson** | COO | "BlastPath" — enterprise agency | 5,200+ mailboxes, $12M ARR | 7/10 | Enterprise SLA, blast-radius engineering, dedicated account team |
| 4 | `buyer-enterprise-sdr.agent.md` | **Sarah Chen** | Dir. of Sales Dev | "DataStack" — 200-person SaaS | 150 mailboxes, 25 SDRs | 4/10 | Non-technical, team dashboards, IT buy-in, Outreach integration |
| 5 | `buyer-vp-sales.agent.md` | **Jessica Martinez** | VP Sales | "GrowthSync" — Series B SaaS | 80 mailboxes, 12 SDRs | 2/10 | ROI story for CFO, "fix it and forget it," zero technical interest |
| 6 | `buyer-rev-ops.agent.md` | **Priya Singh** | Rev Ops Manager | "Nextera" — 150-person SaaS | 100 mailboxes, 15 SDRs/BDRs | 7/10 | CRM/Salesforce integration, data flow, sequencer ecosystem, API |
| 7 | `buyer-solo-operator.agent.md` | **Raj Patel** | Solo freelancer | Self-employed from Mumbai | 25 mailboxes, $8K/mo gross | 3/10 | Price-sensitive, DNS-terrified, needs simplicity and hand-holding |
| 8 | `buyer-compliance.agent.md` | **Emma Thompson** | Head of InfoSec | "MedReach" — healthcare staffing | 60 mailboxes, 8 SDRs | 8/10 | SOC2, HIPAA adjacency, DPA, audit trails, vendor risk assessment |
| 9 | `buyer-international.agent.md` | **Lena Braun** | Founder | "ReachEU" — Berlin agency | 150 mailboxes, 15 clients | 6/10 | GDPR, EU data residency, EUR billing, multi-language, CET support |
| 10 | `buyer-developer.agent.md` | **Sofia Alvarez** | CTO / Co-founder | "ReplyBot" — AI SDR startup | 500+ mailboxes as embedded infra | 10/10 | API-first, programmatic provisioning, webhooks, SDK, uptime SLA |

---

## Persona Clusters

### Agency Cluster (Cold Email Agencies)
Personas who run or operate cold email agencies. Test pricing tiers, operational features, client management, and scale messaging.
- **Mike Delano** (320 mailboxes) — mid-size, hitting growth ceiling
- **Carlos Vega** (1,200+) — mega-agency, volume pricing, multi-team
- **David Kim** (800) — white-label reseller, multi-tenancy
- **Marcus Johnson** (5,200+) — enterprise agency, SLA demands

### Enterprise/Corporate Cluster (In-House Sales Teams)
Personas who buy for an internal sales organization. Test ROI positioning, non-technical onboarding, leadership reporting, and integration depth.
- **Sarah Chen** (150 mailboxes) — SDR Director, needs IT sign-off
- **Jessica Martinez** (80 mailboxes) — VP Sales, needs 1-slide CFO business case
- **Priya Singh** (100 mailboxes) — Rev Ops, needs Salesforce/Outreach integration

### Specialized Cluster (Unique Requirements)
Personas with requirements beyond standard features. Test compliance, internationalization, pricing accessibility, and edge cases.
- **Raj Patel** (25 mailboxes) — solo operator, extreme price/simplicity sensitivity
- **Emma Thompson** (60 mailboxes) — compliance gatekeeper, SOC2/HIPAA/audit
- **Lena Braun** (150 mailboxes) — EU agency, GDPR/DPA/EUR billing

### Technical Cluster (Developer/API Buyer)
Persona who needs infrastructure, not a product. Tests API positioning, developer experience, and platform architecture.
- **Sofia Alvarez** (500+ mailboxes) — CTO embedding coldBirds as infrastructure

---

## Decision Matrix: Which Persona When?

| Asset being evaluated | Recommended personas | Why |
|---|---|---|
| **Homepage / Hero section** | Mike, Raj, Sarah, Sofia | Scale spectrum (25 → 500+). Technical spectrum (2/10 → 10/10). Tests whether the hero speaks to multiple segments. |
| **Pricing page** | Carlos, Raj, Marcus, Jessica | Volume pricing (5,200 → 25 mailboxes). Budget sensitivity spectrum. Tests pricing clarity and tier structure. |
| **Features page** | Priya, Sofia, David, Emma | Integration depth, API, white-label, compliance. Tests whether features are described with enough specificity for technical evaluators. |
| **Security / Trust page** | Emma, Lena, Sofia | Compliance (SOC2, GDPR, DPA). Tests security positioning completeness. |
| **Testimonials / Social proof** | Raj, Lena, Sarah | Under-represented segments. Tests whether social proof speaks to small operators, EU agencies, and in-house teams — not just US mid-size agencies. |
| **How it Works section** | Jessica, Raj, Sarah | Non-technical buyers (2–4/10 tech). Tests whether the explanation is accessible without jargon. |
| **Onboarding / Setup guide** | Raj, Jessica, Priya | Tests non-technical accessibility (Raj), "fix and forget" positioning (Jessica), and integration documentation (Priya). |
| **Ad copy / Cold email** | Mike, Carlos, Raj, Emma | Core ICP + scale extremes + compliance gatekeeper. Tests whether short-form copy resonates across segments. |
| **Sales deck / Demo flow** | Marcus, Sarah, Emma, Sofia | Enterprise buyers who evaluate in formal processes. Tests whether the deck handles SLA questions, compliance, integration, and API inquiries. |
| **Blog / SEO content** | Lena, Priya, David | Niche-segment buyers who discover via search. Tests whether content addresses specific pain points (GDPR, CRM integration, white-label). |

---

## Recommended Minimum Panel

For any marketing asset, run at minimum these 4 personas for broad coverage:

1. **Mike Delano** — Core ICP. If Mike doesn't buy, the asset fails fundamentally.
2. **Raj Patel** — Accessibility stress test. If Raj understands and can afford it, the messaging is clear and the pricing is transparent.
3. **Sarah Chen** — Enterprise readiness. If Sarah can build a case for her IT team, the product positioning is mature.
4. **Emma Thompson** — Compliance readiness. If Emma can find compliance artifacts, the trust positioning is complete.

### Extended Panel (add for comprehensive evaluation)

5. **Carlos Vega** — Scale pricing stress test
6. **Sofia Alvarez** — Developer/API readiness
7. **Lena Braun** — International/GDPR readiness

---

## Evaluation Criteria Weighting by Persona

All 11 personas score the **same 13 criteria** but weight them differently. This table shows the highest-weighted criteria per persona:

| Persona | Highest (2x) | High (1.5x) |
|---|---|---|
| **Mike** | #5 Understand, #8 Isolation | #4 Pay, #7 Risk, #9 Trust |
| **Carlos** | #4 Pay, #5 Understand, #8 Isolation, #9 Trust | #7 Risk, #10 Serious |
| **David** | #5 Understand, #7 Risk, #8 Isolation | #4 Pay, #9 Trust, #10 Serious |
| **Marcus** | #8 Isolation, #9 Trust, #10 Serious | #4 Pay, #5 Understand, #7 Risk |
| **Sarah** | #5 Understand, #6 Real Problem, #7 Risk | #4 Pay, #10 Serious |
| **Jessica** | #4 Pay, #5 Understand, #6 Real Problem | #7 Risk, #10 Serious |
| **Priya** | #5 Understand, #9 Trust | #4 Pay, #7 Risk, #10 Serious |
| **Raj** | #4 Pay, #5 Understand | #2 Sign up, #7 Risk, #6 Real Problem |
| **Emma** | #7 Risk, #9 Trust | #8 Isolation, #10 Serious |
| **Lena** | #7 Risk, #5 Understand | #4 Pay, #9 Trust, #10 Serious |
| **Sofia** | #9 Trust, #10 Serious | #4 Pay, #7 Risk, #8 Isolation |

---

## Persona Spectrum Visualizations

### By Mailbox Scale
```
Raj (25) ←——→ Emma (60) ←——→ Jessica (80) ←——→ Priya (100) ←——→ Lena (150) ←——→ Sarah (150) ←——→ Mike (320) ←——→ Sofia (500+) ←——→ David (800) ←——→ Carlos (1,200+) ←——→ Marcus (5,200+)
```

### By Technical Capability
```
Jessica (2/10) ←——→ Raj (3/10) ←——→ Sarah (4/10) ←——→ Mike (5/10) ←——→ Carlos (6/10) ←——→ David (6/10) ←——→ Lena (6/10) ←——→ Marcus (7/10) ←——→ Priya (7/10) ←——→ Emma (8/10) ←——→ Sofia (10/10)
```

### By Price Sensitivity (higher = more sensitive)
```
Marcus ←——→ Sofia ←——→ Carlos ←——→ Sarah ←——→ Emma ←——→ David ←——→ Priya ←——→ Jessica ←——→ Mike ←——→ Lena ←——→ Raj
```

---

*This index should be updated whenever a new persona is added, an existing persona is modified, or the product evolves to serve new segments. Keep the total persona count between 9–15 for manageable coverage without redundancy.*
