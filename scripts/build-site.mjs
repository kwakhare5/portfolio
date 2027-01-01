import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DATA, ROLE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "../data/resume.mjs";
import { escapeHtml as esc } from "./profile-readme.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");

export const THEME_INIT_SCRIPT =
  '(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||((!t||t==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");var m=document.querySelector(\'meta[name="theme-color"]\');if(m)m.setAttribute("content","#171717");}}catch(e){}})();';

export const THEME_INIT_HASH = crypto
  .createHash("sha256")
  .update(THEME_INIT_SCRIPT, "utf8")
  .digest("base64");

function renderDiagonalArrow(cls) {
  return `<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M3.5 8.5 8.5 3.5" /><path d="M4.5 3.5h4v4" /></svg>`;
}

function renderGitHubIcon(cls, viewBox = "0 0 24 24") {
  return `<svg aria-hidden="true" width="16" height="16" viewBox="${viewBox}" fill="currentColor" class="${cls}"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" /></svg>`;
}

function renderLinkedInIcon(cls) {
  return `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" /></svg>`;
}

function renderXIcon(cls) {
  return `<svg aria-hidden="true" width="18" height="18" viewBox="1.25 2.25 21.58 19.5" fill="currentColor" class="${cls}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>`;
}

function renderGmailIcon(cls) {
  return `<svg aria-hidden="true" width="24" height="18" viewBox="0 3 24 18" fill="none" class="${cls}"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335" /><path d="M1.636 21.002h3.819V11.73L0 7.636v11.73c0 .904.732 1.636 1.636 1.636z" fill="#4285F4" /><path d="M18.545 21.002h3.819c.904 0 1.636-.732 1.636-1.636V7.636L18.545 11.73v9.273z" fill="#34A853" /><path d="M18.545 11.73V4.64l1.528-1.146C21.69 2.28 24 3.434 24 5.457v2.179L18.545 11.73z" fill="#FBBC05" /><path d="M5.455 11.73V4.64L3.927 3.494C2.309 2.28 0 3.434 0 5.457v2.179L5.455 11.73z" fill="#C5221F" /></svg>`;
}

function renderModeToggle() {
  return `<button type="button" data-theme-toggle aria-label="toggle theme" title="toggle theme" class="theme-toggle focus-ring">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="icon-sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" /><path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" /><path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
        </svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="icon-moon">
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      </button>`;
}

function renderFooter(extraClass = "") {
  const year = new Date().getFullYear();
  const cls = extraClass ? `site-footer ${extraClass}` : "site-footer";
  return `<footer class="${cls}">
      © <span data-footer-year>${year}</span> ${esc(DATA.name)}
    </footer>`;
}

function renderProjectRow(project) {
  const previewFrame = project.liveUrl
    ? `<div class="row-preview-frame"><img src="/builds/previews/${esc(project.slug)}.webp" alt="" width="640" height="400" loading="lazy" decoding="async" class="row-preview-img" /></div>`
    : "";
  return `<div class="row-item">
          <a href="/builds/${esc(project.slug)}" class="row-link focus-ring">
            <span class="row-title-wrap">
              <span>${esc(project.title)}</span>
              ${renderDiagonalArrow("row-arrow")}
            </span>
            <span aria-hidden="true" class="row-dots"></span>
            <span class="row-summary">${esc(project.summary)}</span>
          </a>
          <div aria-hidden="true" class="row-preview">
            ${previewFrame}
          </div>
        </div>`;
}

function renderPhotoGrid(photos, variant) {
  const preview = variant === "preview";
  const previewCount = 4;
  const gridPhotos = preview ? photos.slice(0, previewCount) : photos;
  const gridClass = preview ? "photo-grid photo-grid--preview" : "photo-grid photo-grid--gallery";

  const cards = gridPhotos
    .map(
      (photo, index) => `<figure>
          <button type="button" data-photo-trigger data-photo-index="${index}" data-full-src="${esc(photo.url)}" data-caption="${esc(photo.caption)}" class="photo-btn focus-ring">
            <div class="photo-frame">
              <img src="${esc(photo.thumbUrl)}" alt="${esc(photo.caption || `photo ${index + 1}`)}" width="${photo.thumbWidth}" height="${photo.thumbHeight}" loading="${index < 4 ? "eager" : "lazy"}" decoding="async" class="photo-img" />
            </div>
            <p class="photo-caption">
              <span class="link-rule">${esc(photo.caption)}</span>
            </p>
          </button>
        </figure>`,
    )
    .join("\n        ");

  const moreRow = preview
    ? `\n      <div class="photo-more-row">
        <span>showing ${previewCount} of ${photos.length} photos</span>
        <a href="/places" class="link-rule focus-ring touch-hit link-blue">
          <span>see all ${photos.length} photos</span>
        </a>
      </div>`
    : "";

  const lightboxPhotosJson = esc(
    JSON.stringify(photos.map((p) => ({ url: p.url, caption: p.caption }))),
  );

  return `<div class="photo-section">
      <div class="${gridClass}">
        ${cards}
      </div>${moreRow}
      <div hidden role="dialog" aria-modal="true" aria-label="enlarged photo preview" data-lightbox data-photos="${lightboxPhotosJson}" class="lightbox lightbox-backdrop">
        <div class="lightbox-topbar">
          <span data-lightbox-counter class="lightbox-counter">1 / ${photos.length}</span>
          <button type="button" data-lightbox-close class="lightbox-nav-btn lightbox-close focus-ring" aria-label="close preview">
            <span aria-hidden="true" class="lightbox-glyph">×</span>
          </button>
        </div>
        <div class="lightbox-arrows">
          <button type="button" data-lightbox-prev class="lightbox-nav-btn lightbox-arrow-btn lightbox-prev focus-ring" aria-label="previous photo">
            <span aria-hidden="true" class="lightbox-glyph">‹</span>
          </button>
          <button type="button" data-lightbox-next class="lightbox-nav-btn lightbox-arrow-btn lightbox-next focus-ring" aria-label="next photo">
            <span aria-hidden="true" class="lightbox-glyph">›</span>
          </button>
        </div>
        <div data-lightbox-media class="lightbox-media">
          <div class="lightbox-frame">
            <img data-lightbox-img alt="" class="lightbox-img" />
          </div>
          <p data-lightbox-caption class="lightbox-caption"></p>
        </div>
      </div>
    </div>`;
}

function renderDocument({
  title,
  ogTitle = title,
  description,
  canonicalPath,
  body,
  scripts = [],
  includeNoIndex = false,
  jsonLd = null,
}) {
  const canonicalUrl = `${DATA.url}${canonicalPath}`;
  const ogImageUrl = `${DATA.url}/me-og.png`;
  const scriptTags = [
    '<script defer src="/js/site.js"></script>',
    ...scripts.map((src) => `<script type="module" src="${src}"></script>`),
    '<script defer src="/_vercel/insights/script.js"></script>',
  ].join("\n  ");
  const jsonLdTag = jsonLd
    ? `\n  <script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />${includeNoIndex ? '\n  <meta name="robots" content="noindex" />' : ""}
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" type="image/png" sizes="96x96" href="/icon-96.png" />
  <meta name="theme-color" content="#fdfdfc" />
  <meta property="og:title" content="${esc(ogTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="${esc(SITE_NAME)}" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${esc(ogImageUrl)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${esc(ogTitle)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(ogTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImageUrl)}" />
  <meta name="twitter:creator" content="@kwakhare5" />
  <meta name="twitter:site" content="@kwakhare5" />
  <link rel="preload" href="/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin />${jsonLdTag}
  <script>${THEME_INIT_SCRIPT}</script>
  <link rel="stylesheet" href="/css/main.css" />
  ${scriptTags}
</head>
<body>
  <div class="page-shell">
    ${body}
  </div>
</body>
</html>
`;
}

function renderHomePage() {
  const socialsMarkup = DATA.contact.socials
    .map((social) => {
      if (social.name === "Email") {
        const email = social.url.replace(/^mailto:/, "");
        return `<button type="button" data-copy-email="${esc(email)}" aria-label="copy email ${esc(email)}" title="${esc(email)}" class="copy-email social-icon-link social-icon--email focus-ring"><span class="copy-email-label">${renderGmailIcon("social-icon")}</span><span aria-hidden="true" class="copy-email-copied">copied</span><span aria-live="polite" data-copy-live class="sr-only"></span></button>`;
      }
      const extAttrs = social.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
      if (social.name === "GitHub") {
        return `<a href="${esc(social.url)}"${extAttrs} aria-label="GitHub" title="GitHub" class="social-icon-link social-icon--github focus-ring">${renderGitHubIcon("social-icon", "2 2 20 19.52")}</a>`;
      }
      if (social.name === "X") {
        return `<a href="${esc(social.url)}"${extAttrs} aria-label="X" title="X" class="social-icon-link social-icon--x focus-ring">${renderXIcon("social-icon")}</a>`;
      }
      if (social.name === "LinkedIn") {
        return `<a href="${esc(social.url)}"${extAttrs} aria-label="LinkedIn" title="LinkedIn" class="social-icon-link social-icon--linkedin focus-ring">${renderLinkedInIcon("social-icon")}</a>`;
      }
      return `<a href="${esc(social.url)}"${extAttrs} class="link-rule focus-ring link-prose">${esc(social.name)}</a>`;
    })
    .join("\n                ");

  const buildsMarkup = DATA.featuredProjects.map(renderProjectRow).join("\n        ");

  const { lead, featuredSlug, clubName, clubUrl } = DATA.bio;
  const featured = DATA.featuredProjects.find((project) => project.slug === featuredSlug);
  const featuredLink = featured
    ? `<a href="${esc(featured.liveUrl)}" target="_blank" rel="noopener noreferrer" class="link-rule focus-ring link-prose">${esc(featured.title)}</a>`
    : esc(featuredSlug);

  const body = `<main class="stack-main">
      <!-- 1. Header & Identity -->
      <section class="hero-group">
        <div class="topbar">
          <nav class="topnav">
            <a href="/writing" class="link-rule focus-ring touch-hit link-nav">writing</a>
            <a href="/goals" class="link-rule focus-ring touch-hit link-nav">goals</a>
            <a href="/places" class="link-rule focus-ring touch-hit link-nav">places</a>
            <a href="/collection" class="link-rule focus-ring touch-hit link-nav">collection</a>
            <a href="/now" class="link-rule focus-ring touch-hit link-nav">now</a>
          </nav>
          <div class="topbar-right">
            <span class="local-clock">
              <span>Pune</span>
              <span data-pune-time></span>
            </span>
            ${renderModeToggle()}
          </div>
        </div>

        <div class="identity-block">
          <div class="identity-row">
            <div class="avatar-wrap">
              <img src="${esc(DATA.avatarUrl)}" alt="${esc(DATA.name)}" width="256" height="256" decoding="async" class="avatar-img" />
            </div>
            <div class="identity-meta">
              <h1 class="identity-name">${esc(DATA.name)}</h1>
              <p class="identity-role">${esc(ROLE)}</p>
            </div>
          </div>

          <div class="prose-stack text-body">
            <p>
              ${esc(lead)}. i'm an AI Engineer in pune building practical ai tools like ${featuredLink}, which got me into the
              <a href="${esc(clubUrl)}" target="_blank" rel="noopener noreferrer" class="brand-inline link-rule focus-ring link-prose"><img src="/icons/swiggy.svg" alt="" width="16" height="16" class="brand-icon" />${esc(clubName)}</a>.
            </p>
            <p>
              outside builds, i keep my <a href="/goals" class="link-rule focus-ring link-prose">2027 goals</a>, <a href="/writing" class="link-rule focus-ring link-prose">notes</a>, and <a href="/now" class="link-rule focus-ring link-prose">what i'm doing now</a> here.
            </p>
            <p class="socials-line">
              <span>find me on</span>
              <span class="socials-icons">
                ${socialsMarkup}
              </span>
            </p>
          </div>
        </div>
      </section>

      <!-- 2. Builds -->
      <section id="builds" class="section-block">
        <h2 class="section-heading section-heading--terracotta">
          <span class="heading-hash" aria-hidden="true">#</span>
          <span>builds<sup class="heading-sup">${DATA.featuredProjects.length}</sup></span>
        </h2>
        <div class="rows-spotlight rows-list">
          ${buildsMarkup}
        </div>
      </section>

      <!-- 3. Activity -->
      <section id="activity" class="section-block">
        <h2 class="section-heading section-heading--green">
          <span class="heading-hash" aria-hidden="true">#</span>
          <span>activity</span>
        </h2>
        <div class="heatmap-wrap" data-github-heatmap>
          <div class="heatmap-header">
            <span data-heatmap-summary>loading github activity...</span>
            <a href="https://github.com/kwakhare5" target="_blank" rel="noopener noreferrer" class="link-rule focus-ring link-prose">@kwakhare5</a>
          </div>
          <div data-heatmap-mount>
            <div class="heatmap-loading">fetching github activity...</div>
          </div>
        </div>
      </section>

      <!-- 4. Artifacts -->
      <section id="artifacts" class="section-block">
        <h2 class="section-heading section-heading--purple">
          <span class="heading-hash" aria-hidden="true">#</span>
          <span>artifacts<sup class="heading-sup">${DATA.photos.length}</sup></span>
        </h2>
        ${renderPhotoGrid(DATA.photos, "preview")}
      </section>

      <!-- 5. Footer -->
      ${renderFooter()}
    </main>`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: DATA.name,
        url: DATA.url,
      },
      {
        "@type": "Person",
        name: DATA.name,
        jobTitle: ROLE,
        url: DATA.url,
        sameAs: DATA.contact.socials
          .map((social) => social.url)
          .filter((url) => url.startsWith("https://")),
      },
    ],
  };

  return renderDocument({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    canonicalPath: "/",
    body,
    scripts: ["/js/heatmap.js", "/js/lightbox.js"],
    jsonLd: structuredData,
  });
}

function renderArtifactsPage() {
  const description = DATA.artifactsDescription;
  const title = `artifacts | ${DATA.name}`;

  const body = `<main class="stack-sub">
      <div class="topbar">
        <a href="/" class="link-rule focus-ring touch-hit link-back">
          <span aria-hidden="true">←</span>
          <span>back to home</span>
        </a>
        ${renderModeToggle()}
      </div>

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">artifacts</h1>
          <span class="text-muted">${DATA.photos.length} photos</span>
        </div>
        <p class="text-body">${esc(description)}</p>
      </header>

      <div class="section-gap-top">
        ${renderPhotoGrid(DATA.photos, "gallery")}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title,
    description,
    canonicalPath: "/artifacts",
    body,
    scripts: ["/js/lightbox.js"],
  });
}

function renderBulletList(items) {
  const rows = items.map((item) => `<li>${esc(item)}</li>`).join("\n            ");
  return `<ul class="build-list text-body">
            ${rows}
          </ul>`;
}

function renderBuildPage(project) {
  const fullTitle = `${project.title} | ${DATA.name}`;
  const otherProjects = DATA.featuredProjects.filter((item) => item.slug !== project.slug);

  const liveLink = project.liveUrl
    ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="action-link touch-hit focus-ring">
            <span aria-hidden="true" class="action-dot"></span>
            <span class="link-rule">live</span>
            ${renderDiagonalArrow("action-arrow")}
          </a>`
    : "";

  const githubLink = project.githubUrl
    ? `<a href="${esc(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="action-link touch-hit focus-ring">
            ${renderGitHubIcon("action-github")}
            <span class="link-rule">github</span>
            ${renderDiagonalArrow("action-arrow")}
          </a>`
    : "";

  const exampleLine = project.example
    ? `<p class="build-example">${esc(project.example)}</p>`
    : "";

  const whatItDoesSection = project.whatItDoes?.length
    ? `\n        <section class="section-block">
          <h2 class="section-heading section-heading--amber">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>what it does</span>
          </h2>
          ${renderBulletList(project.whatItDoes)}
        </section>`
    : "";

  const otherRows = otherProjects.map(renderProjectRow).join("\n          ");

  const body = `<main class="stack-sub">
      <div class="topbar">
        <a href="/#builds" class="link-rule focus-ring touch-hit link-back">
          <span aria-hidden="true">←</span>
          <span>back to builds</span>
        </a>
        ${renderModeToggle()}
      </div>

      <header class="subpage-header header-gap-top">
        <h1 class="subpage-h1">${esc(project.title)}</h1>
        <p class="text-body">${esc(project.oneLiner)}</p>
        ${exampleLine}
        <div class="build-actions">
          ${liveLink}
          ${githubLink}
        </div>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>why</span>
          </h2>
          <p class="text-body">${esc(project.why)}</p>
        </section>${whatItDoesSection}

        <section class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>how</span>
          </h2>
          <div class="prose-stack text-body">
            ${renderBulletList(project.how)}
            <p class="build-stack-line">
              <span class="text-body">built with</span> ${esc(project.stack.join(", "))}
            </p>
          </div>
        </section>
      </div>

      <nav class="other-builds section-gap-top" aria-label="other builds">
        <p class="other-builds-label">other builds</p>
        <div class="rows-spotlight rows-list other-builds-list">
          ${otherRows}
        </div>
      </nav>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: fullTitle,
    description: project.oneLiner,
    canonicalPath: `/builds/${project.slug}`,
    body,
  });
}

function renderNotFoundPage() {
  const body = `<main class="not-found">
      <div class="not-found-inner">
        <h1 class="subpage-h1">404</h1>
        <h2 class="not-found-subtitle">page not found</h2>
        <p class="not-found-copy">this page does not exist or has moved.</p>
        <div class="not-found-cta">
          <a href="/" class="link-rule focus-ring touch-hit link-blue">
            <span aria-hidden="true">←</span>
            <span>return home</span>
          </a>
        </div>
      </div>
    </main>`;

  return renderDocument({
    title: `404 | page not found | ${DATA.name}`,
    description: "this page does not exist or has moved.",
    canonicalPath: "/404",
    body,
    includeNoIndex: true,
  });
}

function renderRobotsTxt() {
  return `User-Agent: *\nAllow: /\n\nSitemap: ${DATA.url}/sitemap.xml\n`;
}

function renderSubpageTopbar() {
  return `<div class="topbar">
        <a href="/" class="link-rule focus-ring touch-hit link-back">
          <span aria-hidden="true">←</span>
          <span>back to home</span>
        </a>
        ${renderModeToggle()}
      </div>`;
}

function renderGoalsPage() {
  const { year, items, recap2026 } = DATA.goals;
  const completedCount = items.filter((item) => item.current >= item.target).length;
  const goalRows = items
    .map(
      (item) => `<li class="goal-row">
            <div class="goal-head">
              <span class="goal-title">${esc(item.title)}</span>
              <span class="goal-count">${item.current}/${item.target}</span>
            </div>
            <p class="goal-note">${esc(item.note)}</p>
          </li>`,
    )
    .join("\n          ");

  const recapBuilds = recap2026.builds
    .map((title) => {
      const match = DATA.featuredProjects.find((p) => p.title === title);
      return match
        ? `<a href="/builds/${esc(match.slug)}" class="link-rule focus-ring link-prose">${esc(title)}</a>`
        : esc(title);
    })
    .join(", ");

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">${year} goals</h1>
          <span class="text-muted tabular-nums">${completedCount} / ${items.length} done</span>
        </div>
        <p class="text-body">things i want to get done this year, tracked in the open.</p>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${year}</span>
          </h2>
          <ul class="plain-list">
            ${goalRows}
          </ul>
        </section>

        <section class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>2026 recap</span>
          </h2>
          <div class="prose-stack text-body">
            <p>${esc(recap2026.summary)}</p>
            <p>builds shipped: ${recapBuilds}.</p>
            <p>countries visited: ${esc(recap2026.countries.join(", "))}.</p>
          </div>
        </section>
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `goals | ${DATA.name}`,
    description: `${DATA.name}'s ${year} goals and 2026 recap.`,
    canonicalPath: "/goals",
    body,
  });
}

function renderWritingPage() {
  const postItems = DATA.posts
    .map(
      (post) => `<article class="post-item">
          <div class="post-head">
            <a href="/writing/${esc(post.slug)}" class="link-rule focus-ring link-prose">${esc(post.title)}</a>
            <span class="post-date">${esc(post.date)}</span>
          </div>
          <p class="text-muted">${esc(post.summary)}</p>
        </article>`,
    )
    .join("\n        ");

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">writing</h1>
          <span class="text-muted tabular-nums">${DATA.posts.length} notes</span>
        </div>
        <p class="text-body">short honest notes on what i build, what breaks, and where i'm headed.</p>
      </header>

      <div class="post-list section-gap-top">
        ${postItems}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `writing | ${DATA.name}`,
    description: `notes and essays by ${DATA.name}.`,
    canonicalPath: "/writing",
    body,
  });
}

function renderPostPage(post) {
  const colors = ["terracotta", "amber", "green", "purple"];
  const sectionsMarkup = post.sections
    .map((sec, idx) => {
      const color = colors[idx % colors.length];
      const paras = sec.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n            ");
      return `<section class="section-block">
          <h2 class="section-heading section-heading--${color}">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${esc(sec.heading)}</span>
          </h2>
          <div class="prose-stack text-body">
            ${paras}
          </div>
        </section>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      <div class="topbar">
        <a href="/writing" class="link-rule focus-ring touch-hit link-back">
          <span aria-hidden="true">←</span>
          <span>back to writing</span>
        </a>
        ${renderModeToggle()}
      </div>

      <header class="subpage-header header-gap-top">
        <h1 class="subpage-h1">${esc(post.title)}</h1>
        <p class="post-date">${esc(post.date)}</p>
        <p class="text-body">${esc(post.summary)}</p>
      </header>

      <div class="stack-main section-gap-top">
        ${sectionsMarkup}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `${post.title} | ${DATA.name}`,
    description: post.summary,
    canonicalPath: `/writing/${post.slug}`,
    body,
  });
}

function renderPlacesPage() {
  const countryGroups = DATA.places
    .map((group) => {
      const stopsMarkup = group.stops
        .map(
          (stop) => `<li class="place-stop">
              <span class="place-stop-name">${esc(stop.name)}</span> · ${esc(stop.note)}
            </li>`,
        )
        .join("\n            ");
      return `<div class="place-group">
          <h2 class="section-heading section-heading--purple">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${esc(group.country)}</span>
          </h2>
          <p class="text-body">${esc(group.note)}</p>
          <ul class="place-stops">
            ${stopsMarkup}
          </ul>
        </div>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">places</h1>
          <span class="text-muted tabular-nums">${DATA.places.length} countries · ${DATA.photos.length} photos</span>
        </div>
        <p class="text-body">places i've been and photos from the trips.</p>
      </header>

      <div class="stack-main section-gap-top">
        ${countryGroups}
      </div>

      <section class="section-block section-gap-top">
        <h2 class="section-heading section-heading--purple">
          <span class="heading-hash" aria-hidden="true">#</span>
          <span>photos<sup class="heading-sup">${DATA.photos.length}</sup></span>
        </h2>
        ${renderPhotoGrid(DATA.photos, "gallery")}
      </section>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `places | ${DATA.name}`,
    description: `countries, cities, and trip photos by ${DATA.name}.`,
    canonicalPath: "/places",
    body,
    scripts: ["/js/lightbox.js"],
  });
}

function renderCollectionList(items, emptyText) {
  if (!items || items.length === 0) {
    return `<p class="empty-note">${esc(emptyText)}</p>`;
  }
  const rows = items
    .map(
      (item) => `<li class="collection-item">
            <span class="collection-item-title">${esc(item.title)}</span>${item.note ? ` · ${esc(item.note)}` : ""}
          </li>`,
    )
    .join("\n          ");
  return `<ul class="collection-list">
          ${rows}
        </ul>`;
}

function renderCollectionPage() {
  const { movies, tools, wishlist } = DATA.collection;

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <h1 class="subpage-h1">collection</h1>
        <p class="text-body">a living list of movies i love, tools i actually use, and things i want.</p>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--amber">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>tools &amp; setup</span>
          </h2>
          ${renderCollectionList(tools, "nothing added yet.")}
        </section>

        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>movies &amp; shows</span>
          </h2>
          ${renderCollectionList(movies, "adding favorites soon.")}
        </section>

        <section class="section-block">
          <h2 class="section-heading section-heading--purple">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>wishlist</span>
          </h2>
          ${renderCollectionList(wishlist, "adding items soon.")}
        </section>
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `collection | ${DATA.name}`,
    description: `movies, tools, and wishlist from ${DATA.name}.`,
    canonicalPath: "/collection",
    body,
  });
}

function renderNowPage() {
  const linesMarkup = DATA.now.lines.map((line) => `<p>${esc(line)}</p>`).join("\n            ");

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">now</h1>
          <span class="text-muted">updated ${esc(DATA.now.updated)}</span>
        </div>
        <p class="text-body">currently in ${esc(DATA.now.city)}.</p>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>what i'm doing</span>
          </h2>
          <div class="prose-stack text-body">
            ${linesMarkup}
          </div>
        </section>

        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>links</span>
          </h2>
          <div class="inline-links">
            <a href="/#builds" class="link-rule focus-ring link-blue">builds</a>
            <a href="/goals" class="link-rule focus-ring link-blue">goals</a>
            <a href="/writing" class="link-rule focus-ring link-blue">writing</a>
            <a href="/places" class="link-rule focus-ring link-blue">places</a>
          </div>
        </section>
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `now | ${DATA.name}`,
    description: `what ${DATA.name} is focused on right now.`,
    canonicalPath: "/now",
    body,
  });
}

function renderSitemapXml() {
  const lastMod = new Date().toISOString().slice(0, 10);
  const urls = [
    "",
    "/goals",
    "/writing",
    ...DATA.posts.map((post) => `/writing/${post.slug}`),
    "/places",
    "/collection",
    "/now",
    "/artifacts",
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

export function buildAllOutputs() {
  const outputs = new Map();
  outputs.set("index.html", renderHomePage());
  outputs.set("goals.html", renderGoalsPage());
  outputs.set("writing.html", renderWritingPage());
  for (const post of DATA.posts) {
    outputs.set(`writing/${post.slug}.html`, renderPostPage(post));
  }
  outputs.set("places.html", renderPlacesPage());
  outputs.set("collection.html", renderCollectionPage());
  outputs.set("now.html", renderNowPage());
  outputs.set("artifacts.html", renderArtifactsPage());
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
