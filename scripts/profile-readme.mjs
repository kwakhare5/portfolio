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
export function renderProfileReadme(data) {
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

  return `<div align="center">

# ${escapeHtml(data.name)}

<p>${bioText}</p>

${socialLinks}

</div>

---

## builds

${selectedWorkMarkdown}
`;
}
