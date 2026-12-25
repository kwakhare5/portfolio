const SOCIAL_ICONS = {
  LinkedIn: { src: "./linkedin.svg", width: 16, height: 16 },
  X: { src: "./x.svg", width: 16, height: 16 },
  Email: { src: "./gmail.svg", width: 18, height: 14 },
};

const STACK_BADGES = {
  Python: "https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white",
  TypeScript: "https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white",
  JavaScript: "https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black",
  "Next.js": "https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white",
  React: "https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black",
  FastAPI: "https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white",
  "Node.js": "https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white",
  Groq: "https://img.shields.io/badge/Groq-F55036?style=flat-square",
  LangGraph: "https://img.shields.io/badge/LangGraph-1C3C3C?style=flat-square",
  "Swiggy MCP": "https://img.shields.io/badge/Swiggy%20MCP-FC8019?style=flat-square&logo=swiggy&logoColor=white",
  PostgreSQL: "https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white",
  Supabase: "https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=black",
  Drizzle: "https://img.shields.io/badge/Drizzle-C5F74F?style=flat-square&logo=drizzle&logoColor=black",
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
    .map((group) => {
      const items = group.items
        .map((item) => (STACK_BADGES[item] ? `![${item}](${STACK_BADGES[item]})` : item))
        .join(" ");
      return `- **${group.category}:** ${items}`;
    })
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
