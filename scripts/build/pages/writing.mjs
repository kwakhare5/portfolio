import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse } from "../components.mjs";
import { renderDocument, renderFooter, renderSubpageBack, renderTopbar } from "../shell.mjs";

export function renderWritingPage() {
  const publishedCount = DATA.posts.filter((post) => !post.comingSoon).length;
  const postItems = DATA.posts
    .map((post) => {
      const titleMarkup = post.comingSoon
        ? `<span class="text-fg">${esc(post.title)}</span>`
        : `<a href="/writing/${esc(post.slug)}" class="link-rule focus-ring link-prose">${esc(post.title)}</a>`;
      return `<article class="post-item">
          <div class="post-head">
            ${titleMarkup}
            <span class="post-date">${esc(post.date)}</span>
          </div>
          <p class="text-muted">${esc(post.summary)}</p>
        </article>`;
    })
    .join("\n        ");

  const body = `<main class="stack-sub">
      ${renderTopbar("/writing")}

      <header class="subpage-header header-gap-top">
        ${renderSubpageBack("/", "home")}
        <div class="subpage-title-row">
          <h1 class="subpage-h1">writing</h1>
          <span class="text-muted tabular-nums">${publishedCount} posts</span>
        </div>
        <p class="text-body">short honest posts on what i build, what breaks, and where i'm headed.</p>
      </header>

      <div class="post-list section-gap-top">
        ${postItems}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `writing | ${DATA.name}`,
    description: `writing by ${DATA.name}.`,
    canonicalPath: "/writing",
    body,
  });
}

export function renderPostPage(post) {
  const colors = ["terracotta", "amber", "green", "purple"];
  const sectionsMarkup = post.sections
    .map((sec, idx) => {
      const color = colors[idx % colors.length];
      const paras = sec.paragraphs
        .map((p) => `<p>${linkifyProse(p)}</p>`)
        .join("\n            ");
      return `<section class="section-block">
          <h2 class="section-heading section-heading--${color}">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>${esc(sec.heading)}</span>
          </h2>
          <div class="prose-stack text-body">
            ${paras}
          </div>
        </section>`;
    })
    .join("\n\n        ");

  const body = `<main class="stack-sub">
      ${renderTopbar(`/writing/${post.slug}`)}

      <header class="subpage-header header-gap-top">
        ${renderSubpageBack("/writing", "writing")}
        <h1 class="subpage-h1">${esc(post.title)}</h1>
        <p class="post-date">${esc(post.date)}</p>
        <p class="text-body">${esc(post.summary)}</p>
      </header>

      <div class="stack-main section-gap-top">
        ${sectionsMarkup}
      </div>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: `${post.title} | ${DATA.name}`,
    description: post.summary,
    canonicalPath: `/writing/${post.slug}`,
    body,
  });
}
