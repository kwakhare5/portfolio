# AGENTS.md - Portfolio

Global rules: read C:\Users\kwakh\.agents\AGENTS.md first. This file adds project-specific rules. It can make global limits stricter, never looser. Do not repeat global rules here.

## 1. What this is
- One-line promise: Personal portfolio for an AI engineer and full stack developer, with live builds and case studies (@kwakhare5).
- What is out of scope: Marketing fluff, heavy external backend architectures, unnecessary pass-through wrappers.

## 2. Stack and commands
- Stack: Plain HTML, CSS, and vanilla ES modules (`public/`), self-hosted Geist font, pre-sized WebP assets, Vercel Static Hosting (`vercel.json`) + Vercel Web Analytics.
- Dev server: `pnpm dev` (zero-dep Node static server with clean URLs at `http://127.0.0.1:3000`)
- Test: `pnpm test` (`node --test tests/*.test.mjs`)
- Build HTML / sitemap: `pnpm build` (`node scripts/build-site.mjs` stamps `data/resume.mjs` into `public/`)
- Asset prep: `pnpm prep:assets` (`python scripts/prep-assets.py` builds `photos/thumbs/*.webp`)
- Sync GitHub profile README: `pnpm sync:profile`
- Database / seed: None
- Environment variable names: None required.

## 3. Project rules
- Data contract: `data/resume.mjs` is the centralized portfolio data source (`Grocer`, `Recall`, `Beam`, `Git for Prompts`). Run `pnpm build` after edits to update `public/*.html` and `public/sitemap.xml`, and `pnpm sync:profile` to update the GitHub profile README.
- Invariants and gotchas:
  - Human Voice & No Slop (Strict): Everything must read cleanly and naturally—use plain first-person ("I") in About/bio (and personal origin stories like Beam), and direct everyday English about the product itself on project pages.
    - Simple, YC-style copy everywhere (all pages, whole project): use short, plain sentences and limited words so any visitor understands it in seconds. No unnecessary jargon, model names, internal flags, or dense technical terms unless essential (save stack names for `built with`).
    - Keep build pages scannable and natural: a 1-line `example` flow in the header, short `# why`, and tight bullet points under `# what it does` and `# how`. Cut anything repetitive.
    - No buzzwords, filler openers, em-dashes (`—`), or hype; state plainly what it does, why it works that way, and what is still rough or unfinished.
    - Keep UI minimal: if a label, heading, or section adds no real value for the reader, remove it.
  - [2026-12-10] Light palette uses warm paper `#fdfdfc` with `#26241f` / `#4a463f` ink, `#7a746a` muted, `#b3ada2` `--rule` underlines, and subtle SVG paper grain (`0.08` opacity); dark mode stays `#171717` with `#fafafa` / `#d4d4d4` ink and `#525252` `--rule`.
  - [2026-09-29] Solid `emerald-600` 10×10px SVG squares with gray borders looked twice as dark as 12px green text -> Use soft emerald opacity steps (`0.20`, `0.40`, `0.65`, `0.85`) without gray outlines on heatmap squares.
  - [2026-12-10] Type scale: `14px` mobile / `16px` `>=640px` (`line-height: 1.6; font-weight: 450; letter-spacing: -0.005em`) across all readable prose, headings, nav, rows, and captions; `18px` mobile / `22px` `>=640px` (`font-weight: 500`) only for subpage `h1`; `12/16` mono for build status, heatmap legend, and lightbox counter.
  - [2026-11-24] Copy casing: official names keep their own spelling (TypeScript, Python, WhatsApp, Instamart, Swiggy Builder Club, Pune) even in lowercase prose.
  - [2026-12-10] Section rhythm (`unvalley.me`-aligned): `48px` mobile / `64px` `>=640px` between sections (`32px` mobile / `48px` `>=640px` below the top bar, `40px` mobile / `72px` `>=640px` top edge padding, `40px`/`48px` bottom padding, `16px`/`24px` side padding), `8px` heading to content, `4px` row pad + `4px` row gap, `48px`/`52px` avatar matching name/role block -> Text column is `672px` (`720px` box); `# builds`, `# stack`, and `other builds` use sideways dotted-leader rows on desktop with `.rows-spotlight` sibling text dimming, diagonal slide-in arrows (visible on touch screens), and crisp `>=1280px` borderless left-gutter `oneLiner` previews; socials live inline in About with click-to-copy `email` and `Pune HH:mm` in the top bar.
  - [2026-11-23] One share image only (`public/me-og.png`) -> Keep `og:image` pointed at `/me-og.png` on every page; no per-build OG routes.
  - [2026-11-24] Artifacts photos are bare images -> No border, radius, background, shadow, numbered badge, or boxed counter behind grid photos or in the lightbox; the count is plain meta text.
  - [2026-12-10] Minimal icons -> Inline brand SVGs (`python.svg`, `typescript.svg`, `swiggy.svg`) in About prose, sun/moon SVG in theme toggle, inline diagonal arrow SVG on build rows and case actions (with green dot for `live` and GitHub mark for `GitHub`), and plain text controls (`←`, `×`, `‹`, `›`) everywhere else.
  - [2026-12-10] CSP inline-script hash: `vercel.json` pins the exact SHA-256 hash of `THEME_INIT_SCRIPT` in `scripts/build-site.mjs`; `pnpm test` verifies they stay in sync.
- Never commit secrets, passwords or API keys. Keep them in an untracked `.env` or environment variables.
- Security and privacy rules: Static HTML only. No sensitive user data.

## 4. UI rules (only for projects with a UI)
- Design source of truth: Follow clean anti-slop guidelines with minimal architecture. YAGNI.
- Dark/Light Mode Sync: Inline `<head>` theme init + `public/js/site.js` (`localStorage` + `prefers-color-scheme`).
- Unified Color Palette: One Notion ink per section (`--notion-terracotta-text` for `# builds`/`# why`, `--notion-amber-text` for `# stack`, `--notion-green-text` for `# activity`/`# how`, `--notion-purple-text` for `# artifacts`; `--notion-blue-text` reserved strictly for links). Content text is `--foreground` / `--body` / `--muted-foreground`; structure is `--border`.
- No inline styles. Handle loading, empty and error states for every async call.

## 5. Surfaces and verification
- Screen or endpoint map: `/` (`index.html`), `/builds/[slug]` (`builds/*.html`), `/artifacts` (`artifacts.html`), `/404` (`404.html`).
- Done check: `pnpm build` + `pnpm test` + local HTTP smoke check pass cleanly.

## 6. Project-specific stops
- Do not reintroduce heavy frameworks, runtime npm dependencies, or backend databases unasked.

## 7. Folder map
- `public/`: Static HTML pages, CSS, vanilla JS, self-hosted fonts, icons, WebP thumbnails, original photos, `me-avatar.webp`, `me-og.png`, `favicon.ico`, `robots.txt`, `sitemap.xml`.
- `data/`: `resume.mjs` centralized portfolio data.
- `scripts/`: `build-site.mjs`, `dev-server.mjs`, `sync-profile.mjs`, `profile-readme.mjs`, `prep-assets.py`.
- `tests/`: `node:test` suites (`github.test.mjs`, `profile-readme.test.mjs`, `site.test.mjs`).

## 8. Open decisions
- None.

## 9. Do not touch
- Original images in `public/me-og.png` and `public/photos/*.jpg` without explicit instruction.

## 10. Doc map
- `JOURNAL.md`: Work log and proof of runs.
- `README.md`: Repository overview.
