import { execFileSync } from "node:child_process";
import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function getUpdatedLabel() {
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", "--", "data/"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (!iso) return DATA.now.updated;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return DATA.now.updated;
    return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  } catch {
    return DATA.now.updated;
  }
}

function getVisitedNames() {
  const visited = new Set();
  for (const trip of DATA.places) {
    visited.add(trip.country.toLowerCase());
    for (const stop of trip.stops || []) {
      visited.add(stop.name.toLowerCase());
    }
  }
  return visited;
}

function renderFavoriteGroups(groups) {
  const visited = getVisitedNames();
  return `<div class="me-grid">
          ${groups
            .map((group) => {
              const items =
                group.label === "wishlist"
                  ? group.items.filter((item) => !visited.has(item.toLowerCase()))
                  : group.items;
              const listItems = items
                .map((item) => {
                  const content = group.href
                    ? `<a href="${esc(group.href)}" class="link-rule focus-ring link-prose">${esc(item)}</a>`
                    : esc(item);
                  return `<li>${content}</li>`;
                })
                .join("\n              ");
              return `<div class="me-group">
            <h3 class="me-group-title">${esc(group.label)}</h3>
            <ul class="me-group-list">
              ${listItems}
            </ul>
          </div>`;
            })
            .join("\n          ")}
        </div>`;
}

export function renderMePage() {
  const { year, items } = DATA.checklist;
  const publishedCount = DATA.posts.filter((post) => !post.comingSoon).length;
  const countryCount = new Set(DATA.places.map((group) => group.country)).size;
  const travelCount = DATA.places.filter((trip) => String(trip.date).includes(String(year))).length;
  const updatedLabel = getUpdatedLabel();

  const resolvedGoals = items.map((item) => {
    if (item.id === "writing") {
      return {
        ...item,
        current: publishedCount,
        note: `${publishedCount} live on writing.`,
      };
    }
    if (item.id === "travel") {
      return {
        ...item,
        current: travelCount,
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
      const countMarkup =
        item.target > 1
          ? `\n              <span class="goal-count">${item.current}/${item.target}</span>`
          : "";
      const progressMarkup =
        item.target > 1
          ? `\n            <progress class="goal-progress" value="${item.current}" max="${item.target}" aria-label="${esc(item.title)} progress"></progress>`
          : "";
      const noteMarkup = item.note
        ? `\n            <p class="goal-note">${linkifyProse(item.note, { includePages: true })}</p>`
        : "";
      return `<li class="goal-row">
            <div class="goal-head">
              <span class="goal-label">${boxMarkup}<span class="goal-title${done ? " goal-title--done" : ""}">${esc(item.title)}</span></span>${countMarkup}
            </div>${progressMarkup}${noteMarkup}
          </li>`;
    })
    .join("\n          ");

  const favoritesSection = DATA.favorites.groups?.length
    ? `\n\n        <section id="favorites" class="section-block">
          <h2 class="section-heading section-heading--amber">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>favorites</span>
          </h2>
          ${renderFavoriteGroups(DATA.favorites.groups)}
        </section>`
    : "";

  const statsLine = `${DATA.featuredProjects.length} builds · ${publishedCount} posts · ${countryCount} countries · ${DATA.photos.length} photos`;

  const body = `<main class="stack-sub">
      ${renderTopbar("/me")}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">me</h1>
          <span class="me-meta">updated ${esc(updatedLabel)}</span>
        </div>
        <p class="me-meta">${esc(statsLine)}</p>
      </header>

      <div class="stack-main section-gap-top">
        <section id="checklist" class="section-block">
          <div class="goal-section-head">
            <h2 class="section-heading section-heading--terracotta">
              <span class="heading-hash" aria-hidden="true">#</span>
              <span>${year} checklist<sup class="heading-sup">${completedCount}/${resolvedGoals.length}</sup></span>
            </h2>
            <span class="goal-count" data-year-countdown="${year}"></span>
          </div>
          <ul class="plain-list">
            ${goalRows}
          </ul>
        </section>${favoritesSection}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `also me | ${DATA.name}`,
    description: `${DATA.name}'s ${year} checklist and favorites.`,
    canonicalPath: "/me",
    body,
  });
}
