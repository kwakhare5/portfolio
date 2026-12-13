const SOCIAL_ICONS = {
  LinkedIn: { src: "./linkedin.svg", width: 16, height: 16 },
  X: { src: "./x.svg", width: 16, height: 16 },
  Email: { src: "./gmail.svg", width: 18, height: 14 },
};

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function extractGitHubHandle(socials) {
  const github = socials.find((item) => item.name.toLowerCase() === "github");
  if (!github) return null;

  try {
    const parsed = new URL(github.url);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    return segment ?? null;
  } catch {
    return null;
  }
}

function renderSocialLink(name, url, icon) {
  const safeUrl = escapeHtml(url);
  const safeName = escapeHtml(name);
  if (!icon) {
    return `<a href="${safeUrl}">${safeName}</a>`;
  }
  return `<a href="${safeUrl}"><img src="${icon.src}" width="${icon.width}" height="${icon.height}" align="absmiddle" alt="${safeName}" /> ${safeName}</a>`;
}

function splitBioLines(bio) {
  return bio
    .flatMap((paragraph) => paragraph.trim().split(/(?<=[.!?])\s+/))
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Generates the GitHub profile README from the portfolio's centralized resume data.
 */
export function renderProfileReadme(data, role) {
  const handle = extractGitHubHandle(data.contact.socials);
  const subtitleParts = [handle, role].filter(Boolean);
  const subtitle = subtitleParts.map(escapeHtml).join(" &nbsp;·&nbsp; ");

  const bioText = splitBioLines(data.bio).map(escapeHtml).join("<br/>\n");

  const socialLinks = [
    renderSocialLink("Portfolio", data.url, { src: "./me.webp", width: 16, height: 16 }),
    ...data.contact.socials
      .filter((item) => item.name.toLowerCase() !== "github")
      .map((item) => renderSocialLink(item.name, item.url, SOCIAL_ICONS[item.name])),
  ].join(" &nbsp;•&nbsp;\n");

  const selectedWorkMarkdown = data.featuredProjects
    .map((project) => {
      const targetUrl = project.liveUrl || project.githubUrl || data.url;
      const topStack = project.stack
        .slice(0, 3)
        .map((item) => `\`${item}\``)
        .join(", ");
      return `- **[${project.title}](${targetUrl})** (${topStack}) · ${project.oneLiner}`;
    })
    .join("\n");

  const stackMarkdown = data.coreStack
    .map((group) => `- **${group.category}:** ${group.items.join(", ")}`)
    .join("\n");

  return `<div align="center">

<a href="${escapeHtml(data.url)}">
  <img src="./me.webp" width="96" height="96" alt="${escapeHtml(data.name)}" />
</a>

# ${escapeHtml(data.name)}

<p>${bioText}<br/>
<sub>${subtitle}</sub></p>

${socialLinks}

</div>

---

## Selected Work

${selectedWorkMarkdown}

---

## Stack & Tooling

${stackMarkdown}
`;
}
