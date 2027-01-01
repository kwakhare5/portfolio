import crypto from "node:crypto";
import { DATA, SITE_NAME } from "../../data/resume.mjs";
import { escapeHtml as esc } from "../profile-readme.mjs";

export const THEME_INIT_SCRIPT =
  '(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||((!t||t==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");var m=document.querySelector(\'meta[name="theme-color"]\');if(m)m.setAttribute("content","#171717");}}catch(e){}})();';

export const THEME_INIT_HASH = crypto
  .createHash("sha256")
  .update(THEME_INIT_SCRIPT, "utf8")
  .digest("base64");

export function renderDiagonalArrow(cls) {
  return `<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls}"><path d="M3.5 8.5 8.5 3.5" /><path d="M4.5 3.5h4v4" /></svg>`;
}

export function renderGitHubIcon(cls, viewBox = "0 0 24 24") {
  return `<svg aria-hidden="true" width="16" height="16" viewBox="${viewBox}" fill="currentColor" class="${cls}"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" /></svg>`;
}

export function renderLinkedInIcon(cls) {
  return `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" /></svg>`;
}

export function renderXIcon(cls) {
  return `<svg aria-hidden="true" width="18" height="18" viewBox="1.25 2.25 21.58 19.5" fill="currentColor" class="${cls}"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>`;
}

export function renderGmailIcon(cls) {
  return `<svg aria-hidden="true" width="24" height="18" viewBox="0 3 24 18" fill="none" class="${cls}"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335" /><path d="M1.636 21.002h3.819V11.73L0 7.636v11.73c0 .904.732 1.636 1.636 1.636z" fill="#4285F4" /><path d="M18.545 21.002h3.819c.904 0 1.636-.732 1.636-1.636V7.636L18.545 11.73v9.273z" fill="#34A853" /><path d="M18.545 11.73V4.64l1.528-1.146C21.69 2.28 24 3.434 24 5.457v2.179L18.545 11.73z" fill="#FBBC05" /><path d="M5.455 11.73V4.64L3.927 3.494C2.309 2.28 0 3.434 0 5.457v2.179L5.455 11.73z" fill="#C5221F" /></svg>`;
}

export function renderModeToggle() {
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

const TOP_NAV_LINKS = [
  { href: "/", label: "home" },
  { href: "/writing", label: "writing" },
  { href: "/places", label: "places" },
];

export function renderTopbar(currentPath = "/", { backHref = "/", backLabel = "back", showClock = false } = {}) {
  const navLinks = TOP_NAV_LINKS.map((item) => {
    const isCurrent =
      item.href === "/"
        ? currentPath === "/"
        : currentPath === item.href || currentPath.startsWith(`${item.href}/`);
    if (isCurrent) {
      return `<span aria-current="page" class="nav-current">${esc(item.label)}</span>`;
    }
    return `<a href="${esc(item.href)}" class="link-rule focus-ring touch-hit link-nav">${esc(item.label)}</a>`;
  }).join("\n            ");

  const backIcon =
    currentPath !== "/"
      ? `<a href="${esc(backHref)}" aria-label="${esc(backLabel)}" title="${esc(backLabel)}" class="nav-back-icon focus-ring touch-hit">←</a>\n            `
      : "";

  const cityLabel = (DATA.now.city || "Pune").split(",")[0].trim();
  const timezone = DATA.now.timezone || "Asia/Kolkata";
  const clock = showClock
    ? `<span class="local-clock">
              <span>${esc(cityLabel)}</span>
              <span data-clock-time data-clock-city="${esc(cityLabel)}" data-clock-tz="${esc(timezone)}"></span>
            </span>\n            `
    : "";

  return `<div class="topbar">
          <nav class="topnav" aria-label="main navigation">
            ${backIcon}${navLinks}
          </nav>
          <div class="topbar-right">
            ${clock}${renderModeToggle()}
          </div>
        </div>`;
}

export function renderFooter(extraClass = "") {
  const year = new Date().getFullYear();
  const cls = extraClass ? `site-footer ${extraClass}` : "site-footer";
  return `<footer class="${cls}">
      © <span data-footer-year>${year}</span> ${esc(DATA.name)}
    </footer>`;
}

export function renderDocument({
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
  <link rel="alternate" type="application/rss+xml" title="${esc(SITE_NAME)} · writing" href="/rss.xml" />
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
