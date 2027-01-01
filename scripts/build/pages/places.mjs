import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderLightbox, renderPhotoCards } from "../components.mjs";
import { renderDocument, renderFooter, renderSubpageTopbar } from "../shell.mjs";

export function renderPlacesPage() {
  const orderedPhotos = [];
  const countryGroups = DATA.places
    .map((group) => {
      const stopsMarkup = group.stops
        .map(
          (stop) => `<li class="place-stop">
              <span class="place-stop-name">${esc(stop.name)}</span> · ${esc(stop.note)}
            </li>`,
        )
        .join("\n            ");

      const groupPhotos = DATA.photos.filter((p) => p.country === group.country);
      const startIndex = orderedPhotos.length;
      orderedPhotos.push(...groupPhotos);

      const photosMarkup = groupPhotos.length
        ? `\n          <div class="place-photos">\n            ${renderPhotoCards(groupPhotos, startIndex)}\n          </div>`
        : "";

      return `<section class="place-group">
          <h2 class="section-heading section-heading--purple">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${esc(group.country)}<sup class="heading-sup">${groupPhotos.length}</sup></span>
          </h2>
          <p class="text-body">${esc(group.note)}</p>
          <ul class="place-stops">
            ${stopsMarkup}
          </ul>${photosMarkup}
        </section>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      ${renderSubpageTopbar()}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">places</h1>
          <span class="text-muted tabular-nums">${DATA.places.length} countries · ${orderedPhotos.length} photos</span>
        </div>
        <p class="text-body">places i've been and photos from the trips.</p>
      </header>

      <div class="photo-section stack-main section-gap-top">
        ${countryGroups}
        ${renderLightbox(orderedPhotos)}
      </div>

      ${renderFooter("section-gap-top", "/places")}
    </main>`;

  return renderDocument({
    title: `places | ${DATA.name}`,
    description: `countries, cities, and trip photos by ${DATA.name}.`,
    canonicalPath: "/places",
    body,
    scripts: ["/js/lightbox.js"],
  });
}
