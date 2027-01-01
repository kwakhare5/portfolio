import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderLightbox, renderPhotoCards } from "../components.mjs";
import { renderDocument, renderFooter, renderTopbar } from "../shell.mjs";

export function renderPlacesPage() {
  const countryCount = new Set(DATA.places.map((trip) => trip.country)).size;

  const tripItems = DATA.places
    .map((trip) => {
      const tripPhotos = trip.showPhotosFor
        ? DATA.photos.filter((p) => p.country === trip.showPhotosFor)
        : [];
      const previews = tripPhotos.slice(0, 2);
      const thumbsMarkup = previews.length
        ? `\n          <a href="/places/${esc(trip.slug)}" class="place-card-thumbs focus-ring" aria-label="view ${esc(trip.title)} photos">\n            ${previews
            .map(
              (photo, idx) =>
                `<span class="place-card-frame"><img src="${esc(photo.thumbUrl)}" alt="${esc(photo.caption)}" width="${photo.thumbWidth}" height="${photo.thumbHeight}" loading="${idx === 0 ? "eager" : "lazy"}" decoding="async" class="place-card-img" /></span>`,
            )
            .join("\n            ")}\n          </a>`
        : "";

      return `<article class="place-card">
          <div class="post-head">
            <a href="/places/${esc(trip.slug)}" class="link-rule focus-ring link-prose">${esc(trip.flag)} ${esc(trip.title)}</a>
            <span class="post-date">${esc(trip.date)}</span>
          </div>
          <p class="text-muted">${esc(trip.summary)}</p>${thumbsMarkup}
        </article>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      ${renderTopbar("/places")}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">places</h1>
          <span class="text-muted tabular-nums">${countryCount} countries · ${DATA.photos.length} photos</span>
        </div>
        <p class="text-body">places i've been. tap any trip for the story and photos.</p>
      </header>

      <div class="place-index section-gap-top">
        ${tripItems}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `places | ${DATA.name}`,
    description: `places visited by ${DATA.name}.`,
    canonicalPath: "/places",
    body,
  });
}

export function renderPlacePage(trip) {
  const tripPhotos = trip.showPhotosFor
    ? DATA.photos.filter((p) => p.country === trip.showPhotosFor)
    : [];

  const storyMarkup = trip.story.map((p) => `<p>${esc(p)}</p>`).join("\n            ");
  const stopsMarkup = trip.stops
    .map(
      (stop) => `<li class="place-stop">
              <span class="place-stop-name">${esc(stop.name)}</span> · ${esc(stop.note)}
            </li>`,
    )
    .join("\n            ");

  const photosSection = tripPhotos.length
    ? `\n\n        <section class="section-block">
          <h2 class="section-heading section-heading--purple">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>photos<sup class="heading-sup">${tripPhotos.length}</sup></span>
          </h2>
          ${renderPhotoCards(tripPhotos, 0)}
        </section>`
    : "";

  const relatedMarkup = trip.related?.length
    ? `\n\n        <section class="section-block">
          <h2 class="section-heading section-heading--amber">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>related</span>
          </h2>
          <div class="inline-links">
            ${trip.related.map((item) => `<a href="${esc(item.href)}" class="link-rule focus-ring link-blue">${esc(item.label)}</a>`).join("\n            ")}
          </div>
        </section>`
    : "";

  const lightboxMarkup = tripPhotos.length ? `\n      ${renderLightbox(tripPhotos)}` : "";

  const body = `<main class="stack-sub">
      ${renderTopbar(`/places/${trip.slug}`, { backHref: "/places", backLabel: "back to places" })}

      <header class="subpage-header header-gap-top">
        <div class="subpage-title-row">
          <h1 class="subpage-h1">${esc(trip.flag)} ${esc(trip.title)}</h1>
          <span class="post-date">${esc(trip.date)}</span>
        </div>
        <p class="text-body">${esc(trip.summary)}</p>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>story</span>
          </h2>
          <div class="prose-stack text-body">
            ${storyMarkup}
          </div>
        </section>

        <section class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>stops</span>
          </h2>
          <ul class="place-stops">
            ${stopsMarkup}
          </ul>
        </section>${photosSection}${relatedMarkup}
      </div>${lightboxMarkup}

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `${trip.title} | ${DATA.name}`,
    description: trip.summary,
    canonicalPath: `/places/${trip.slug}`,
    body,
    scripts: tripPhotos.length ? ["/js/lightbox.js"] : [],
  });
}
