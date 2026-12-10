# Karan Wakhare — Portfolio & Projects Showcase

A high-performance, modern developer portfolio and project showcase built with Next.js 16 (App Router + Turbopack), React 19, Tailwind CSS v4, and TypeScript.

---

## 🚀 Key Features

- **GitHub Activity Heatmap**: Flat, borderless SVG contribution heatmap rendering rolling 365-day activity from GitHub via `/api/contributions`.
- **Showcase of AI & Engineering Builds (2026)**:
  - **Beam**: Offline Windows 11 taskbar pill for music, files, timers, and your calendar.
  - **Grocer**: WhatsApp grocery assistant verifying orders against live Swiggy Instamart inventory via MCP and suggesting swaps for out-of-stock items.
  - **Git for Prompts**: Version control and offline evals for AI prompts with diffs and multi-model test runs.
  - **Outpost**: Restock planner for quick-commerce stores with human-in-the-loop approval.
- **Builds List**: Sideways dotted-leader rows on desktop with slide-in arrows and wide-screen hover preview cards linking to each case study.
- **About & Socials**: AI engineer and full stack developer, inline Python, TypeScript, and Swiggy brand marks, click-to-copy email, plus GitHub, X, and LinkedIn links.
- **Top Bar**: Anchor nav, live Pune 24-hour clock, and system-aware sun/moon theme toggle.
- **Project Pages**: Short build notes (`# why` and `# how`) with live and GitHub links, stack, and navigation between builds.
- **Artifacts Gallery**: Interactive photo gallery with keyboard navigation and fullscreen lightbox.
- **Stack & Tooling**: 4-row dotted-leader stack (`Languages`, `Frameworks`, `AI`, `Data`), rendered from `src/data/resume.ts`.
- **SEO & Discoverability**: Dynamic XML sitemap (`/sitemap.xml`), `robots.txt`, and one share image (`me-og.png`).
- **Theme Switching**: System-aware dark/light mode via a sun/moon icon toggle.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16.5.1 (App Router + Turbopack)
- **UI Library**: React 19.2.8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations**: CSS keyframes & transitions
- **Analytics**: Vercel Web Analytics (`@vercel/analytics`)
- **Testing**: Vitest
- **Language**: TypeScript 5.9

---

## 💻 Getting Started

### Prerequisites

- Node.js >= 22.6.0
- pnpm

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/kwakhare5/portfolio.git
cd portfolio
pnpm install
```

### 2. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start Next.js development server with Turbopack |
| `pnpm build` | Build optimized production bundle & static pages |
| `pnpm start` | Start production server |
| `pnpm test` | Run Vitest once |
| `pnpm typecheck` | Type-check with TypeScript |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint with autofix |
| `pnpm sync:profile` | Sync project data into the local GitHub profile README |

---

## 📄 License

MIT License © 2026 Karan Wakhare
