# AGENTS.md - Portfolio

Global rules: read C:\Users\kwakh\.agents\AGENTS.md first. This file adds project-specific rules only.

## 1. What this is
- Personal portfolio for an AI Engineer, with live builds (@kwakhare5).
- Zero frameworks, zero runtime npm dependencies, no backend databases, no marketing fluff or pass-through wrappers.

## 2. Stack and commands
- Stack: Plain HTML, CSS, vanilla ES modules (`public/`), self-hosted Geist font, WebP assets, Vercel Static Hosting (`vercel.json`) + Vercel Web Analytics.
- Dev: `pnpm dev` (`http://127.0.0.1:3000`, clean URLs)
- Build: `pnpm build` (bundles `styles/*.css` → `public/css/main.css`, stamps `data/resume.mjs` into `public/` + `rss.xml`, prunes stale HTML in `public/{writing,places,builds}/`)
- Test: `pnpm test` (`node --test tests/*.test.mjs`)
- Asset prep: `pnpm prep:assets` (`python scripts/prep-assets.py`)
- Sync GitHub README: `pnpm sync:profile` (optional env: `GITHUB_PROFILE_PATH`)

## 3. Project rules
- Data contract: `data/resume.mjs` is the single source of truth (`Grocer`, `Recall`, `Latch`, `Beam`, `Git for Prompts`).
- Voice and writing:
  - Plain first-person (`i`), direct everyday English. No buzzwords, filler openers, hype, or em-dashes (`—`). Save stack names for `built with`.
  - Natural writing flow: write like a real person telling a story so the reader feels it smoothly — connect related thoughts instead of chopping them into stiff, clipped sentences, and never sacrifice natural rhythm just to save a word.
  - Writing from narration: log raw spoken notes to `.scratch/writing-notes.md` (gitignored), then edit down to only the sharpest, most important points in my raw tone — clean grammar and flow, zero bloat or filler details.
  - Lowercase everywhere (prose, headings, nav, summaries, captions, labels, stack, acronyms, shortcuts, 404). Keep normal case only for proper nouns in text (not photo captions): people's names, role titles (`AI Engineer`), your build titles, product/brand names, cities, and countries.
  - Linking rule: link only things that belong to you (your pages, builds, trips, profiles) and programs you're part of. Leave all third-party tools, products, and external references plain text unless explicitly asked to link them.
  - Build pages: 1-line `example` flow in header, short `# why`, tight bullets under `# what it does` and `# how`.
- UI & design invariants:
  - Keep UI minimal: if a label, heading, or section adds no value, remove it.
  - Warm paper light mode / dark mode via inline `<head>` theme init + `public/js/site.js` (`localStorage` + `prefers-color-scheme`). No inline styles; handle loading, empty, and error states for async calls.
  - One Notion ink per section (`--notion-terracotta-text` for `# builds`/`# why`/`# story`/`# 2027 checklist`, `--notion-amber-text` for `# what it does`/`# favorites`/`# related`, `--notion-green-text` for `# activity`/`# how`/`# stops`, `--notion-purple-text` for `# places`/`# photos`; `--notion-blue-text` strictly for links).
  - Exact visual tokens live in `styles/*.css`; heatmap uses borderless emerald steps.
  - Home topbar: `home · writing · places` (active underlined, `←` on subpages, clock from `DATA.now.city` / `DATA.now.timezone` on home right, theme toggle everywhere); home order is `about → builds → activity → footer`.
  - One share image only (`public/me-og.png`) on every page.
  - `/places` photos are bare images with one shared lightbox (no borders, radii, shadows, or boxed counters).
  - Minimal icons: `swiggy.svg` in About, brand SVGs in `find me on`, sun/moon toggle, diagonal row arrows, country flags on `/places`, plain text controls elsewhere.
  - `vercel.json` pins the SHA-256 hash of `THEME_INIT_SCRIPT` in `scripts/build/shell.mjs` (`pnpm test` verifies sync).

## 4. Routes and checks
- Routes: `/` (`index.html`), `/builds/[slug]`, `/writing` (+ `/writing/[slug]`), `/places` (+ `/places/[slug]`), `/me` (`me` — 2027 checklist + countdown, favorites), `/404`. Old `/artifacts`, `/life`, `/goals`, `/collection`, `/now` 301-redirect in `vercel.json`.
- Done check: `pnpm build` + `pnpm test` + local HTTP smoke check pass cleanly.

## 5. Folder map
- `data/`: `resume.mjs` barrel over site, builds, goals, places, photos, collection, and posts.
- `scripts/`: `build-site.mjs`, page/shell/SEO builders in `scripts/build/`, dev server, profile sync, asset prep.
- `styles/`: CSS partials bundled into `public/css/main.css`.
- `public/`: Built static site, JS, fonts, icons, WebP thumbnails, original photos, `me-og.png`, `robots.txt`, `sitemap.xml`, `rss.xml`.
- `tests/`: `node:test` suites.
- `.github/workflows/ci.yml`: Runs `node --test tests/*.test.mjs` on `main`/`feat/**` and PRs.

## 6. Do not touch
- Original images in `public/me-og.png` and `public/photos/*.jpg` without explicit instruction.

## 7. Docs
- `JOURNAL.md`: Work log and proof of runs.
- `README.md`: Repository overview.
