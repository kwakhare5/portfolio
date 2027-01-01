import { DATA } from "../../data/resume.mjs";
import { escapeHtml as esc } from "../profile-readme.mjs";

export function renderRobotsTxt() {
  return `User-Agent: *\nAllow: /\n\nSitemap: ${DATA.url}/sitemap.xml\n`;
}

export function renderSitemapXml() {
  const lastMod = new Date().toISOString().slice(0, 10);
  const urls = [
    "",
    "/goals",
    "/writing",
    ...DATA.posts.filter((post) => !post.comingSoon).map((post) => `/writing/${post.slug}`),
    "/places",
    "/collection",
    "/now",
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
