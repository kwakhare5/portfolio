import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderLightbox, renderPhotoCards } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

export function renderPlacesPage() {
  const orderedPhotos = [];
  const countryCount = new Set(DATA.places.map((group) => group.country)).size;

  const countryGroups = DATA.places
    .map((group) => {
      const stopsMarkup = group.stops
        .map((stop) => {
          const linkMarkup = stop.link
            ? ` (<a href="${esc(stop.link.href)}" class="link-rule focus-ring link-blue">${esc(stop.link.label)}</a>)`
            : "";
          return `<li class="place-stop">
              <span class="place-stop-name">${esc(stop.name)}</span> · ${esc(stop.note)}${linkMarkup}
            </li>`;
        })
        .join("\n            ");

      const groupPhotos = group.showPhotosFor
        ? DATA.photos.filter((p) => p.country === group.showPhotosFor)
        : [];
      const startIndex = orderedPhotos.length;
      orderedPhotos.push(...groupPhotos);

      const sup = groupPhotos.length ? `<sup class="heading-sup">${groupPhotos.length}</sup>` : "";
      const photosMarkup = groupPhotos.length
        ? `\n          <div class="place-photos">\n            ${renderPhotoCards(groupPhotos, startIndex)}\n          </div>`
        : "";

      return `<section class="place-group">
          <h2 class="section-heading section-heading--purple">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${group.flag ? `${esc(group.flag)} ` : ""}${esc(group.heading)}${sup}</span>
          </h2>
          <p class="text-body">${esc(group.note)}</p>
          <ul class="place-stops">
            ${stopsMarkup}
          </ul>${photosMarkup}
        </section>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      ${renderTopbar("/places")}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">places</h1>
          <span class="text-muted tabular-nums">${countryCount} countries · ${orderedPhotos.length} photos</span>
        </div>
        <p class="text-body">places i've been and photos from the trips.</p>
      </header>

      <div class="stack-main section-gap-top">
        ${countryGroups}
      </div>

      ${renderLightbox(orderedPhotos)}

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
