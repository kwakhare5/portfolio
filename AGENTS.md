# AGENTS.md - Portfolio

Global rules: read C:\Users\kwakh\.agents\AGENTS.md first. This file adds project-specific rules only.

## 1. What this is
- One-line promise: Personal portfolio for an AI Engineer, with live builds (@kwakhare5).
- Out of scope: Marketing fluff, heavy external backends, unnecessary pass-through wrappers.

## 2. Stack and commands
- Stack: Plain HTML, CSS, and vanilla ES modules (`public/`), self-hosted Geist font, pre-sized WebP assets, Vercel Static Hosting (`vercel.json`) + Vercel Web Analytics.
- Dev server: `pnpm dev` (zero-dep Node static server with clean URLs at `http://127.0.0.1:3000`)
- Test: `pnpm test` (`node --test tests/*.test.mjs`)
- Build HTML / CSS / sitemap: `pnpm build` (`node scripts/build-site.mjs` bundles `styles/*.css` → `public/css/main.css`, stamps `data/resume.mjs` into `public/` + `rss.xml`, and prunes stale HTML in `public/{writing,places,builds}/`)
- Asset prep: `pnpm prep:assets` (`python scripts/prep-assets.py` builds `photos/thumbs/*.webp`)
- Sync GitHub profile README: `pnpm sync:profile` (optional env: `GITHUB_PROFILE_PATH`)

## 3. Project rules
- Data contract: `data/resume.mjs` is the centralized portfolio data source (`Grocer`, `Recall`, `Latch`, `Beam`, `Git for Prompts`). Run `pnpm build` after edits to update `public/*.html` and `public/sitemap.xml`, and `pnpm sync:profile` to sync name, bio, and socials to the GitHub profile README.
- Voice and copy:
  - Plain first-person (`i`) in About/bio and personal origin stories (like Beam); direct everyday English on build pages.
  - Lowercase copy everywhere (prose, headings, nav, summaries, captions, labels, stack, acronyms, shortcuts, 404). Keep only names, cities, and countries normal case in text (not in photo captions): `Karan Wakhare`, `AI Engineer`, build titles (`Grocer`, `Recall`, `Latch`, `Beam`, `Git for Prompts`), Swiggy names (`Swiggy`, `Swiggy Builder Club`, `Swiggy Instamart`, `Swiggy Dineout`, `Swiggy MCP`, `Swiggy Dineout MCP`), friends' names (`Devang (Shiva)`, `Ashmit`, `Arnav Chandak`, `Atharva`), cities (`Pune`, `Nashik`, `Udaipur`, `Lonavala`, `Dubai`, `Abu Dhabi`), and countries (`India`, `Singapore`, `UAE`).
  - Simple, YC-style copy: short, plain sentences and limited words. Save stack names for `built with`.
  - Build pages: 1-line `example` flow in the header, short `# why`, tight bullets under `# what it does` and `# how`.
  - No buzzwords, filler openers, em-dashes (`—`), or hype.
  - Keep UI minimal: if a label, heading, or section adds no value, remove it.
- Design invariants:
  - Light palette uses warm paper `#fdfdfc` with `#141310` / `#35322c` (`--row-title`) / `#5f5a51` ink, `#7a746a` muted, `#b3ada2` `--rule` underlines, and subtle SVG paper grain (`0.08` opacity); dark mode stays `#171717` with `#fafafa` / `#dedede` (`--row-title`) / `#b5b5b5` ink, `#8f8f8f` muted, and `#525252` `--rule`.
  - Heatmap squares use soft emerald opacity steps (`0.20`, `0.40`, `0.65`, `0.85`) without gray outlines.
  - Type scale: `16px` mobile / `17px` `>=640px` (`line-height: 1.6; font-weight: 450; letter-spacing: -0.005em`) for prose, headings, nav, rows, and captions; `22px` mobile / `24px` `>=640px` (`font-weight: 500`) for subpage `h1`; `13/18` sans for heatmap month labels and legend; `13/18` mono for lightbox counter.
  - Home layout: single fixed topbar on every page (`home · writing · places`, active tab underlined, `←` icon before `home` on subpages, clock driven by `DATA.now.city` / `DATA.now.timezone` on home right, theme toggle on all pages); home sections are `about → builds → activity → footer`, with `also me` linked from the About prose to `/me`. Dotted-leader rows use `.rows-spotlight` dimming, diagonal slide-in arrows, and `>=1280px` left-gutter screenshot previews (`640×400` WebP).
  - One share image only (`public/me-og.png`) -> Keep `og:image` pointed at `/me-og.png` on every page; no per-build OG routes.
  - `/places` photos are bare images -> Grouped by trip (`singapore`, `uae`, `india`) with one shared lightbox; no border, radius, background, shadow, numbered badge, or boxed counter behind grid photos or in the lightbox; the count is plain meta text.
  - Minimal icons -> Inline `swiggy.svg` in About prose, inline brand SVGs (GitHub, X, LinkedIn, Gmail) in `find me on`, sun/moon SVG in theme toggle, inline diagonal arrow SVG on build rows and build actions (with green dot for `live` and GitHub mark for `github`), country flags (`🇸🇬`, `🇦🇪`, `🇮🇳`) on `/places` and `/goals`, and plain text controls (`←`, `×`, `‹`, `›`) everywhere else.
  - CSP inline-script hash: `vercel.json` pins the exact SHA-256 hash of `THEME_INIT_SCRIPT` in `scripts/build-site.mjs`; `pnpm test` verifies they stay in sync.

## 4. UI rules
- Dark/Light Mode Sync: Inline `<head>` theme init + `public/js/site.js` (`localStorage` + `prefers-color-scheme`).
- Unified Color Palette: One Notion ink per section (`--notion-terracotta-text` for `# builds`/`# why`/`# story`/`# 2027 checklist`, `--notion-amber-text` for `# what it does`/`# favorites`/`# related`, `--notion-green-text` for `# activity`/`# how`/`# stops`, `--notion-purple-text` for `# places`/`# photos`; `--notion-blue-text` reserved strictly for links). Content text is `--foreground` / `--body` / `--muted-foreground`; structure is `--border`.
- No inline styles. Handle loading, empty, and error states for every async call.

## 5. Surfaces and verification
- Routes: `/` (`index.html`), `/builds/[slug]` (`builds/*.html`), `/writing` (`writing.html` + `/writing/[slug]`), `/places` (`places.html` + `/places/[slug]`), `/me` (`me.html`: `me` — 2027 checklist + countdown, favorites), `/404` (`404.html`). Old `/artifacts`, `/life`, `/goals`, `/collection`, `/now` 301-redirect in `vercel.json`.
- Done check: `pnpm build` + `pnpm test` + local HTTP smoke check pass cleanly.

## 6. Project-specific stops
- Do not reintroduce heavy frameworks, runtime npm dependencies, or backend databases unasked.

## 7. Folder map
- `public/`: Built static HTML pages, bundled `css/main.css`, vanilla JS, self-hosted fonts, icons, WebP thumbnails, original photos, `me-avatar.webp`, `me-og.png`, `favicon.ico`, `robots.txt`, `sitemap.xml`.
- `styles/`: Source CSS partials (`01-base.css`..`07-pages.css`), concatenated into `public/css/main.css` by `pnpm build`.
- `data/`: `resume.mjs` re-export barrel over `site.mjs`, `builds.mjs`, `goals.mjs`, `places.mjs`, `photos.mjs`, `collection.mjs`, `posts.mjs`, and `posts/*.mjs`.
- `scripts/`: `build-site.mjs` runner + `scripts/build/` (`shell.mjs`, `components.mjs`, `seo.mjs`, `pages/*.mjs`), plus `dev-server.mjs`, `sync-profile.mjs`, `profile-readme.mjs`, `prep-assets.py`, `capture-previews.py`.
- `tests/`: `node:test` suites (`github.test.mjs`, `profile-readme.test.mjs`, `site.test.mjs`).
- `.github/workflows/ci.yml`: Runs `node --test tests/*.test.mjs` on pushes to `main`/`feat/**` and PRs.

## 8. Do not touch
- Original images in `public/me-og.png` and `public/photos/*.jpg` without explicit instruction.

## 9. Doc map
- `JOURNAL.md`: Work log and proof of runs.
- `README.md`: Repository overview.
