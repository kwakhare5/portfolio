function renderBioHtml(data) {
  const { lead, featuredSlug, clubName, clubUrl } = data.bio;
  const featured = data.featuredProjects?.find((project) => project.slug === featuredSlug);
  const featuredLink = featured
    ? `<a href="${escapeHtml(featured.liveUrl)}">${escapeHtml(featured.title)}</a>`
    : escapeHtml(featuredSlug);
  return `${escapeHtml(lead)}<br />like ${featuredLink}, which got me into the <a href="${escapeHtml(clubUrl)}">${escapeHtml(clubName)}</a>.`;
}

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

/**
 * Generates the GitHub profile README from the portfolio's centralized resume data.
 */
export function renderProfileReadme(data) {
  const socialLinks = [
    renderSocialLink("Portfolio", data.url, { src: "./me.webp", width: 16, height: 16 }),
    ...data.contact.socials
      .filter((item) => item.name.toLowerCase() !== "github")
      .map((item) => renderSocialLink(item.name, item.url, SOCIAL_ICONS[item.name])),
  ].join(" &nbsp;•&nbsp;\n");

  return `<div align="center">

# ${escapeHtml(data.name)}

<p>${renderBioHtml(data)}</p>

${socialLinks}

</div>
`;
}
