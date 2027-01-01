import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DATA } from "../data/resume.mjs";
import { THEME_INIT_HASH, buildAllOutputs } from "../scripts/build-site.mjs";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const PUBLIC_DIR = path.join(ROOT, "public");

describe("static site build & integrity", () => {
  it("matches generated HTML/robots outputs on disk with zero inline styles", () => {
    const expected = buildAllOutputs();
    for (const [relPath, content] of expected) {
      const fullPath = path.join(PUBLIC_DIR, relPath);
      assert.ok(fs.existsSync(fullPath), `Missing generated file: public/${relPath}`);
      if (relPath !== "sitemap.xml") {
        assert.equal(fs.readFileSync(fullPath, "utf-8"), content, `Stale file: public/${relPath}`);
      }
      if (relPath.endsWith(".html")) {
        assert.equal(/\sstyle="/i.test(content), false, `Unexpected inline style in ${relPath}`);
      }
    }
  });

  it("preserves required static assets, WebP thumbnails, and self-hosted fonts", () => {
    const requiredFiles = [
      "favicon.ico",
      "icon-96.png",
      "me-avatar.webp",
      "me-og.png",
      "googled608787966abdc5e.html",
      "css/main.css",
      "js/site.js",
      "js/heatmap.js",
      "js/lightbox.js",
      "icons/swiggy.svg",
      "fonts/geist-latin.woff2",
      "fonts/geist-latin-ext.woff2",
    ];

    for (const rel of requiredFiles) {
      assert.ok(fs.existsSync(path.join(PUBLIC_DIR, rel)), `Missing asset: public/${rel}`);
    }

    for (const photo of DATA.photos) {
      assert.ok(
        fs.existsSync(path.join(PUBLIC_DIR, photo.url.replace(/^\//, ""))),
        `Missing photo: ${photo.url}`,
      );
      assert.ok(
        fs.existsSync(path.join(PUBLIC_DIR, photo.thumbUrl.replace(/^\//, ""))),
        `Missing thumb: ${photo.thumbUrl}`,
      );
    }
  });

  it("keeps vercel.json CSP hash and GitHub API allowlist aligned with generated HTML", () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf-8"));
    assert.equal(vercelConfig.framework, null);
    assert.equal(vercelConfig.buildCommand, null);
    assert.equal(vercelConfig.outputDirectory, "public");
    assert.equal(vercelConfig.cleanUrls, true);

    const catchAllRule = vercelConfig.headers.find((rule) => rule.source === "/(.*)");
    assert.ok(catchAllRule, "Missing /(.*) header rule in vercel.json");

    const cspHeader = catchAllRule.headers.find((h) => h.key === "Content-Security-Policy");
    assert.ok(cspHeader, "Missing CSP header");
    assert.ok(
      cspHeader.value.includes(`'sha256-${THEME_INIT_HASH}'`),
      "CSP script-src hash does not match THEME_INIT_SCRIPT",
    );
    assert.ok(
      cspHeader.value.includes("https://github-contributions-api.jogruber.de"),
      "CSP connect-src must allow GitHub contributions API",
    );
  });

  it("includes all routes in sitemap.xml and omits removed artifacts route", () => {
    const sitemap = fs.readFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), "utf-8");
    const home = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf-8");
    assert.equal(/artifacts/i.test(home), false, "index.html must not contain artifacts");
    assert.ok(sitemap.includes(`<loc>${DATA.url}</loc>`));
    assert.ok(sitemap.includes(`<loc>${DATA.url}/writing</loc>`));
    assert.ok(sitemap.includes(`<loc>${DATA.url}/places</loc>`));
    assert.ok(sitemap.includes(`<loc>${DATA.url}/me</loc>`));
    assert.equal(sitemap.includes("/artifacts"), false, "sitemap must not include /artifacts");
    assert.equal(sitemap.includes("/life"), false, "sitemap must not include /life");
    assert.equal(sitemap.includes("/goals"), false, "sitemap must not include /goals");
    assert.equal(sitemap.includes("/collection"), false, "sitemap must not include /collection");
    assert.equal(sitemap.includes("/now"), false, "sitemap must not include /now");
    for (const trip of DATA.places) {
      assert.ok(sitemap.includes(`<loc>${DATA.url}/places/${trip.slug}</loc>`));
    }
    for (const post of DATA.posts.filter((p) => !p.comingSoon)) {
      assert.ok(sitemap.includes(`<loc>${DATA.url}/writing/${post.slug}</loc>`));
    }
    for (const project of DATA.featuredProjects) {
      assert.ok(sitemap.includes(`<loc>${DATA.url}/builds/${project.slug}</loc>`));
    }
  });
});
