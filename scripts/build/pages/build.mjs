import { DATA } from "../../../data/resume.mjs";
import { escapeHtml as esc } from "../../profile-readme.mjs";
import { linkifyProse, renderBulletList, renderProjectRow } from "../components.mjs";
import {
  renderDiagonalArrow,
  renderDocument,
  renderFooter,
  renderGitHubIcon,
  renderTopbar,
} from "../shell.mjs";

export function renderBuildPage(project) {
  const fullTitle = `${project.title} | ${DATA.name}`;
  const otherProjects = DATA.featuredProjects.filter((item) => item.slug !== project.slug);

  const liveLink = project.liveUrl
    ? `<a href="${esc(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="action-link touch-hit focus-ring">
            <span aria-hidden="true" class="action-dot"></span>
            <span class="link-rule">live</span>
            ${renderDiagonalArrow("action-arrow")}
          </a>`
    : "";

  const githubLink = project.githubUrl
    ? `<a href="${esc(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="action-link touch-hit focus-ring">
            ${renderGitHubIcon("action-github")}
            <span class="link-rule">github</span>
            ${renderDiagonalArrow("action-arrow")}
          </a>`
    : "";

  const storyPost = DATA.posts.find((p) => !p.comingSoon && p.related?.some((r) => r.href === `/builds/${project.slug}`));
  const storyLink = storyPost
    ? `<a href="/writing/${esc(storyPost.slug)}" class="action-link touch-hit focus-ring">
            <span class="link-rule">story</span>
          </a>`
    : "";

  const exampleLine = project.example
    ? `<p class="build-example">${esc(project.example)}</p>`
    : "";

  const linkOpts = { excludeHref: `/builds/${project.slug}` };

  const whatItDoesSection = project.whatItDoes?.length
    ? `\n        <section class="section-block">
          <h2 class="section-heading section-heading--amber">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>what it does</span>
          </h2>
          ${renderBulletList(project.whatItDoes, linkOpts)}
        </section>`
    : "";

  const otherRows = otherProjects.map(renderProjectRow).join("\n          ");

  const body = `<main class="stack-sub">
      ${renderTopbar(`/builds/${project.slug}`, { backHref: "/#builds", backLabel: "back to builds" })}

      <header class="subpage-header header-gap-top">
        <h1 class="subpage-h1">${esc(project.title)}</h1>
        <p class="text-body">${linkifyProse(project.oneLiner, linkOpts)}</p>
        ${exampleLine}
        <div class="build-actions">
          ${liveLink}
          ${githubLink}
          ${storyLink}
        </div>
      </header>

      <div class="stack-main section-gap-top">
        <section class="section-block">
          <h2 class="section-heading section-heading--terracotta">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>why</span>
          </h2>
          <p class="text-body">${linkifyProse(project.why, linkOpts)}</p>
        </section>${whatItDoesSection}

        <section class="section-block">
          <h2 class="section-heading section-heading--green">
            <span class="heading-hash" aria-hidden="true">#</span>
            <span>how</span>
          </h2>
          <div class="prose-stack text-body">
            ${renderBulletList(project.how, linkOpts)}
            <p class="build-stack-line">
              <span class="text-body">built with</span> ${esc(project.stack.join(", "))}
            </p>
          </div>
        </section>
      </div>

      <nav class="other-builds section-gap-top" aria-label="other builds">
        <p class="other-builds-label">other builds</p>
        <div class="rows-spotlight rows-list other-builds-list">
          ${otherRows}
        </div>
      </nav>

      ${renderFooter("section-gap-top")}
    </main>`;

  return renderDocument({
    title: fullTitle,
    description: project.oneLiner,
    canonicalPath: `/builds/${project.slug}`,
    body,
  });
}
