import { DATA } from "../../data/resume.mjs";
import { escapeHtml as esc } from "../profile-readme.mjs";

export function renderRssXml() {
  const items = DATA.posts
    .filter((post) => !post.comingSoon)
    .map((post) => {
      const link = `${DATA.url}/writing/${post.slug}`;
      return `    <item>
      <title>${esc(post.title)}</title>
      <link>${esc(link)}</link>
      <guid>${esc(link)}</guid>
      <description>${esc(post.summary)}</description>
      <pubDate>${esc(new Date(post.date).toUTCString())}</pubDate>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(DATA.name)} · writing</title>
    <link>${esc(`${DATA.url}/writing`)}</link>
    <description>short honest posts by ${esc(DATA.name)}</description>
${items}
  </channel>
</rss>
`;
}

export function renderRobotsTxt() {
  return `User-Agent: *\nAllow: /\n\nSitemap: ${DATA.url}/sitemap.xml\n`;
}

export function renderSitemapXml() {
  const lastMod = new Date().toISOString().slice(0, 10);
  const urls = [
    "",
    "/writing",
    ...DATA.posts.filter((post) => !post.comingSoon).map((post) => `/writing/${post.slug}`),
    "/places",
    ...DATA.places.map((trip) => `/places/${trip.slug}`),
    "/me",
    ...DATA.featuredProjects.map((project) => `/builds/${project.slug}`),
  ];

  const entries = urls
    .map(
      (route) => `  <url>
    <loc>${esc(`${DATA.url}${route}`)}</loc>
    <lastmod>${lastMod}</lastmod>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}
