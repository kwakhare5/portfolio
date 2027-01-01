import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { renderCollectionList } from "../components.mjs";
import { renderDocument, renderFooter, renderSubpageBack, renderTopbar } from "../shell.mjs";

export function renderCollectionPage() {
  const { movies, tools, wishlist } = DATA.collection;
  const sections = [
    { title: "tools & setup", color: "amber", items: tools },
    { title: "movies & shows", color: "terracotta", items: movies },
    { title: "wishlist", color: "purple", items: wishlist },
  ].filter((sec) => sec.items && sec.items.length > 0);

  const sectionsMarkup = sections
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
      ${renderTopbar("/collection")}

      <header class="subpage-header header-gap-top">
        ${renderSubpageBack("/", "home")}
        <h1 class="subpage-h1">collection</h1>
        <p class="text-body">a living list of tools i actually use and movies i love.</p>
      </header>

      <div class="stack-main section-gap-top">
        ${sectionsMarkup}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `collection | ${DATA.name}`,
    description: `tools and movies from ${DATA.name}.`,
    canonicalPath: "/collection",
    body,
  });
}
