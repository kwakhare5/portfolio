import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse, renderCollectionList } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

export function renderLifePage() {
  const nowBullets = DATA.now.lines
    .map((line) => `<li>${linkifyProse(line)}</li>`)
    .join("\n            ");

  const { year, items, recap2026 } = DATA.goals;
  const publishedCount = DATA.posts.filter((post) => !post.comingSoon).length;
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
    .map(
      (item) => `<li class="goal-row">
            <div class="goal-head">
              <span class="goal-title">${esc(item.title)}</span>
              <span class="goal-count">${item.current}/${item.target}</span>
            </div>
            <p class="goal-note">${linkifyProse(item.note, { includePages: true })}</p>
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

  const body = `<main class="stack-sub">
      ${renderTopbar("/life")}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">life</h1>
          <span class="text-muted">updated ${esc(DATA.now.updated)}</span>
        </div>
        <p class="text-body">what i'm doing now, my ${year} goals, and things i like.</p>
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
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${year} goals<sup class="heading-sup">${completedCount}/${resolvedGoals.length}</sup></span>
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
    title: `life | ${DATA.name}`,
    description: `what ${DATA.name} is doing now, ${year} goals, and collection.`,
    canonicalPath: "/life",
    body,
  });
}
