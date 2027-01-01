# Karan Wakhare | Portfolio

My personal portfolio for an AI Engineer ([karan30.vercel.app](https://karan30.vercel.app)). Plain HTML, CSS, vanilla ES modules, and Vercel static hosting with zero runtime dependencies.

## Routes

- `/`: about, builds, GitHub activity heatmap
- `/builds/[slug]`: `Grocer`, `Recall`, `Latch`, `Beam`, `Git for Prompts`
- `/writing`: short posts (`/writing/[slug]`)
- `/goals`: 2027 goals and 2026 recap
- `/places`: countries, cities, photo gallery, and fullscreen lightbox
- `/collection`: tools, movies, and wishlist
- `/now`: current focus and city

## Run locally

Requires Node.js `>=22.6.0` and `pnpm`.

```bash
pnpm dev
```

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Local static server at `http://127.0.0.1:3000` |
| `pnpm build` | Rebuild `public/*.html`, `robots.txt`, and `sitemap.xml` from `data/resume.mjs` |
| `pnpm test` | Run `node --test tests/*.test.mjs` |
| `pnpm prep:assets` | Generate `public/photos/thumbs/*.webp` (requires Python Pillow) |
| `pnpm sync:profile` | Sync name, bio, and socials to the GitHub profile README |

## License

MIT © 2026 Karan Wakhare
