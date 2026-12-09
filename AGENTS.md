# AGENTS.md - Portfolio

Global rules: read C:\Users\kwakh\.agents\AGENTS.md first. This file adds project-specific rules. It can make global limits stricter, never looser. Do not repeat global rules here.

## 1. What this is
- One-line promise: Personal portfolio for an AI engineer and full stack developer, with live builds and case studies (@kwakhare5).
- What is out of scope: Marketing fluff, heavy external backend architectures, unnecessary pass-through wrappers.

## 2. Stack and commands
- Stack: Next.js 16.5.1 (Turbopack + App Router), React 19.2.8, TypeScript 5.9, Tailwind CSS v4 (`@tailwindcss/postcss` 4.3.3), Vercel Web Analytics, Vitest, Vercel Hosting.
- Install: `pnpm install`
- Dev server: `pnpm dev`
- Test: `pnpm test`
- Build: `pnpm build`
- Lint / typecheck: `pnpm lint` && `pnpm typecheck`
- Database / seed: None
- Environment variable names: None required for core showcase. Optional analytics keys in `.env.local`.

## 3. Project rules
- Data contract: `src/data/resume.ts` is the centralized portfolio data source (`Grocer`, `Outpost`, `Git for Prompts`, `Beam`). Sync via `pnpm sync:profile`.
- Invariants and gotchas:
  - Human Voice & No Slop (Strict): Everything must read cleanly and naturally—use plain first-person ("I") in About/bio (and personal origin stories like Beam), and direct everyday English about the product itself on project pages.
    - No forced templates or robotic symmetry (do not pad builds into identical Problem / Architecture / 5-bullet Highlights blocks; use short natural `# why` and `# how` paragraphs and cut anything repetitive).
    - No buzzwords, filler openers, em-dashes (`—`), or hype; state plainly what it does, why it works that way, and what is still rough or unfinished.
    - Keep UI minimal: if a label, heading, or section adds no real value for the reader, remove it.
  - [2026-12-10] Light palette uses warm paper `#fdfdfc` with `#26241f` / `#4a463f` ink, `#7a746a` muted, `#b3ada2` `--rule` underlines, and subtle SVG paper grain (`0.08` opacity); dark mode stays `#171717` with `#fafafa` / `#d4d4d4` ink and `#525252` `--rule`.
  - [2026-09-29] Solid `emerald-600` 10×10px SVG squares with gray borders looked twice as dark as 12px green text -> Use soft `emerald-500 dark:emerald-400` opacity steps (`/20`, `/40`, `/65`, `/85`) without gray outlines on heatmap squares.
  - [2026-12-10] Type scale: `14px` mobile / `16px` `sm:`+ (`text-sm sm:text-base leading-[1.6] font-[450]`, `-0.005em` tracking) across all readable prose, headings, nav, rows, and captions; `18px` mobile / `22px` `sm:`+ (`font-medium`) only for subpage `h1`; `12/16` mono for build status, heatmap legend, and lightbox counter. Nav and inline prose links use `font-medium` (`500`) with `.link-rule` underlines; action links (`live`, `GitHub`, `see all`, `return home`) use `text-[var(--notion-blue-text)]`.
  - [2026-11-24] Copy casing: official names keep their own spelling (TypeScript, Python, WhatsApp, Instamart, Swiggy Builder Club, Pune) even in lowercase prose.
  - [2026-12-10] Section rhythm: `40px` mobile / `56px` `sm:` / `64px` `md:`+ between sections (`36px`/`48px`/`56px` below the top bar, `36px`/`48px`/`64px` top edge padding), `12px` heading to content -> Text column is `672px` (`720px` box, `px-5 sm:px-6`); `# builds`, `# stack`, and `other builds` use sideways dotted-leader rows on desktop with `.rows-spotlight` sibling text dimming, diagonal slide-in `↗` arrows (visible on touch screens), and crisp `xl:` floating preview cards; socials live inline in About with click-to-copy `email` (`CopyEmail`) and `Pune HH:mm` (`LocalClock`) in the top bar.
  - [2026-11-23] One share image only (`public/me-og.png`) -> Keep `og:image` pointed at `/me-og.png` on every page; no per-build OG routes.
  - [2026-11-24] Artifacts photos are bare images -> No border, radius, background, shadow, numbered badge, or boxed counter behind grid photos or in the lightbox; the count is plain meta text.
  - [2026-12-10] Minimal icons -> Inline brand SVGs (`python.svg`, `typescript.svg`, `swiggy.svg`) in About prose, sun/moon SVG in `ModeToggle`, inline diagonal arrow SVG on build rows and case actions (with green dot for `live` and GitHub mark for `GitHub`), and plain text controls (`←`, `×`, `‹`, `›`) everywhere else.
- Strict types: No `any` or loose casts.
- Never commit secrets, passwords or API keys. Keep them in an untracked `.env` or environment variables.
- Security and privacy rules: Client-side static rendering where possible. No sensitive user data.

## 4. UI rules (only for projects with a UI)
- Design source of truth: Follow clean anti-slop guidelines with minimal architecture. YAGNI.
- Dark/Light Mode Sync: All components must support seamless theme switching via `next-themes` (`defaultTheme="system"`, `enableSystem={true}`).
- Unified Color Palette: One Notion ink per section (`text-[var(--notion-*-text)]`) — shape carries identity, color carries section. Content text is `text-foreground` / `text-muted-foreground`; structure is `border-border`.
- No inline styles. Handle loading, empty and error states for every async call.
- Specialist library skills (`C:\Users\kwakh\.agents\docs\SKILL-CATALOG.md`): `library/stack/vercel-react-best-practices` and `library/ui-and-polish/` (`frontend-ui-engineering`, `animate`, `review-animations`, `accessibility-engineering`).

## 5. Surfaces and verification
- Screen or endpoint map: `/` (main portfolio), `/builds/[slug]` (case studies), `/artifacts`, `/api/contributions` (GitHub contributions).
- Verification skill path: None (use Vitest and local build).
- Done check: `pnpm typecheck` + `pnpm test` + `pnpm build` all pass cleanly.

## 6. Project-specific stops
- Do not introduce runtime backend dependencies or cloud database couplings unasked.

## 7. Folder map
- `src/app/`: Next.js 16 App Router pages (`/`, `builds/[slug]`, `artifacts`, `api/contributions`).
- `src/components/`: Flat UI component files.
- `src/data/`: Static data sources, including `resume.ts`.
- `public/`: Photos, the single avatar (`me.png`), and the share card (`me-og.png`). The tab icon is `src/app/favicon.ico`.
- `scripts/`: Maintenance scripts (e.g., `sync-profile.mjs`).

## 8. Open decisions
- None.

## 9. Do not touch
- Static resume assets and image files in `public/` without explicit instruction.

## 10. Doc map
- `JOURNAL.md`: Work log and proof of runs.
- `README.md`: Repository overview.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
