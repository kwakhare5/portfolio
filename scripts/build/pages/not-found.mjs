import { DATA } from "../../../data/resume.mjs";
import { renderDocument } from "../shell.mjs";

export function renderNotFoundPage() {
  const body = `<main class="not-found">
      <div class="not-found-inner">
        <h1 class="subpage-h1">404</h1>
        <h2 class="not-found-subtitle">page not found</h2>
        <p class="not-found-copy">this page does not exist or has moved.</p>
        <div class="not-found-cta">
          <a href="/" class="link-rule focus-ring touch-hit link-blue">
            <span aria-hidden="true">←</span>
            <span>return home</span>
          </a>
        </div>
      </div>
    </main>`;

  return renderDocument({
    title: `404 | page not found | ${DATA.name}`,
    description: "this page does not exist or has moved.",
    canonicalPath: "/404",
    body,
    includeNoIndex: true,
  });
}
