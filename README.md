<h1 align="center">Karan Wakhare | Portfolio</h1>

<p align="center"><b>A lightweight, zero-dependency portfolio and project showcase built with plain HTML, CSS, and vanilla JavaScript.</b></p>

<p align="center">
  <a href="https://karan30.vercel.app"><img src="https://img.shields.io/badge/Website-karan30.vercel.app-000?style=flat-square&logo=vercel&logoColor=white" alt="Website"></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white" alt="Python">
</p>

---

## Features

- **GitHub Activity Heatmap**: Flat, borderless SVG contribution heatmap fetching rolling 365-day activity from `github-contributions-api.jogruber.de` with response sanitization and 15-minute `sessionStorage` caching.
- **Showcase of AI & Engineering Builds**:
  - **Grocer**: Swiggy Instamart on Telegram.
  - **Recall**: Tracks current decisions from messy threads.
  - **Latch**: Stops AI agents from double-booking.
  - **Beam**: Windows 11 floating pill for daily tools.
  - **Git for Prompts**: Version control and tests for AI prompts.
- **Builds List**: Sideways dotted-leader rows on desktop with slide-in arrows and wide-screen (`>=1280px`) left-gutter text previews linking to each case study (`/builds/<slug>`).
- **About & Socials**: AI Engineer, inline Swiggy mark, click-to-copy email, plus GitHub, X, and LinkedIn links.
- **Top Bar**: `artifacts` link on the left, live Pune 24-hour clock, and system-aware sun/moon theme toggle without flash on load.
- **Project Pages**: 1-line `example` flow, `# why`, `# what it does`, and `# how` with live and GitHub links, `built with` stack, and navigation between builds.
- **Artifacts Gallery**: Pre-sized WebP grid thumbnails with original full-res photos in a keyboard-accessible fullscreen lightbox (`/artifacts`).
- **Self-Hosted Fonts & Static SEO**: Local Geist `.woff2` subsets, `robots.txt`, `sitemap.xml`, custom `404.html`, and strict CSP/security headers in `vercel.json`.

---

## Tech Stack

- **Markup & Styling**: Plain HTML5 + custom CSS (`public/css/main.css`)
- **Interactivity**: Vanilla ES modules (`public/js/site.js`, `heatmap.js`, `lightbox.js`)
- **Fonts**: Self-hosted `Geist` `.woff2` (`public/fonts/`)
- **Hosting & Analytics**: Vercel static hosting (`vercel.json`) + Vercel Web Analytics
- **Tooling**: Node.js `>=22.6.0` (`node --test` + zero-dep generator/dev server) and Python Pillow (`prep-assets.py`)

---

## Getting Started

### Prerequisites

- Node.js >= 22.6.0
- pnpm (or run the `node scripts/...` commands directly)

### Run Local Dev Server

```bash
pnpm dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

---

## Available Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start zero-dependency local static server with clean URLs |
| `pnpm build` | Regenerate static HTML pages and `sitemap.xml` from `data/resume.mjs` |
| `pnpm test` | Run `node --test tests/*.test.mjs` |
| `pnpm prep:assets` | Regenerate `photos/thumbs/*.webp` via Pillow |
| `pnpm sync:profile` | Sync name, bio, and socials into the local GitHub profile README |

---

## License

MIT License © 2026 Karan Wakhare
