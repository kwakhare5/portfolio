import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderPhotoGrid } from "../components.mjs";
import { renderDocument, renderFooter, renderSubpageTopbar } from "../shell.mjs";

export function renderPlacesPage() {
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
        ${renderPhotoGrid(DATA.photos)}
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
