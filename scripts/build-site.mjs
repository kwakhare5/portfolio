import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DATA } from "../data/resume.mjs";
import { THEME_INIT_HASH } from "./build/shell.mjs";
import { renderHomePage } from "./build/pages/home.mjs";
import { renderBuildPage } from "./build/pages/build.mjs";
import { renderPostPage, renderWritingPage } from "./build/pages/writing.mjs";
import { renderPlacePage, renderPlacesPage } from "./build/pages/places.mjs";
import { renderMePage } from "./build/pages/me.mjs";
import { renderNotFoundPage } from "./build/pages/not-found.mjs";
import { renderRobotsTxt, renderRssXml, renderSitemapXml } from "./build/seo.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const STYLES_DIR = path.join(ROOT, "styles");

function buildStylesheet() {
  const files = fs
    .readdirSync(STYLES_DIR)
    .filter((file) => file.endsWith(".css"))
    .sort();
  return files.map((file) => fs.readFileSync(path.join(STYLES_DIR, file), "utf-8").trimEnd()).join("\n\n") + "\n";
}

export { THEME_INIT_HASH };

export function buildAllOutputs() {
  const outputs = new Map();
  outputs.set("css/main.css", buildStylesheet());
  outputs.set("index.html", renderHomePage());
  outputs.set("writing.html", renderWritingPage());
  for (const post of DATA.posts) {
    if (!post.comingSoon) {
      outputs.set(`writing/${post.slug}.html`, renderPostPage(post));
    }
  }
  outputs.set("places.html", renderPlacesPage());
  for (const trip of DATA.places) {
    outputs.set(`places/${trip.slug}.html`, renderPlacePage(trip));
  }
  outputs.set("me.html", renderMePage());
  outputs.set("404.html", renderNotFoundPage());
  for (const project of DATA.featuredProjects) {
    outputs.set(`builds/${project.slug}.html`, renderBuildPage(project));
  }
  outputs.set("robots.txt", renderRobotsTxt());
  outputs.set("sitemap.xml", renderSitemapXml());
  outputs.set("rss.xml", renderRssXml());
  return outputs;
}

function pruneStaleHtml(outputs) {
  let removed = 0;
  for (const subdir of ["writing", "places", "builds"]) {
    const dir = path.join(PUBLIC_DIR, subdir);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".html")) continue;
      const relPath = `${subdir}/${file}`;
      if (!outputs.has(relPath)) {
        fs.unlinkSync(path.join(dir, file));
        removed += 1;
        console.log(`[build:site] Removed stale public/${relPath}`);
      }
    }
  }
  return removed;
}

function main() {
  const outputs = buildAllOutputs();
  for (const [relPath, content] of outputs) {
    const absPath = path.join(PUBLIC_DIR, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, "utf-8");
  }
  pruneStaleHtml(outputs);
  console.log(`[build:site] Wrote ${outputs.size} static files to public/ (CSP sha256-${THEME_INIT_HASH})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}
