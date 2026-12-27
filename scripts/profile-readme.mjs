const PROFILE_BIO_HTML =
  'I build things I wish existed.<br/>\n<a href="https://grocerr.vercel.app/">Grocer</a> got me into the <a href="https://mcp.swiggy.com/builders/">Swiggy Builder Club</a>.';

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderSocialLink(name, url) {
  return `<a href="${escapeHtml(url)}">${escapeHtml(name)}</a>`;
}

/**
 * Generates the GitHub profile README from the portfolio's centralized resume data.
 */
export function renderProfileReadme(data) {
  const socialLinks = [
    renderSocialLink("Portfolio", data.url),
    ...data.contact.socials
      .filter((item) => item.name.toLowerCase() !== "github")
      .map((item) => renderSocialLink(item.name, item.url)),
  ].join(" &nbsp;·&nbsp;\n");

  return `<div align="center">

# ${escapeHtml(data.name)}

<p>${PROFILE_BIO_HTML}</p>

${socialLinks}

</div>
`;
}
