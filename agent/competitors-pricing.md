# Competitor Pricing Intelligence Report

> **Last Updated**: 2025-07-23
> **Purpose**: Detailed pricing intelligence across all coldBirds competitors — per-mailbox costs by provider type (SMTP, Azure, Google Workspace, Microsoft 365), plan structures, add-ons, domain costs, prewarmed mailbox pricing, hidden costs, and volume discount curves.
> **Sources**: Direct competitor website/pricing page scraping, existing competitor research, ICP research files

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Per-Mailbox Cost Comparison (Master Table)](#2-per-mailbox-cost-comparison)
3. [Detailed Competitor Pricing](#3-detailed-competitor-pricing)
   - 3.1 [MailReef](#31-mailreef)
   - 3.2 [Maildoso](#32-maildoso)
   - 3.3 [Salesforge Ecosystem](#33-salesforge-ecosystem)
   - 3.4 [Mission Inbox](#34-mission-inbox)
   - 3.5 [Thor's Hammer](#35-thors-hammer)
   - 3.6 [ScaledMail](#36-scaledmail)
   - 3.7 [Hypertide](#37-hypertide)
   - 3.8 [Instantly (SmartSenders)](#38-instantly-smartsenders)
   - 3.9 [Smartlead (SmartSenders)](#39-smartlead-smartsenders)
4. [Domain Cost Comparison](#4-domain-cost-comparison)
5. [Prewarmed Mailbox Market](#5-prewarmed-mailbox-market)
6. [Volume Discount Curves (100 / 200 / 500 Mailbox Scenarios)](#6-volume-discount-curves)
7. [Hidden Costs & Gotchas](#7-hidden-costs--gotchas)
8. [Provider Type Breakdown (SMTP vs Azure vs GSuite vs MS365)](#8-provider-type-breakdown)
9. [Strategic Pricing Recommendations for coldBirds](#9-strategic-pricing-recommendations)

---

## 1. Executive Summary

### The Market Price Range (per mailbox/month)

| Tier | Price Range | Players |
|------|------------|---------|
| **Budget (Shared IP)** | $0.80 – $3.00 | Mailforge (shared), Maildoso SMTP (high volume) |
| **Mid-Range (Dedicated IP)** | $2.25 – $4.00 | Infraforge, Maildoso SMTP (standard), ScaledMail SMTP |
| **Premium (GSuite/MS365)** | $2.40 – $4.50 | Primeforge, Maildoso GW, Smartlead SmartSenders, ScaledMail Google/MS |
| **Enterprise / DFY** | $0.50 – $6.63 | Mission Inbox, Thor's Hammer, MailReef, Hypertide |

### Key Findings

1. **Cheapest per-mailbox**: Maildoso SMTP at 20,000 mailboxes = **$0.80/mailbox/mo** (extreme volume discount)
2. **Cheapest at 100 mailboxes**: Mailforge shared IP = **$2-3/mailbox/mo** (but shared IP risk)
3. **Cheapest Google Workspace**: Maildoso GW at 300 = **$2.50/mailbox/mo**
4. **Most expensive per-mailbox**: Mission Inbox Starter = **$6.63/mailbox/mo** (30 mailboxes at $199)
5. **Universal price for GSuite/MS365**: $4.50/mailbox/mo (Smartlead SmartSenders, Primeforge standard)
6. **Smartlead & Instantly's SmartSenders are powered by third parties** (Zapmail, MailReef, InfraInbox) — both charge $4.50/mailbox/mo for ALL provider types
7. **Prewarmed mailboxes** are offered by Infraforge, Primeforge, and ScaledMail — typically at no additional cost (baked into the standard per-mailbox price)

---

## 2. Per-Mailbox Cost Comparison

### At ~30-50 Mailbox Scale (Small Agency / Solo Operator)

| Provider | Type | Per Mailbox/mo | Monthly Total | Billing | Notes |
|----------|------|----------------|---------------|---------|-------|
| **Mailforge** | Shared IP SMTP | $3.00 | $90 (30 mailboxes) | Monthly | 10 min. Shared IP risk |
| **Maildoso** | SMTP | $2.50 | $75 (30 mailboxes) | Monthly | Domains extra |
| **Maildoso** | GW | $4.00 | $120 (30 mailboxes) | Monthly | Domains extra |
| **Maildoso** | SMTP (quarterly) | $3.10 | $100/mo (32 mailboxes) | Quarterly ($299) | 8 free domains |
| **Infraforge** | Dedicated IP SMTP | $4.00 | $120 (30 mailboxes) | Yearly billing | 10 min |
| **Primeforge** | GW/MS365 | $4.50 | $135 (30 mailboxes) | Monthly | Pre-warmed |
| **Mission Inbox** | Own SMTP | $6.63 | $199 (30 mailboxes) | Monthly | Includes MI Shield, 2 IPs |
| **ScaledMail** | SMTP | $0.94 | $45 (48 mailboxes) | Monthly | 12 domains included |
| **ScaledMail** | Google | $4.00 | $80 (20 mailboxes) | Monthly | 10 domains |
| **ScaledMail** | Microsoft | $2.40 | $120 (50 mailboxes) | Monthly | 2 domains |
| **ScaledMail** | MS 70%/GW 30% | $2.39 | $79 (33 mailboxes) | Monthly | 5 domains |
| **Smartlead SS** | Google/Outlook/SMTP | $4.50 | $135 (30 mailboxes) | Monthly | + $15/domain/yr |
| **Hypertide** | Azure/Entra | $0.50 | $50 (100 inboxes) | Monthly | Only 5K emails/mo |
| **Thor's Hammer** | Dedicated Server | ~$0.60* | $59/domain (99 mailboxes) | Monthly | + $375 setup fee |

*Thor's Hammer: 99 mailboxes per domain at $59/domain, but you don't actively use all 99 — they're pre-configured for rotation.

### At ~100 Mailbox Scale (Growing Agency)

| Provider | Type | Per Mailbox/mo | Monthly Total | Notes |
|----------|------|----------------|---------------|-------|
| **Mailforge** | Shared IP | $2-3 | $200-300 | Shared IP risk |
| **Maildoso** | SMTP | $1.90 | ~$190 (extrapolated from 300 tier) | |
| **Maildoso** | GW | $3.50 | ~$350 (extrapolated from 70 tier) | |
| **Infraforge** | Dedicated IP | $3-4 | $300-400 | + IP add-on possible |
| **Primeforge** | GW/MS365 | $3.50-4.50 | $350-450 | |
| **MailReef** | Dedicated Server | ~$1.60 | $240/mo flat | 150+ mailboxes per server |
| **ScaledMail** | SMTP | ~$0.94 | ~$94 (extrapolated) | Quote-based at scale |
| **ScaledMail** | Microsoft | $2.40 | ~$240 | |
| **Smartlead SS** | All types | $4.50 | $450 | Expensive at scale |
| **Mission Inbox** | Own SMTP | $3-6.63 | $199+ | Extra mailboxes $2-3/ea |
| **Hypertide** | Azure | $0.50 | $50 (per 100) | Low send volume |

### At ~200 Mailbox Scale (Mid-Size Agency)

| Provider | Type | Per Mailbox/mo | Monthly Total | Source |
|----------|------|----------------|---------------|--------|
| **Mailforge** | Shared IP | $2.42 | $484 | From their website comparison |
| **Infraforge** | Dedicated IP | $3.26 | $651 | From their website comparison |
| **Maildoso** | SMTP | $1.90 | $570 (300 tier prorated) | Pricing page |
| **Maildoso** | GW | $2.50 | $750 (300 tier) | Pricing page |
| **Maildoso** | Combo (100 SMTP + 100 GW) | ~$1.90 | $570 (300 tier) | Pricing page |
| **Primeforge** | GW/MS365 | $3.50$ | ~$700 | Estimated |
| **MailReef** | Dedicated Server | ~$1.60 | $240-480 (1-2 servers) | 150+ per server |
| **Google Workspace (direct)** | GW | $8.40 | $1,680 | For comparison |
| **Microsoft 365 (direct)** | MS365 | $6.00 | $1,200 | For comparison |
| **Smartlead SS** | All types | $4.50 | $900 | Third-party infra |

---

## 3. Detailed Competitor Pricing

### 3.1 MailReef

**Website**: mailreef.com
**Model**: Flat monthly subscription → dedicated mail server with dedicated IP. 150+ unlimited mailboxes per server.

| Plan | Price | Billing | Details |
|------|-------|---------|---------|
| **Agency (12-month)** | $240/mo | Annual commitment | Dedicated server, dedicated IP, 150+ mailboxes, +$0.001/send |
| **Agency (Flex)** | $249/mo | Month-to-month | Same as above, no commitment |
| **Enterprise** | Custom | Custom | Volume pricing |

**Per-Mailbox Effective Cost:**
- At 150 mailboxes: **$1.60/mailbox/mo** (cheapest dedicated IP option in market)
- At 200 mailboxes: Would need 2 servers = $480/mo = **$2.40/mailbox/mo**
- At 500 mailboxes: ~4 servers = $960/mo = **$1.92/mailbox/mo**

**What's Included:**
- ✅ Dedicated mail server (NOT Google/Microsoft — their own infrastructure)
- ✅ Dedicated IP per server
- ✅ 150+ unlimited mailboxes (free inboxes up to 2,000)
- ✅ Auto DNS (SPF/DKIM/DMARC)
- ✅ 1-click domain purchase + 1-click mailbox creation
- ✅ Live delivery consulting (included)
- ✅ Developer API
- ✅ $0.001/send (cheap sending cost)

**What's NOT Included:**
- ❌ Google Workspace or Microsoft 365 mailboxes (MailReef uses its OWN mail server)
- ❌ Azure/Entra support
- ❌ Health monitoring / auto-suspend
- ❌ Warmup management
- ❌ Built-in email client

**Key Insight**: MailReef is uniquely positioned as dedicated-server infrastructure — NOT a Google/MS reseller. Cheapest per-mailbox for dedicated IP at scale. Smartlead's SmartSenders partners with MailReef for their SMTP offering (reselling MailReef at $4.50/mailbox — a massive markup).

---

### 3.2 Maildoso

**Website**: getmaildoso.com
**Model**: Tiered plans by mailbox count. Separate pricing for SMTP vs Google Workspace vs Combo.

#### SMTP Plans (Monthly)

| Mailboxes | Price/mo | Per Mailbox | Discount vs 30 |
|-----------|----------|-------------|----------------|
| 30 | $75 | $2.50 | — |
| 70 | $158 | $2.25 | -11% |
| 300 | $570 | $1.90 | -31% |
| 10,000 | $12,000 | $1.20 | -52% |
| 20,000 | $16,000 | $0.80 | -68% |

#### Google Workspace Plans (Monthly)

| Mailboxes | Price/mo | Per Mailbox | Discount vs 30 |
|-----------|----------|-------------|----------------|
| 30 | $120 | $4.00 | — |
| 70 | $245 | $3.50 | -14% |
| 300 | $750 | $2.50 | -60% |

#### Combo: SMTP + Google Workspace (Monthly)

| Mailboxes | Price/mo | Per SMTP | Per GW |
|-----------|----------|----------|--------|
| 15 SMTP + 15 GW | $75 | $2.50 | $2.50 |
| 35 SMTP + 35 GW | $158 | $2.00 | $2.50 |
| 150 SMTP + 150 GW | $570 | $1.30 | $2.50 |

#### Quarterly SMTP Plans

| Mailboxes | Price/qtr | Per Mailbox | Free Domains |
|-----------|-----------|-------------|--------------|
| 32 | $299 (~$100/mo) | $3.10 | 8 domains |
| 68 | $499 (~$166/mo) | $2.40 | 17 domains |
| 400 | $2,199 (~$733/mo) | $1.80 | 100 domains |

#### Domains
- First year: **$8/domain** (sale price — all TLDs)
- Renewal: **$12/domain/year**
- Or BYOD (connect your own) at no extra cost

**What's Included:**
- ✅ Auto DNS setup (SPF/DKIM/DMARC)
- ✅ Auto sequencer connection (Instantly, Smartlead, EmailBizon)
- ✅ Self-healing mailboxes (SMTP only — 14-day pause + auto-recovery)
- ✅ Inbox placement tests every 3 days
- ✅ IP rotation (SMTP)
- ✅ 30-day money-back guarantee (domains non-refundable)

**What's NOT Included:**
- ❌ Microsoft 365 or Azure mailboxes
- ❌ Self-healing for Google Workspace (SMTP only)
- ❌ Dedicated IP isolation model
- ❌ Built-in email client / warmup management
- ❌ Health monitoring (placement tests ≠ proactive monitoring)

**Key Insight**: Maildoso is the volume-discount king for SMTP. At 300+ mailboxes, their SMTP pricing ($1.90/mailbox) is very competitive. GW pricing drops to $2.50 at 300 mailboxes — cheapest GW in market at scale. But self-healing is SMTP-only, and there's no per-IP isolation.

---

### 3.3 Salesforge Ecosystem

**Parent**: Salesforge OU (Estonia). Operates 4 infrastructure products under separate brands.

#### 3.3.1 Mailforge (Shared IP — Budget)

**Website**: mailforge.ai
**Model**: Per-mailbox pricing, 10 minimum.

| Billing | Per Mailbox/mo | 10 Mailboxes | 200 Mailboxes |
|---------|----------------|--------------|---------------|
| Yearly | $3.00 (promo: $2.00) | $25/mo | $484/mo |
| Monthly | $3.00 | $30/mo | $600/mo |

**Domains**: $14/year for .com
**Add-ons**:
- SSL & Domain Masking: $2/domain/mo (monthly) or $6/domain/year (annual)

**Infrastructure**: Shared IP pool. Distributed infrastructure. Works with ANY sending software.

#### 3.3.2 Infraforge (Dedicated IP — Premium)

**Website**: infraforge.ai
**Model**: Per-mailbox pricing, 10 minimum. Dedicated IPs.

| Billing | Per Mailbox/mo | 10 Mailboxes | 200 Mailboxes |
|---------|----------------|--------------|---------------|
| Yearly | $4.00 (promo: $3.00) | $33/mo | $651/mo |
| Quarterly | $4.00 | $40/mo | $800/mo |

**Domains**: $14/year for .com
**Add-ons**:
- IP Addresses: **$99/IP/month** (quarterly billing) ⚠️ VERY EXPENSIVE
- SSL & Domain Masking: $2/domain/mo (monthly), $6/domain/year (annual)
- Masterbox (unified inbox): $7/workspace/mo (monthly), $9/workspace/mo (quarterly)

**Infrastructure**: Dedicated IPs. Pre-warmed domains & mailboxes available. Multi-IP provisioning. API access. Whitelabel/reseller program (20% revenue share).

#### 3.3.3 Primeforge (Google Workspace / Microsoft 365)

**Website**: primeforge.ai
**Model**: Per-mailbox pricing for GW/MS365 accounts optimized for cold outreach.

| Billing | Per Mailbox/mo | 10 Mailboxes |
|---------|----------------|--------------|
| Yearly | $4.50 (promo: $3.50) | $38/mo |
| Monthly | $4.50 | $45/mo |

**Cost Comparison**:
- Primeforge: $4.50/mailbox/mo
- Google Workspace direct: $8.40/mailbox/mo (46% savings with Primeforge)
- Microsoft 365 direct: $6.00/mailbox/mo (25% savings with Primeforge)

**Infrastructure**: Google Workspace & MS365. US-based IPs. Pre-warmed mailboxes included. Automated DNS + profile pic setup.

#### 3.3.4 Warmforge (Warmup & Monitoring)

**Website**: warmforge.ai
**Model**: Slot-based warmup pricing + placement test tiers.

| Feature | Price | Billing |
|---------|-------|---------|
| Warmup (per slot) | $10/slot/month | Quarterly |
| 1 free warmup slot | Included | — |
| Placement Tests — Pro | $32.50-39/mo | Quarterly/Monthly |
| Placement Tests — Growth | $140.80-169/mo | Quarterly/Monthly |
| Expert Consulting | $500 (2 sessions) | One-time |

**Note**: Warmup is FREE if using Salesforge sequencer. Premium warmup pool = Google & Microsoft accounts only.

#### Salesforge Ecosystem Total Cost (Example: 200 Mailboxes)

| Configuration | Monthly Cost | Per Mailbox |
|---------------|-------------|-------------|
| Mailforge (shared) only | $484 | $2.42 |
| Infraforge (dedicated) only | $651 | $3.26 |
| Infraforge + 2 extra IPs | $651 + $198 = $849 | $4.25 |
| Infraforge + Masterbox | $651 + $7 = $658 | $3.29 |
| Primeforge (GW/MS) | ~$700-900 | $3.50-4.50 |
| Infraforge + Warmforge (200 slots) | $651 + $2,000 = $2,651 | $13.26 |

**Key Insight**: Salesforge looks cheap per-mailbox, but costs balloon with add-ons. Infraforge's $99/IP/month is a hidden cost bomb. Warmforge at scale ($10/slot × 200 = $2,000/mo) makes the "ecosystem" extremely expensive. And you need 4-5 separate subscriptions/dashboards.

---

### 3.4 Mission Inbox

**Website**: missioninbox.com
**Model**: Platform subscription + per-mailbox/send overages.

| Plan | Price/mo | Mailboxes | Sends | Dedicated IPs | Extra Mailbox |
|------|----------|-----------|-------|--------------|--------------|
| **Starter** | $199 | 30 | 10,000 | 2-3 | $3/each |
| **Pro** | $599 | More (TBD) | More | 2-3 | $2/each |

**Additional Costs**:
- Extra sends: $1/1,000 sends
- Extra domains (Pro): $2/domain
- Extra mailboxes: $3 (Starter) or $2 (Pro)
- 20 credits included (Starter)

**Per-Mailbox Effective Cost:**
- At 30 mailboxes: $199/30 = **$6.63/mailbox/mo** (most expensive in market)
- At 60 mailboxes (Starter + 30 extra): ($199 + $90)/60 = **$4.82/mailbox/mo**
- At 100 mailboxes (Starter + 70 extra): ($199 + $210)/100 = **$4.09/mailbox/mo**

**What's Included:**
- ✅ MI Shield™ (AI pre-send firewall — content analysis, spam detection, DNS validation)
- ✅ Isolated infrastructure ("Cubes")
- ✅ 2-3 dedicated IPs per plan
- ✅ Auto-push DNS (Cloudflare, GoDaddy)
- ✅ API/SMTP architecture (<50ms latency)
- ✅ Workload-specific isolation (Sales, Marketing, Transactional, Financial)

**What's NOT Included:**
- ❌ Google Workspace or Microsoft 365 (own SMTP infrastructure)
- ❌ Warmup management
- ❌ Sequencer integrations (API/SMTP only)
- ❌ Built-in email client / meeting booking

**Key Insight**: Most expensive entry point in the market. MI Shield is unique (AI pre-send firewall). Explicitly attacks MailReef and ScaledMail as "cheap resellers" / "wrappers around Google." Broad focus (transactional, legal, financial) dilutes cold email specialization.

---

### 3.5 Thor's Hammer

**Website**: thorshammer.email (JS-heavy, pricing not publicly scrapable)
**Model**: Per-domain subscription + one-time setup fee. Done-for-you only.
**Source**: Existing research from competitors.md + community intelligence

| Item | Price |
|------|-------|
| **Setup Fee** | $375 (one-time) |
| **Per Domain** | $59/month |
| **Mailboxes per domain** | 99 (pre-configured for rotation) |

#### Package Pricing

| Package | Domains | Price/mo | Daily Send Capacity | Effective per-domain |
|---------|---------|----------|--------------------|--------------------|
| **Warmup** | 10 | $600 | 10,000/day | $60/domain |
| **Standard** | 35 | $2,000 | 35,000/day | $57/domain |
| **Blitz Scale** | 100 | $4,500 | 100,000/day | $45/domain |

**Per-Mailbox Effective Cost (if counting all 99 mailboxes per domain):**
- At 10 domains (990 mailboxes): $600/990 = **$0.61/mailbox** (misleading — only fraction actively used)
- **Realistic effective**: $59/domain for ~10-20 active mailboxes per domain = **$2.95-5.90/mailbox**

**What's Included:**
- ✅ Dedicated server per domain (not shared)
- ✅ 99 mailboxes per domain (pre-configured)
- ✅ 1,000 emails/domain/day
- ✅ Done-for-you setup (24 hours)
- ✅ Instant domain replacement when burned
- ✅ BYOD support (GoDaddy, Porkbun, NameCheap)
- ✅ 14-day warmup maximum

**What's NOT Included:**
- ❌ Google Workspace or Microsoft 365 (own infrastructure)
- ❌ Self-service dashboard (white-glove only)
- ❌ Health monitoring / auto-suspend
- ❌ Domain purchasing (BYOD only)
- ❌ Multiple sequencer integrations (**Smartlead only**)

**Key Insight**: Per-domain pricing model is unique. The $375 setup fee is a barrier. Smartlead-only integration is the biggest limitation. Volume packages offer good per-domain value at scale, but you're locked into white-glove dependency with zero self-service.

---

### 3.6 ScaledMail

**Website**: scaledmail.com
**Model**: Plan-based pricing by mailbox type. White-glove service included. 4-day deployment.
**Source**: scaledmail.com/pricing page (Starter tiers shown)

| Plan | Price/mo | Mailboxes | Domains | Per Mailbox | Type |
|------|----------|-----------|---------|-------------|------|
| **SM-SMTP** | $45 | 48 | 12 | **$0.94** | SMTP |
| **SM-MS 70%/GW 30%** | $79 | 33 (8 GW + 25 MS) | 5 | **$2.39** | Mixed |
| **SM-Google** | $80 | 20 | 10 | **$4.00** | Google Workspace |
| **SM-Microsoft** | $120 | 50 | 2 | **$2.40** | Microsoft 365 |

**Additional Details:**
- White-glove service INCLUDED in all plans
- 4-day deployment from zero to sending
- Isolated tenants per customer (not shared)
- 49 users per domain (Microsoft) — optimized balance
- Microsoft IPs rotate every 15 days
- Starter, Low, Medium, High volume tiers available (only Starter shown publicly)
- Quote-based for larger volumes

**What's Included:**
- ✅ White-glove account management
- ✅ Full DNS setup (SPF/DKIM/DMARC)
- ✅ Compatible with ALL major sequencing tools
- ✅ Isolated tenants per customer
- ✅ Domain purchasing OR BYOD
- ✅ Domain aging services

**What's NOT Included:**
- ❌ Self-service dashboard
- ❌ Health monitoring / auto-suspend
- ❌ Warmup management
- ❌ Built-in email client / meeting booking
- ❌ API access
- ❌ No setup fees (advantage)

**Key Insight**: ScaledMail's SMTP at $0.94/mailbox is the cheapest in the market (even cheaper than Maildoso at scale). Google Workspace at $4.00/mailbox is competitive. White-glove included is a strong value prop. But no self-service, no public pricing on homepage (quote-based), and no ongoing infrastructure management (setup-focused).

---

### 3.7 Hypertide

**Website**: hypertide.com (JS-heavy, pricing not publicly scrapable)
**Model**: Per-order pricing. Each order = isolated tenant with 100 Azure inboxes.
**Source**: Existing research from competitors.md + community intelligence

| Item | Price | Details |
|------|-------|---------|
| **Initiation/Setup Fee** | One-time (amount undisclosed) | Required per order |
| **Monthly per order** | $50/mo | 100 Azure/Entra inboxes, 5,000 emails/month |
| **Domain Purchase** | $30/domain | vs ~$60 traditional |
| **Per inbox effective** | **$0.50/inbox/mo** | At 100 inboxes per order |

**Volume Scaling:**
- 100 inboxes: $50/mo ($0.50/inbox)
- 200 inboxes: $100/mo (2 orders, $0.50/inbox)
- 500 inboxes: $250/mo (5 orders, $0.50/inbox)

**Sending Limits:**
- 5,000 emails/month per order (50 emails/inbox/month)
- 2 outbound emails/day per account after warmup
- ⚠️ This is VERY LOW volume — a 100-inbox order can only send ~167 emails/day

**What's Included:**
- ✅ Google, Microsoft, AND Azure/Entra support
- ✅ Tenant separation per order (isolated)
- ✅ Pre-configured DNS (SPF/DKIM/DMARC)
- ✅ 50 inboxes auto-linked to SmartLead, Instantly, or Bison
- ✅ Native Outlook UI experience (Entra)
- ✅ Setup in 4-6 hours
- ✅ Manage unlimited clients from single dashboard
- ✅ Month-to-month (no long-term commitment)

**What's NOT Included:**
- ❌ Built-in warmup (tools to simplify, not actual warmup)
- ❌ Health monitoring / auto-suspend
- ❌ High send volume (5K/mo per order only)
- ❌ Built-in email client / meeting booking

**Key Insight**: Looks incredibly cheap at $0.50/inbox, but the 5,000 emails/month cap makes it impractical for serious volume. At 2 outbound/day per account, you need MANY orders to match competitors' throughput. The real cost per effective email sent is much higher than per-inbox pricing suggests. Azure/Entra specialization is unique but niche.

---

### 3.8 Instantly (SmartSenders)

**Website**: instantly.ai
**Model**: SmartSenders is an ADD-ON to Instantly's sequencer plans. Infrastructure is powered by third-party providers.

#### Sequencer Plans (Required to use SmartSenders)

| Plan | Price/mo | Contacts | Emails/mo | Key Features |
|------|----------|----------|-----------|-------------|
| **Growth** | $37.60 | 1,000 | 5,000 | Unlimited accounts, unlimited warmup |
| **Hypergrowth** | $77.60 | 25,000 | 100,000 | Priority support |
| **Light Speed** | $286.30 | 100,000 | 500,000 | SISR system |
| **Enterprise** | Custom | Custom | 500,000+ | Dedicated manager, private network |

#### SmartSenders Pricing (Infrastructure Add-On)

Instantly's SmartSenders pricing is **not publicly available on their website** (the feature page returned 404). Based on market intelligence and Smartlead's identical offering (both platforms use the same providers):

| Provider | Est. Price | Source |
|----------|-----------|--------|
| Google Workspace | ~$4.50/mailbox/mo | Mirrors Smartlead SmartSenders |
| Outlook | ~$4.50/mailbox/mo | Mirrors Smartlead SmartSenders |
| SMTP | ~$4.50/mailbox/mo | Mirrors Smartlead SmartSenders |
| Domains | ~$15/domain/year | Mirrors Smartlead SmartSenders |

**Infrastructure Providers (Third-Party):**
- Google: Powered by Zapmail
- Outlook: Powered by Zapmail or InfraInbox
- SMTP: Powered by MailReef

**Total Cost for 100 Mailboxes on Instantly:**
- Sequencer (Hypergrowth): $77.60/mo
- SmartSenders (100 mailboxes): ~$450/mo
- Domains (~20): ~$25/mo (amortized)
- **TOTAL: ~$553/mo** ($5.53/mailbox ALL-IN including sequencer)

**Key Insight**: Instantly doesn't own the infrastructure — it's resold from Zapmail, MailReef, and InfraInbox at a markup. Users are locked into Instantly's sequencer. No domain/DNS management, no health monitoring, no isolation model. The infrastructure is genuinely "bolted on." SmartSenders page returning 404 suggests they may be restructuring this offering.

---

### 3.9 Smartlead (SmartSenders)

**Website**: smartlead.ai
**Model**: SmartSenders is an ADD-ON to Smartlead's sequencer plans. Infrastructure powered by third-party providers.

#### Sequencer Plans (Required to use SmartSenders)

| Plan | Price/mo | Contacts | Emails/mo | Key Features |
|------|----------|----------|-----------|-------------|
| **Base** | $39 | 2,000 | 6,000 | Unlimited warmup |
| **Pro** | $94 | 30,000 | 90,000 | CRM, client management |
| **Smart** | $174 | Unlimited | 150,000 | Premium warmup |
| **Prime** | $379 | Unlimited | 500,000 | 3 SmartServers, **dedicated manager**, OAuth |

#### SmartSenders Pricing (Infrastructure Add-On)

| Provider | Powered By | Domain Cost | Mailbox Cost |
|----------|-----------|-------------|--------------|
| **Google (with Admin Access)** | Zapmail | $15/domain/year | **$4.50/mailbox/mo** |
| **Outlook (with Admin Access)** | Zapmail | $15/domain/year | **$4.50/mailbox/mo** |
| **Outlook** | InfraInbox | $13/domain/year | **$4.50/mailbox/mo** |
| **SMTP** | MailReef | $15/domain/year | **$4.50/mailbox/mo** |

**Other Add-Ons:**
- SmartDelivery (placement tests): Add-on pricing
- Email Verification: Add-on pricing
- SmartServers (dedicated): Included in Prime ($379/mo), add-on for others at $39 or $29/server/mo

#### Key Pricing Detail: Dedicated Manager
- Smartlead charges **$379/mo** (Prime plan) just to get a dedicated manager
- **coldBirds includes a dedicated VA for FREE** — massive competitive advantage

**Total Cost for 100 Mailboxes on Smartlead:**
- Sequencer (Pro): $94/mo
- SmartSenders (100 mailboxes): $450/mo
- Domains (~20): ~$25/mo (amortized)
- **TOTAL: ~$569/mo** ($5.69/mailbox ALL-IN including sequencer)

**Key Insight**: Smartlead transparently shows that SmartSenders is powered by Zapmail (Google/Outlook) and MailReef (SMTP). These are third-party resold accounts — Smartlead doesn't own the infrastructure. $4.50/mailbox is the same across ALL provider types (no differentiation). The Prime plan's dedicated manager at $379/mo is a clear target for coldBirds' free VA positioning.

---

## 4. Domain Cost Comparison

| Provider | First Year | Renewal | TLDs | BYOD | Notes |
|----------|-----------|---------|------|------|-------|
| **Maildoso** | $8/domain | $12/yr | All TLDs | ✅ Free | Sale price, cheapest |
| **Smartlead SS** | $13-15/domain/yr | Same | Standard | ✅ | Via Zapmail |
| **Mailforge** | $14/yr | $14/yr | .com, others | ✅ | Standard |
| **Infraforge** | $14/yr | $14/yr | .com, others | ✅ | Standard |
| **Maildoso (renewal)** | — | $12/yr | All | ✅ | Still cheapest renewal |
| **Hypertide** | $30/domain | $30/domain | — | ✅ | Most expensive |
| **Thor's Hammer** | N/A (BYOD only) | — | — | ✅ Required | Must buy separately |
| **MailReef** | Available (price TBD) | — | — | ✅ | 1-click purchase |
| **ScaledMail** | Included in plans | — | — | ✅ | Domains included |
| **Mission Inbox** | N/A | $2/domain (Pro) | — | ✅ | Extra domain cost on Pro |

**Cheapest domain**: Maildoso at $8/yr first year
**Most expensive domain**: Hypertide at $30/domain
**Best deal**: ScaledMail (domains included in plan pricing)

---

## 5. Prewarmed Mailbox Market

### Who Offers Prewarmed Mailboxes?

| Provider | Prewarmed? | Details | Extra Cost? |
|----------|-----------|---------|-------------|
| **Infraforge** | ✅ Yes | "Pre-Warmed Domains & Mailboxes" — available as option | Appears included in standard pricing |
| **Primeforge** | ✅ Yes | "Pre-Warmed Mailboxes" — standard on all mailboxes | Included at $4.50/mailbox |
| **ScaledMail** | ✅ Partial | "Send day 1" — some domain aging services available | Included in white-glove service |
| **Thor's Hammer** | ✅ Claims | "NEVER WARM YOUR EMAILS AGAIN" — 14-day warmup still needed | Included in $59/domain |
| **Maildoso** | ❌ No | Mailboxes require separate warmup via sequencer | Use Instantly/Smartlead warmup |
| **Mailforge** | ❌ No | Raw mailboxes, warmup needed separately | Use Warmforge add-on ($10/slot) |
| **MailReef** | ❌ No | Raw dedicated servers, warmup needed | Use sequencer warmup |
| **Mission Inbox** | ❌ No | Infrastructure only, no warmup service | — |
| **Hypertide** | ❌ No | Tools to simplify warmup, not actual prewarming | — |
| **Smartlead SS** | ❌ No | Mailboxes are raw, warmup via Smartlead platform | Warmup included in sequencer plan |
| **Instantly SS** | ❌ No | Mailboxes are raw, warmup via Instantly platform | Warmup included in sequencer plan |

### Prewarmed Mailbox Premium

There is **no significant price premium** for prewarmed mailboxes in the current market. Providers who offer prewarming (Infraforge, Primeforge) bake it into their standard per-mailbox price. This suggests:

1. Prewarming is becoming table stakes (not a premium feature)
2. The actual cost of prewarming is minimal (automated warmup pools)
3. The VALUE of prewarming is in time saved (skip 14-21 day domain warming period)
4. **coldBirds opportunity**: Offer prewarmed mailboxes as a standard feature — no extra cost, ready to send within days instead of weeks

---

## 6. Volume Discount Curves

### 100 Mailbox Scenario — Total Monthly Cost

| Provider | Type | Monthly Cost | Per Mailbox | Total w/ Domains (20) |
|----------|------|-------------|-------------|----------------------|
| Hypertide | Azure | $50 | $0.50 | $50 + setup |
| ScaledMail | SMTP | ~$94 | ~$0.94 | ~$94 (incl.) |
| MailReef | Dedicated Server | $240 | $1.60 | ~$240 (incl.) |
| Maildoso | SMTP (monthly) | ~$190* | ~$1.90 | $190 + $156/yr domains |
| Mailforge | Shared IP | $250 | $2.50 | $250 + $280/yr domains |
| ScaledMail | Microsoft | $240 | $2.40 | $240 (incl.) |
| Maildoso | GW | ~$350* | ~$3.50 | $350 + $156/yr domains |
| Infraforge | Dedicated IP | $350 | $3.50 | $350 + $280/yr domains |
| Mission Inbox | Own SMTP | $409 | $4.09 | $409 |
| Primeforge | GW/MS365 | $400 | $4.00 | $400 + $280/yr domains |
| Smartlead SS | All types | $450 | $4.50 | $475 ($450 + $25/mo domains) |
| Instantly SS | All types | ~$450 | ~$4.50 | ~$475 |

*Maildoso: Extrapolated from published tier pricing

### 200 Mailbox Scenario

| Provider | Type | Monthly Cost | Per Mailbox |
|----------|------|-------------|-------------|
| Hypertide | Azure | $100 | $0.50 |
| ScaledMail | SMTP | ~$188 | ~$0.94 |
| MailReef | Dedicated (2 servers) | $480 | $2.40 |
| Maildoso | SMTP | $570 (300 tier @ 200) | $1.90* |
| Mailforge | Shared IP | $484 | $2.42 |
| Infraforge | Dedicated IP | $651 | $3.26 |
| Maildoso | GW | $750 (300 tier @ 200) | $2.50* |
| Primeforge | GW/MS365 | $700-900 | $3.50-4.50 |
| Smartlead SS | All types | $900 | $4.50 |

*Best deal at 200 mailboxes SMTP: ScaledMail ($0.94/mailbox)*
*Best deal at 200 mailboxes GW: Maildoso ($2.50/mailbox)*

### 500 Mailbox Scenario

| Provider | Type | Monthly Cost | Per Mailbox |
|----------|------|-------------|-------------|
| Hypertide | Azure | $250 | $0.50 |
| Maildoso | SMTP | ~$950 (10K tier prorated) | ~$1.90 |
| MailReef | Dedicated (4 servers) | $960 | $1.92 |
| Mailforge | Shared IP | ~$1,210 | $2.42 |
| Maildoso | GW | ~$1,875 (300 tier × ~1.67) | ~$2.50* |
| Infraforge | Dedicated IP | ~$1,628 | ~$3.26 |
| Smartlead SS | All types | $2,250 | $4.50 |

**⚠️ Hypertide's $0.50/inbox looks cheap but remember**: 5,000 emails/month per 100 inboxes = 50 emails/inbox/month = ~1.67 emails/day. At 500 inboxes, that's only 25,000 emails/month (vs Maildoso at 500 SMTP mailboxes sending potentially 500,000+/month).

---

## 7. Hidden Costs & Gotchas

### Cost Traps to Watch For

| Provider | Hidden Cost | Impact |
|----------|------------|--------|
| **Infraforge** | IP addresses at $99/IP/month | 10 extra IPs = $990/mo on top of mailbox costs |
| **Infraforge** | Masterbox (inbox) at $7-9/workspace/mo | Per-workspace, adds up at scale |
| **Warmforge** | $10/slot/month for warmup | 200 mailboxes = $2,000/mo JUST for warmup |
| **Thor's Hammer** | $375 one-time setup fee | Per-account barrier |
| **Hypertide** | Undisclosed initiation fee | Per-order, amount unknown |
| **Hypertide** | 5,000 emails/mo per 100 inboxes limit | Need many orders for volume |
| **Mission Inbox** | $199 base + $3/extra mailbox (Starter) | Scales poorly for 100+ mailboxes |
| **Maildoso** | Domains $8-12/yr each (not included in SMTP monthly) | 60 domains = $480-720/yr |
| **Smartlead** | Sequencer plan REQUIRED to use SmartSenders | Min $39/mo + $4.50/mailbox |
| **Instantly** | Sequencer plan REQUIRED to use SmartSenders | Min $37.60/mo + ~$4.50/mailbox |
| **Smartlead** | Dedicated manager: $379/mo (Prime plan only) | coldBirds gives this FREE |
| **Mailforge** | SSL/Domain Masking: $2/domain/mo | 60 domains = $120/mo extra |
| **ScaledMail** | No public pricing / quote-based for larger volumes | Negotiation required |

### What "Free" Actually Means

| Provider | "Free" Claim | Reality |
|----------|-------------|---------|
| Maildoso | "Free domains" on quarterly plans | Only 8/17/100 domains. Renewal costs $12/yr each. |
| Smartlead | "Unlimited email warmup" | Warmup is free with sequencer. Infrastructure (SmartSenders) costs extra. |
| Instantly | "Unlimited email accounts" | Connect unlimited existing accounts. Buying new ones via SmartSenders costs extra. |
| Warmforge | "1 free warmup slot" | Need $10/slot for each additional. 200 mailboxes ≠ 200 free slots. |
| ScaledMail | "No setup fees" | True — but quote-based pricing means unknown per-mailbox cost at scale. |

---

## 8. Provider Type Breakdown

### SMTP Mailbox Providers (Ranked by Price at ~100 Scale)

| Rank | Provider | Per Mailbox/mo | IP Type | Self-Heal? |
|------|----------|----------------|---------|-----------|
| 1 | Hypertide (Azure SMTP) | $0.50 | Shared tenant | ❌ |
| 2 | ScaledMail SM-SMTP | $0.94 | Isolated tenant | ❌ |
| 3 | MailReef | $1.60 | Dedicated | ❌ |
| 4 | Maildoso SMTP | $1.90-2.50 | IP rotation | ✅ (14-day pause) |
| 5 | Mailforge | $2-3 | Shared pool | ❌ |
| 6 | Infraforge | $3-4 | Dedicated | ❌ |
| 7 | Smartlead SS (MailReef) | $4.50 | Dedicated | ❌ |
| 8 | Mission Inbox | $4.09-6.63 | Dedicated (2-3 IPs) | ❌ |

### Google Workspace Providers (Ranked by Price)

| Rank | Provider | Per Mailbox/mo | Pre-Warmed? | Admin Access? |
|------|----------|----------------|-------------|--------------|
| 1 | Maildoso GW (300 tier) | $2.50 | ❌ | ✅ |
| 2 | Primeforge (promo) | $3.50 | ✅ | ✅ |
| 3 | Maildoso GW (30 tier) | $4.00 | ❌ | ✅ |
| 4 | ScaledMail SM-Google | $4.00 | Partial | ✅ |
| 5 | Primeforge (standard) | $4.50 | ✅ | ✅ |
| 6 | Smartlead SS (Zapmail) | $4.50 | ❌ | ✅ |
| 7 | Instantly SS (Zapmail) | ~$4.50 | ❌ | ✅ |
| 8 | Google direct | $8.40 | ❌ | ✅ |

### Microsoft 365 / Azure Providers (Ranked by Price)

| Rank | Provider | Per Mailbox/mo | Type | Notes |
|------|----------|----------------|------|-------|
| 1 | Hypertide | $0.50 | Azure/Entra | 5K emails/mo limit |
| 2 | ScaledMail SM-Microsoft | $2.40 | MS365 | 49 users/domain |
| 3 | Primeforge (promo) | $3.50 | MS365 | Pre-warmed |
| 4 | Primeforge (standard) | $4.50 | MS365 | Pre-warmed |
| 5 | Smartlead SS (Zapmail/InfraInbox) | $4.50 | Outlook | Third-party |
| 6 | Microsoft 365 direct | $6.00 | MS365 | Direct pricing |

---

## 9. Strategic Pricing Recommendations for coldBirds

### Market Position Analysis

coldBirds needs to price between the **budget tier** ($1-3/mailbox, no isolation/management) and the **premium tier** ($4.50+/mailbox, third-party resold). The sweet spot is **$3-4/mailbox/mo** with the value story being:

> "You're not just buying a mailbox. You're buying 1:1:1:3 isolation + a dedicated VA + 6hr health monitoring + auto-suspend — all included."

### Recommended Pricing Range: $3.00 – $4.50/mailbox/mo

| Scenario | Recommended | Rationale |
|----------|-------------|-----------|
| SMTP mailboxes | $3.00-3.50/mailbox | Premium to Mailforge shared ($2-3), competitive with Infraforge dedicated ($3-4) |
| Google Workspace | $4.00-4.50/mailbox | Matches Primeforge ($4.50) and Smartlead ($4.50), but includes WAY more features |
| Azure/Outlook | $3.50-4.00/mailbox | Premium to Hypertide ($0.50 but capped), competitive with Smartlead ($4.50) |
| Blended average | $3.50/mailbox | Sweet spot for agencies managing mixed infrastructure |

### Volume Discount Tiers (Suggested)

| Tier | Mailboxes | Per Mailbox/mo | Monthly | Includes |
|------|-----------|----------------|---------|----------|
| **Starter** | 20-50 | $4.00 | $80-200 | 1:1:1:3 isolation, VA, health monitoring, auto-suspend |
| **Growth** | 51-150 | $3.50 | $179-525 | Everything in Starter + priority support |
| **Scale** | 151-500 | $3.00 | $453-1,500 | Everything in Growth + custom warmup profiles |
| **Enterprise** | 500+ | Custom | Custom | Everything + dedicated Slack, custom SLA |

### Pricing Attack Matrix

| vs Competitor | coldBirds Price | Their Price | coldBirds Advantage |
|---------------|----------------|-------------|---------------------|
| vs Mailforge ($2-3 shared) | $3.50 | $2-3 | "$0.50-1.50 more buys you dedicated IP isolation (1:1:1:3) + VA + auto-heal. Shared IPs = Russian roulette." |
| vs Infraforge ($3-4 dedicated) | $3.50 | $3-4 | "Same price, but you get a dedicated VA, health monitoring, auto-suspend, 4 sequencers. They give you a mailbox and a bill for $99/IP." |
| vs Maildoso SMTP ($1.90-2.50) | $3.50 | $1.90-2.50 | "$1 more buys 1:1:1:3 isolation + VA + health monitoring across ALL types, not just SMTP." |
| vs Primeforge GW ($4.50) | $4.00 | $4.50 | "Cheaper + 1:1:1:3 isolation + VA + health monitoring. They just give you a GW mailbox." |
| vs Smartlead SS ($4.50) | $3.50 | $4.50 + $39-379 sequencer | "Cheaper per mailbox + free VA (they charge $379/mo). No sequencer lock-in. We integrate with 4." |
| vs Mission Inbox ($4-6.63) | $3.50 | $4.09-6.63 | "Cheaper, better monitoring, dedicated VA, cold-email specialized." |
| vs ScaledMail SMTP ($0.94) | $3.50 | $0.94 | "ScaledMail is setup-only. No monitoring, no auto-suspend, no VA. That $0.94 mailbox is unmanaged." |

### Key Pricing Messages

1. **"$3.50/mailbox. Includes everything."** — Isolation, VA, monitoring, warmup, DNS, 4 sequencers.
2. **"Smartlead charges $4.50/mailbox + $379/mo for a manager. We charge $3.50 and the VA is free."**
3. **"Mailforge gives you a shared IP for $3. We give you a dedicated IP with 1:1:1:3 isolation for $3.50. The $0.50 buys you sleep."**
4. **"Your infrastructure costs should include insurance. Ours does — 6-hour health monitoring + auto-suspend."**

---

## Appendix: Data Sources & Methodology

| Source | URL | Status | Date |
|--------|-----|--------|------|
| MailReef | mailreef.com, mailreef.com/pricing | ✅ Scraped | Jul 2025 |
| Maildoso | getmaildoso.com/pricing, getmaildoso.com/pricing/pricing_new | ✅ Scraped | Jul 2025 |
| Mailforge | mailforge.ai/pricing | ✅ Scraped | Jul 2025 |
| Infraforge | infraforge.ai, infraforge.ai/pricing | ✅ Scraped | Jul 2025 |
| Primeforge | primeforge.ai, primeforge.ai/pricing | ✅ Scraped | Jul 2025 |
| Warmforge | warmforge.ai, warmforge.ai/pricing | ✅ Scraped | Jul 2025 |
| Mission Inbox | missioninbox.com, missioninbox.com/pricing | ✅ Scraped | Jul 2025 |
| Thor's Hammer | thorshammer.email | ❌ JS-heavy (used existing research) | Jul 2025 |
| ScaledMail | scaledmail.com/pricing | ✅ Scraped | Jul 2025 |
| Hypertide | hypertide.com | ❌ JS-heavy (used existing research) | Jul 2025 |
| Instantly | instantly.ai/pricing | ✅ Scraped (sequencer only) | Jul 2025 |
| Smartlead | smartlead.ai/pricing | ✅ Scraped (sequencer + SmartSenders) | Jul 2025 |

**Note**: Thor's Hammer and Hypertide pricing pages are JavaScript-rendered and could not be directly scraped. Data sourced from existing competitor research compiled from earlier analysis sessions.

---

*Report compiled for coldBirds competitive pricing strategy. Update quarterly as competitors adjust pricing.*
