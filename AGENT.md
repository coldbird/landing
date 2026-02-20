# AGENT — Coldbirds Landing Page

> Task tracker and action log for the AI agent working on this project.
> Read this file at the start of every session to resume context.

---

## Current Focus

**Phase**: Initial Setup  
**Priority**: Define landing page content and build out sections.

## TODO

### Pending

- [ ] Define landing page sections (Hero, Features, CTA, Footer, etc.)
- [ ] Replace boilerplate `page.tsx` with actual Coldbirds content
- [ ] Update `layout.tsx` metadata (title, description, OG tags)
- [ ] Create shared components folder (`src/components/`)
- [ ] Add brand assets (logo, images) to `public/` ✅ (assets added, need integration)
- [ ] Set up color palette / design tokens in `globals.css`
- [ ] Add favicon and social preview image

### In Progress

_Nothing in progress._

### Completed

- [x] Project scaffolded with Next.js 16, Tailwind CSS 4, TypeScript (2026-02-19)
- [x] Created `.github/copilot-instructions.md` for coding preferences (2026-02-19)
- [x] Created `MEMORY.md` for persistent project context (2026-02-19)
- [x] Created `AGENT.md` for task tracking (2026-02-19)
- [x] Added detailed agent identity & role (CSS, TS, Next.js, TDD, SOLID) (2026-02-19)
- [x] Added quality gates, pixel-perfect workflow, TDD strategy sections (2026-02-19)
- [x] Updated ESLint config — `no-unused-vars` error-level enforced (2026-02-19)
- [x] Switched fonts from Geist to Poppins (300–700 weights) (2026-02-19)
- [x] Confirmed lucide-react installed as icon library (2026-02-19)
- [x] Renamed all Figma-exported assets in `public/assets/` to descriptive kebab-case names (2026-02-19)
- [x] Added styled navbar with updated CTA buttons and icon (2026-02-20)

## Session Log

### 2026-02-19 — Session 1

- Reviewed fresh project scaffold (Next.js 16.1.6 + React 19.2.3 + Tailwind 4)
- Created three context files:
  - `.github/copilot-instructions.md` — coding style, conventions, do's/don'ts
  - `MEMORY.md` — project state, decisions, edit preferences
  - `AGENT.md` — task tracker and session log
- Default boilerplate is untouched; ready for content implementation.

### 2026-02-19 — Session 2

- Added comprehensive agent identity & role to `copilot-instructions.md`:
  - CSS & Visual Precision, TypeScript, Next.js, TDD with Jest, SOLID Principles.
  - Quality gates (tsc, lint, test, visual diff) after every feature.
  - Pixel-perfect responsive workflow with breakpoint targets.
  - TDD strategy with Jest + React Testing Library.
- Updated ESLint config to enforce `no-unused-vars` at error level.
- Updated `MEMORY.md` with new decisions.

### 2026-02-19 — Session 3

- Switched font from Geist Sans/Mono to **Poppins** (weights 300, 400, 500, 600, 700).
- Updated `layout.tsx` — Poppins via `next/font/google` with `--font-poppins` CSS var.
- Updated `globals.css` — `--font-sans` now maps to `--font-poppins`, removed `--font-mono`.
- Confirmed `lucide-react@0.575.0` already installed in `package.json`.
- Quality gates passed: `tsc --noEmit` ✓, `npm run lint` ✓.

### 2026-02-19 — Session 4

- Inspected all 15 assets exported from Figma in `public/assets/`.
- Renamed 12 SVGs and 1 PNG from generic Figma names to descriptive kebab-case:
  - `Vector.svg` → `icon-user.svg` (user silhouette)
  - `Vector-1.svg` → `icon-calendar.svg` (calendar grid)
  - `Vector-2.svg` → `decoration-swoosh.svg` (curved underline)
  - `Vector-3.svg` → `blob-blue.svg` (blue gradient blob)
  - `Vector-4.svg` → `circle-blue-glow.svg` (translucent circle)
  - `Email.svg` → `icon-email-large.svg` (envelope icon)
  - `bubble.svg` → `bubble-blue.svg` (kept similar, added prefix)
  - `logo-rectangle.svg` → `logo-coldbirds.svg` (brand logo)
  - `service.svg` → `illustration-services.svg` (services diagram)
  - `announce-voice-svgrepo-com 1.svg` → `icon-megaphone.svg`
  - `email-message-svgrepo-com 1.svg` → `icon-email-message.svg`
  - `sale-tag-for-online-shops-svgrepo-com 1.svg` → `icon-sale-tag.svg`
  - `coldbirds-landing.png` → `design-landing-page.png` (design mockup)
- Updated `MEMORY.md` with full asset inventory.

### 2026-02-20 — Session 1

- Rebuilt `Navbar.tsx` with 1500px container, 94px height, shadowed card styling, and updated CTA buttons.
- Added global typography utility classes (`.heading-hero`, `.text-subtitle`) in `globals.css`.
- Added Tailwind config for `font-poppins` and reduced Poppins weights to 400/600 in `layout.tsx`.

## How to Use These Files

| File                              | Purpose                                        | When to Read         |
| --------------------------------- | ---------------------------------------------- | -------------------- |
| `.github/copilot-instructions.md` | Code style rules and conventions                | Before writing code  |
| `MEMORY.md`                       | Project state, decisions, preferences           | Start of session     |
| `AGENT.md`                        | Task list, progress, session history            | Start of session     |

## Rules for the Agent

1. **Always read** `MEMORY.md` and `AGENT.md` at the start of a session.
2. **Update `AGENT.md`** after completing tasks — move items, add session log entries.
3. **Update `MEMORY.md`** when decisions are made or preferences change.
4. **Follow `.github/copilot-instructions.md`** for all code generation.
5. **Don't duplicate work** — check completed items before starting.
