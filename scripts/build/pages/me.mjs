import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse, renderCollectionList } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

export function renderMePage() {
  const nowBullets = DATA.now.lines
    .map((line) => `<li>${linkifyProse(line)}</li>`)
    .join("\n            ");

  const { year, items, recap2026 } = DATA.goals;
  const publishedCount = DATA.posts.filter((post) => !post.comingSoon).length;
  const countryCount = new Set(DATA.places.map((group) => group.country)).size;

  const resolvedGoals = items.map((item) => {
    if (item.id === "writing") {
      return {
        ...item,
        current: publishedCount,
        note: `${publishedCount} posts live in writing.`,
      };
    }
    return item;
  });

  const completedCount = resolvedGoals.filter((item) => item.current >= item.target).length;
  const goalRows = resolvedGoals
    .map((item) => {
      const done = item.current >= item.target;
      const boxMarkup = done
        ? `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" class="goal-box goal-box--done"><rect x="0.5" y="0.5" width="13" height="13" rx="3" /><path d="M3.75 7.25 6 9.5 10.25 4.75" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>`
        : `<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" class="goal-box"><rect x="0.75" y="0.75" width="12.5" height="12.5" rx="3" fill="none" /></svg>`;
      return `<li class="goal-row">
            <div class="goal-head">
              <span class="goal-label">${boxMarkup}<span class="goal-title${done ? " goal-title--done" : ""}">${esc(item.title)}</span></span>
              <span class="goal-count">${item.current}/${item.target}</span>
            </div>
            <p class="goal-note">${linkifyProse(item.note, { includePages: true })}</p>
          </li>`;
    })
    .join("\n          ");

  const recapBuilds = recap2026.builds
    .map((title) => {
      const match = DATA.featuredProjects.find((p) => p.title === title);
      return match
        ? `<a href="/builds/${esc(match.slug)}" class="link-rule focus-ring link-prose">${esc(title)}</a>`
        : esc(title);
    })
    .join(", ");

  const { movies, tools, wishlist } = DATA.collection;
  const collectionSections = [
    { title: "tools & setup", color: "amber", items: tools },
    { title: "movies & shows", color: "terracotta", items: movies },
    { title: "wishlist", color: "purple", items: wishlist },
  ].filter((sec) => sec.items && sec.items.length > 0);

  const collectionMarkup = collectionSections
    .map(
      (sec) => `<section class="section-block">
          <h2 class="section-heading section-heading--${sec.color}">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${esc(sec.title)}</span>
          </h2>
          ${renderCollectionList(sec.items)}
        </section>`,
    )
    .join("\n\n        ");

  const statsLine = `${DATA.featuredProjects.length} builds · ${publishedCount} posts · ${countryCount} countries · ${DATA.photos.length} photos`;

  const body = `<main class="stack-sub">
      ${renderTopbar("/me")}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">also me</h1>
          <span class="text-muted">updated ${esc(DATA.now.updated)}</span>
        </div>
        <p class="text-body">what i'm doing now, my ${year} goals, and things i like.</p>
        <p class="me-meta">${esc(statsLine)}</p>
      </header>

      <div class="stack-main section-gap-top">
        <section id="now" class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>now</span>
          </h2>
          <p class="text-muted">currently in ${esc(DATA.now.city)}.</p>
          <ul class="build-list text-body">
            ${nowBullets}
          </ul>
        </section>

        <section id="goals" class="section-block">
          <div class="goal-section-head">
            <h2 class="section-heading section-heading--terracotta">
              <span class="heading-hash" aria-hidden="true">#</span>
              <span>${year} goals<sup class="heading-sup">${completedCount}/${resolvedGoals.length}</sup></span>
            </h2>
            <span class="goal-count" data-year-countdown="${year}"></span>
          </div>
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
            <p>trips: ${esc(recap2026.trips.join(", "))} (<a href="/places" class="link-rule focus-ring link-prose">places</a>).</p>
          </div>
        </section>

        <div id="collection" class="stack-main">
          ${collectionMarkup}
        </div>
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `also me | ${DATA.name}`,
    description: `what ${DATA.name} is doing now, ${year} goals, and collection.`,
    canonicalPath: "/me",
    body,
  });
}
