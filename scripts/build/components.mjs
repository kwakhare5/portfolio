import { DATA } from "../../data/index.mjs";
import { escapeHtml as esc } from "../profile-readme.mjs";
import { renderDiagonalArrow } from "./shell.mjs";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Build place auto-link/highlight entries from DATA.places (trips with their own page link; others stay plain). */
function getPlaceEntries() {
  const seen = new Set();
  const entries = [];
  for (const trip of DATA.places) {
    const tripHref = `/places/${trip.slug}`;
    for (const stop of trip.stops || []) {
      if (seen.has(stop.name)) continue;
      seen.add(stop.name);
      if (trip.slug === "india") {
        entries.push({ label: stop.name, plain: true });
      } else {
        entries.push({ label: stop.name, href: tripHref, external: false });
      }
    }
    const countryLabel = trip.country === "uae" ? "UAE" : trip.country.charAt(0).toUpperCase() + trip.country.slice(1);
    if (!seen.has(countryLabel)) {
      seen.add(countryLabel);
      entries.push(
        trip.slug === "india" || trip.country === "uae"
          ? { label: countryLabel, plain: true }
          : { label: countryLabel, href: tripHref, external: false },
      );
    }
  }
  return entries;
}

/** Escape HTML first, then auto-link owned targets and highlight unlinked people/Swiggy/place names. */
export function linkifyProse(text, { includePages = false, excludeHref = "" } = {}) {
  const xSocial = DATA.contact.socials.find((social) => social.name.toLowerCase() === "x");
  const entries = [
    ...DATA.featuredProjects.map((project) => ({
      label: project.title,
      href: `/builds/${project.slug}`,
      external: false,
    })),
    {
      label: DATA.bio.clubName,
      href: DATA.bio.clubUrl,
      external: true,
    },
    {
      label: "Swiggy Dineout MCP",
      plain: true,
    },
    {
      label: "Swiggy Instamart",
      plain: true,
    },
    {
      label: "Swiggy Dineout",
      plain: true,
    },
    {
      label: "Swiggy MCP",
      plain: true,
    },
    {
      label: "Swiggy",
      plain: true,
    },
    {
      label: "Devang (Shiva)",
      plain: true,
    },
    {
      label: "Arnav Chandak",
      plain: true,
    },
    {
      label: "Ashmit",
      plain: true,
    },
    {
      label: "Atharva",
      plain: true,
    },
    ...getPlaceEntries(),
    ...(xSocial
      ? [
          {
            label: "on x",
            href: xSocial.url,
            external: true,
            prefix: "on ",
            text: "x",
          },
        ]
      : []),
    ...(includePages
      ? [
          { label: "places", href: "/places", external: false },
          { label: "writing", href: "/writing", external: false },
        ]
      : []),
  ].sort((a, b) => b.label.length - a.label.length);

  const map = new Map(entries.map((entry) => [esc(entry.label), entry]));
  const pattern = new RegExp(`(?<![A-Za-z0-9])(${entries.map((e) => escapeRegExp(esc(e.label))).join("|")})(?![A-Za-z0-9])`, "g");

  return esc(text).replace(pattern, (match) => {
    const entry = map.get(match);
    if (!entry) return match;
    if (entry.plain || (excludeHref && entry.href === excludeHref)) {
      const label = entry.text || match;
      return `${entry.prefix || ""}<span class="name-fg">${label}</span>`;
    }
    const ext = entry.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const prefix = entry.prefix || "";
    const label = entry.text || match;
    return `${prefix}<a href="${esc(entry.href)}"${ext} class="link-rule focus-ring link-prose">${label}</a>`;
  });
}

export function renderLightbox(photos) {
  const lightboxPhotosJson = esc(
    JSON.stringify(photos.map((p) => ({ url: p.url, caption: p.caption }))),
  );
  return `<div hidden role="dialog" aria-modal="true" aria-label="enlarged photo preview" data-lightbox data-photos="${lightboxPhotosJson}" class="lightbox lightbox-backdrop">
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
      </div>`;
}

export function renderPhotoCards(photos, startIndex = 0) {
  const cards = photos
    .map(
      (photo, offset) => {
        const index = startIndex + offset;
        return `<figure>
          <button type="button" data-photo-trigger data-photo-index="${index}" data-full-src="${esc(photo.url)}" data-caption="${esc(photo.caption)}" class="photo-btn focus-ring">
            <div class="photo-frame">
              <img src="${esc(photo.thumbUrl)}" alt="${esc(photo.caption || `photo ${index + 1}`)}" width="${photo.thumbWidth}" height="${photo.thumbHeight}" loading="${index < 4 ? "eager" : "lazy"}" decoding="async" class="photo-img" />
            </div>
            <p class="photo-caption">
              <span class="link-rule">${esc(photo.caption)}</span>
            </p>
          </button>
        </figure>`;
      },
    )
    .join("\n        ");

  return `<div class="photo-grid photo-grid--gallery">
        ${cards}
      </div>`;
}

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

export function renderBulletList(items, options = {}) {
  const rows = items.map((item) => `<li>${linkifyProse(item, options)}</li>`).join("\n            ");
  return `<ul class="build-list text-body">
            ${rows}
          </ul>`;
}

export function renderRelatedSection(items, color = "amber") {
  if (!items || items.length === 0) return "";
  const links = items
    .map(
      (item) =>
        `<a href="${esc(item.href)}" class="link-rule focus-ring link-blue">${esc(item.label)}</a>`,
    )
    .join("\n            ");
  return `\n\n        <section class="section-block">
          <h2 class="section-heading section-heading--${esc(color)}">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>related</span>
          </h2>
          <div class="inline-links">
            ${links}
          </div>
        </section>`;
}
