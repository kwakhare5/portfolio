import { escapeHtml as esc } from "../profile-readme.mjs";
import { renderDiagonalArrow } from "./shell.mjs";

export function renderProjectRow(project) {
  const previewFrame = project.liveUrl
    ? `<div class="row-preview-frame"><img src="/builds/previews/${esc(project.slug)}.webp" alt="" width="640" height="400" loading="lazy" decoding="async" class="row-preview-img" /></div>`
    : "";
  return `<div class="row-item">
          <a href="/builds/${esc(project.slug)}" class="row-link focus-ring">
            <span class="row-title-wrap">
              <span>${esc(project.title)}</span>
              ${renderDiagonalArrow("row-arrow")}
            </span>
            <span aria-hidden="true" class="row-dots"></span>
            <span class="row-summary">${esc(project.summary)}</span>
          </a>
          <div aria-hidden="true" class="row-preview">
            ${previewFrame}
          </div>
        </div>`;
}

export function renderPhotoGrid(photos) {
  const cards = photos
    .map(
      (photo, index) => `<figure>
          <button type="button" data-photo-trigger data-photo-index="${index}" data-full-src="${esc(photo.url)}" data-caption="${esc(photo.caption)}" class="photo-btn focus-ring">
            <div class="photo-frame">
              <img src="${esc(photo.thumbUrl)}" alt="${esc(photo.caption || `photo ${index + 1}`)}" width="${photo.thumbWidth}" height="${photo.thumbHeight}" loading="${index < 4 ? "eager" : "lazy"}" decoding="async" class="photo-img" />
            </div>
            <p class="photo-caption">
              <span class="link-rule">${esc(photo.caption)}</span>
            </p>
          </button>
        </figure>`,
    )
    .join("\n        ");

  const lightboxPhotosJson = esc(
    JSON.stringify(photos.map((p) => ({ url: p.url, caption: p.caption }))),
  );

  return `<div class="photo-section">
      <div class="photo-grid photo-grid--gallery">
        ${cards}
      </div>
      <div hidden role="dialog" aria-modal="true" aria-label="enlarged photo preview" data-lightbox data-photos="${lightboxPhotosJson}" class="lightbox lightbox-backdrop">
        <div class="lightbox-topbar">
          <span data-lightbox-counter class="lightbox-counter">1 / ${photos.length}</span>
          <button type="button" data-lightbox-close class="lightbox-nav-btn lightbox-close focus-ring" aria-label="close preview">
            <span aria-hidden="true" class="lightbox-glyph">×</span>
          </button>
        </div>
        <div class="lightbox-arrows">
          <button type="button" data-lightbox-prev class="lightbox-nav-btn lightbox-arrow-btn lightbox-prev focus-ring" aria-label="previous photo">
            <span aria-hidden="true" class="lightbox-glyph">‹</span>
          </button>
          <button type="button" data-lightbox-next class="lightbox-nav-btn lightbox-arrow-btn lightbox-next focus-ring" aria-label="next photo">
            <span aria-hidden="true" class="lightbox-glyph">›</span>
          </button>
        </div>
        <div data-lightbox-media class="lightbox-media">
          <div class="lightbox-frame">
            <img data-lightbox-img alt="" class="lightbox-img" />
          </div>
          <p data-lightbox-caption class="lightbox-caption"></p>
        </div>
      </div>
    </div>`;
}

export function renderBulletList(items) {
  const rows = items.map((item) => `<li>${esc(item)}</li>`).join("\n            ");
  return `<ul class="build-list text-body">
            ${rows}
          </ul>`;
}

export function renderCollectionList(items, emptyText = "") {
  if (!items || items.length === 0) {
    return `<p class="empty-note">${esc(emptyText)}</p>`;
  }
  const rows = items
    .map(
      (item) => `<li class="collection-item">
            <span class="collection-item-title">${esc(item.title)}</span>${item.note ? ` · ${esc(item.note)}` : ""}
          </li>`,
    )
    .join("\n          ");
  return `<ul class="collection-list">
          ${rows}
        </ul>`;
}
