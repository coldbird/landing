# Home (`/`) redesign — simpler + more beautiful

Scope locked with user:
- **Restructure + polish** the dark sequencer landing (`/`).
- **Condense** the 7 feature pillars into 2–3 full showcases + a compact grid.
- **Keep** the auto-open booking popup as-is.

Design direction (from `.github/prompts/ui-ux-pro-max` → Modern Dark / Cinema):
- Ambient light blobs, glassmorphism, radius 16–24, accent glow behind primary CTA.
- Easing already in use: `cubic-bezier(0.16,1,0.3,1)`.
- Landing guidance: scannable feature grid, one message per card, social proof before CTA, strong CTA repetition.

## Structure: 16 → ~9 blocks
1. Hero — polish (ambient blobs, tighter rhythm)
2. ProviderStrip (`#providers`) — light polish
3. **FeatureShowcaseSection** (`#features`) — NEW: shared header + 3 full pillars (sequences, ai, unibox)
4. **CapabilitiesSection** (`#developers`) — NEW: featured dev/API card (keeps code snippet) + 2×2 compact grid (safe-sending, deliverability, list-hygiene, analytics)
5. HowItWorksSection (`#how-it-works`) — polish
6. DifferentiatorSection — polish (keep; has test)
7. TrustSection — polish (keep)
8. PricingSection (`#pricing`) — polish
9. FaqSection — keep
10. FinalCtaSection — polish

## Anchors to preserve
`#features`, `#pricing`, `#how-it-works`, `#providers`, `#developers`

## Files
- NEW: `src/components/home/FeatureShowcaseSection.tsx`
- NEW: `src/components/home/CapabilitiesSection.tsx`
- EDIT: `src/app/page.tsx` (reorder + imports)
- EDIT: `src/app/globals.css` (ambient blob + grid utilities)
- EDIT: `src/components/layout/Navbar.tsx` (remove `console.log({theme})`)
- DELETE (folded, only used in page.tsx): SequencesSection, AiSection, UniboxSection, SafeSendingSection, DeliverabilitySection, ListHygieneSection, AnalyticsSection, DevPlatformSection

## Guardrails
- Do NOT touch `/infra`, `src/components/sections/**`, `src/config/content.ts`.
- No new npm deps — pure Tailwind/CSS + existing reveal system.
- Quality gates: `npx tsc --noEmit`, scoped `npx eslint`, `npx jest`.
