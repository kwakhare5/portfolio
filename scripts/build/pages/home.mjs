import { DATA, ROLE, SITE_DESCRIPTION, SITE_TITLE } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderProjectRow } from "../components.mjs";
import {
  renderDocument,
  renderFooter,
  renderGitHubIcon,
  renderGmailIcon,
  renderLinkedInIcon,
  renderModeToggle,
  renderXIcon,
} from "../shell.mjs";

export function renderHomePage() {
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
              ${esc(lead)} like ${featuredLink}, which got me into the
              <a href="${esc(clubUrl)}" target="_blank" rel="noopener noreferrer" class="brand-inline link-rule focus-ring link-prose"><img src="/icons/swiggy.svg" alt="" width="16" height="16" class="brand-icon" />${esc(clubName)}</a>.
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

      <!-- 4. Footer -->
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
    scripts: ["/js/heatmap.js"],
    jsonLd: structuredData,
  });
}
