# Karan Wakhare | Portfolio

My personal portfolio for an AI Engineer ([karan30.vercel.app](https://karan30.vercel.app)). Plain HTML, CSS, vanilla ES modules, and Vercel static hosting with zero runtime dependencies.

## Routes

- `/`: about, builds, GitHub activity heatmap
- `/builds/[slug]`: `Grocer`, `Recall`, `Latch`, `Beam`, `Git for Prompts`
- `/writing`: short posts (`/writing/[slug]`)
- `/places`: trip index with subtle previews + `/places/[slug]` story pages, photo gallery, and lightbox
- `/me`: `me` — 2027 checklist & countdown, and favorites

## Run locally

Requires Node.js `>=22.6.0` and `pnpm`.

```bash
pnpm dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Local static server at `http://127.0.0.1:3000` |
| `pnpm build` | Bundle `css/main.css`, rebuild `public/*.html`, `robots.txt`, `sitemap.xml`, `rss.xml` from `data/resume.mjs`, and prune stale HTML |
| `pnpm test` | Run `node --test tests/*.test.mjs` |
| `pnpm prep:assets` | Generate `public/photos/thumbs/*.webp` (requires Python Pillow) |
| `pnpm sync:profile` | Sync name, bio, and socials to the GitHub profile README |

## License

MIT © 2027 Karan Wakhare
