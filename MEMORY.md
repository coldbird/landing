# MEMORY — Coldbirds Landing Page

> Persistent memory for code edit preferences, decisions, and context.
> Updated as the project evolves.

---

## Project State

- **Created**: 19 Feb 2026
- **Status**: Fresh scaffold — default Next.js 16 template, no custom content yet.
- **Current page**: `src/app/page.tsx` has default Next.js boilerplate.
- **Layout**: `src/app/layout.tsx` uses Poppins font (weights 400–600).
- **Styling**: Tailwind CSS 4 with CSS variables for `--background` and `--foreground`.

## Tech Stack Snapshot

| Layer       | Choice                          |
| ----------- | ------------------------------- |
| Framework   | Next.js 16.1.6 (App Router)    |
| React       | 19.2.3 + React Compiler        |
| Styling     | Tailwind CSS 4                  |
| Fonts       | Poppins (300, 400, 500, 600, 700) |
| Icons       | lucide-react                    |
| TypeScript  | 5.x (strict mode)              |
| Linting     | ESLint 9 + eslint-config-next + no-unused-vars error |

## Decisions Log

| Date       | Decision                                    | Reason                          |
| ---------- | ------------------------------------------- | ------------------------------- |
| 2026-02-19 | Project initialized with create-next-app    | Clean starting point            |
| 2026-02-19 | React Compiler enabled in next.config.ts    | Automatic optimizations         |
| 2026-02-19 | Tailwind CSS 4 chosen                        | Modern utility-first styling    |
| 2026-02-19 | Agent identity defined (CSS/TS/Next/TDD/SOLID) | Consistent high-quality output  |
| 2026-02-19 | Quality gates enforced after every feature    | Catch issues early              |
| 2026-02-19 | ESLint `no-unused-vars` set to error         | Zero dead code tolerance        |
| 2026-02-19 | TDD strategy with Jest + RTL adopted          | Test behaviour, not internals   |
| 2026-02-19 | Switched from Geist to Poppins font           | Design preference               |
| 2026-02-19 | lucide-react added as icon library            | Consistent, tree-shakeable icons|
| 2026-02-20 | Added `tailwind.config.ts` with `font-poppins` | Reusable typography utility     |
| 2026-02-20 | Added global typography classes in `globals.css` | Match design typography specs |

## Edit Preferences

- **Incremental edits**: Prefer small, focused changes over large rewrites.
- **Component extraction**: Extract reusable pieces early rather than refactoring later.
- **Styling approach**: Tailwind utility classes inline; no CSS modules.
- **Dark mode**: Always include `dark:` variants when adding visual styles.
- **Responsiveness**: Mobile-first approach using Tailwind breakpoints (`sm:`, `md:`, `lg:`).

## Known Issues

_None yet._

## Notes

- The project is under the `elitale` org — keep branding/naming consistent.
- Landing page purpose and content are yet to be defined.
- Design mockup available at `public/assets/design-landing-page.png`.

## Assets Inventory (`public/assets/`)

| File                        | Type | Description                              |
| --------------------------- | ---- | ---------------------------------------- |
| `logo-coldbirds.svg`        | SVG  | ColdBirds brand logo (rectangular)       |
| `illustration-services.svg` | SVG  | Services section — dashed circle, icons  |
| `icon-user.svg`             | SVG  | User/person silhouette (64×64)           |
| `icon-calendar.svg`         | SVG  | Calendar grid icon (64×71)               |
| `icon-email-large.svg`      | SVG  | Envelope icon (92×92)                    |
| `icon-email-message.svg`    | SVG  | Email/mailbox colored icon (140×140)     |
| `icon-megaphone.svg`        | SVG  | Megaphone/announcement icon (138×138)    |
| `icon-sale-tag.svg`         | SVG  | Sale price tag icon (100×100)            |
| `decoration-swoosh.svg`     | SVG  | Decorative curved underline (124×53)     |
| `blob-blue.svg`             | SVG  | Amorphous blue blob (radial gradient)    |
| `circle-blue-glow.svg`      | SVG  | Translucent blue circle (80×80)          |
| `bubble-blue.svg`           | SVG  | Large blue bubble (210×210, 0.2 opacity) |
| `design-landing-page.png`   | PNG  | Full landing page design mockup          |
| `cloud.png`                 | PNG  | Cloud image                              |
| `providers.png`             | PNG  | Provider logos/brands                    |
