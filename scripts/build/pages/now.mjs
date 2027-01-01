import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

export function renderNowPage() {
  const bulletsMarkup = DATA.now.lines
    .map((line) => `<li>${linkifyProse(line)}</li>`)
    .join("\n            ");

  const body = `<main class="stack-sub">
      ${renderTopbar("/now")}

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
          <ul class="build-list text-body">
            ${bulletsMarkup}
          </ul>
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
            <a href="/collection" class="link-rule focus-ring link-blue">collection</a>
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
