import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse } from "../components.mjs";
import { renderDocument, renderFooter, renderSubpageBack, renderTopbar } from "../shell.mjs";

export function renderGoalsPage() {
  const { year, items, recap2026 } = DATA.goals;
  const publishedCount = DATA.posts.filter((post) => !post.comingSoon).length;
  const resolvedItems = items.map((item) => {
    if (item.id === "writing") {
      return {
        ...item,
        current: publishedCount,
        note: `${publishedCount} posts live in writing.`,
      };
    }
    return item;
  });

  const completedCount = resolvedItems.filter((item) => item.current >= item.target).length;
  const goalRows = resolvedItems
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

  const body = `<main class="stack-sub">
      ${renderTopbar("/goals")}

      <header class="subpage-header header-gap-top">
        ${renderSubpageBack("/", "home")}
        <div class="subpage-title-row">
          <h1 class="subpage-h1">${year} goals</h1>
          <span class="text-muted tabular-nums">${completedCount} / ${resolvedItems.length} done</span>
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
            <p>trips: ${esc(recap2026.trips.join(", "))} (<a href="/places" class="link-rule focus-ring link-prose">places</a>).</p>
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
