# Karan Wakhare — Portfolio & Projects Showcase

A high-performance, modern developer portfolio and project showcase built with Next.js 16 (App Router + Turbopack), React 19, Tailwind CSS v4, and TypeScript.

---

## 🚀 Key Features

- **GitHub Activity Heatmap**: Flat, borderless SVG contribution heatmap rendering rolling 365-day activity from GitHub via `/api/contributions`.
- **Showcase of AI & Engineering Builds (2026)**:
  - **Beam**: Windows 11 capsule for live music controls, a file shelf, a countdown, and a calendar, working offline.
  - **Grocer**: WhatsApp grocery assistant verifying orders against live Swiggy Instamart inventory via MCP and suggesting swaps for out-of-stock items.
  - **Git for Prompts**: Git-style version control for AI prompts with commit histories, token diffing, and multi-model evals.
  - **Outpost**: Quick-commerce inventory replenishment decision engine forecasting stockouts and routing inter-store transfers with human-in-the-loop approval.
- **Builds List**: Sideways dotted-leader rows on desktop linking to each case study.
- **About & Socials**: AI engineer and full stack developer, inline TypeScript, Python, and Swiggy brand marks, plus GitHub, X, LinkedIn, and email links.
- **Project Case Studies**: Indexable pages for each build with the problem, architecture, and engineering highlights.
- **Artifacts Gallery**: Interactive photo gallery with keyboard navigation and fullscreen lightbox.
- **Stack & Tooling**: 4-row dotted-leader stack (`Languages`, `Frameworks`, `AI`, `Data`), rendered from `src/data/resume.ts`.
- **SEO & Discoverability**: Dynamic XML sitemap (`/sitemap.xml`), `robots.txt`, and one share image (`me-og.png`).
- **Theme Switching**: System-aware dark/light mode with manual override.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16.3.2 (App Router + Turbopack)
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
