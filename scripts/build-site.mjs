import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DATA } from "../data/resume.mjs";
import { THEME_INIT_HASH } from "./build/shell.mjs";
import { renderHomePage } from "./build/pages/home.mjs";
import { renderBuildPage } from "./build/pages/build.mjs";
import { renderGoalsPage } from "./build/pages/goals.mjs";
import { renderPostPage, renderWritingPage } from "./build/pages/writing.mjs";
import { renderPlacesPage } from "./build/pages/places.mjs";
import { renderCollectionPage } from "./build/pages/collection.mjs";
import { renderNowPage } from "./build/pages/now.mjs";
import { renderNotFoundPage } from "./build/pages/not-found.mjs";
import { renderRobotsTxt, renderSitemapXml } from "./build/seo.mjs";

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
  outputs.set("goals.html", renderGoalsPage());
  outputs.set("writing.html", renderWritingPage());
  for (const post of DATA.posts) {
    if (!post.comingSoon) {
      outputs.set(`writing/${post.slug}.html`, renderPostPage(post));
    }
  }
  outputs.set("places.html", renderPlacesPage());
  outputs.set("collection.html", renderCollectionPage());
  outputs.set("now.html", renderNowPage());
  outputs.set("404.html", renderNotFoundPage());
  for (const project of DATA.featuredProjects) {
    outputs.set(`builds/${project.slug}.html`, renderBuildPage(project));
  }
  outputs.set("robots.txt", renderRobotsTxt());
  outputs.set("sitemap.xml", renderSitemapXml());
  return outputs;
}

function main() {
  const outputs = buildAllOutputs();
  for (const [relPath, content] of outputs) {
    const absPath = path.join(PUBLIC_DIR, relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, content, "utf-8");
  }
  console.log(`[build:site] Wrote ${outputs.size} static files to public/ (CSP sha256-${THEME_INIT_HASH})`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main();
}
