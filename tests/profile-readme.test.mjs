import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { DATA } from "../data/resume.mjs";
import { renderProfileReadme } from "../scripts/profile-readme.mjs";

const EXPECTED_BIO_HTML =
  '<p>i build things i wish existed. mostly AI that does the boring stuff so i don\'t have to,<br />like <a href="https://grocerr.vercel.app/">Grocer</a>, which got me into the <a href="https://mcp.swiggy.com/builders/">Swiggy Builder Club</a>.</p>';

describe("renderProfileReadme", () => {
  it("renders name, profile bio, and socials with icons and no builds section", () => {
    const sample = {
      name: "Ada Lovelace",
      url: "https://ada.example.com",
      description: "Sample description",
      bio: {
        lead: "i build things i wish existed.",
        featuredSlug: "grocer",
        clubName: "Swiggy Builder Club",
        clubUrl: "https://mcp.swiggy.com/builders/",
      },
      avatarUrl: "/me-avatar.webp",
      featuredProjects: [
        {
          title: "Grocer",
          slug: "grocer",
          summary: "Groceries on Telegram.",
          oneLiner: "Groceries on Telegram.",
          liveUrl: "https://grocer.example.com/",
          githubUrl: "https://github.com/ada/grocer",
          stack: ["Python"],
          why: "w",
          how: ["h"],
        },
        {
          title: "Engine",
          slug: "engine",
          summary: "Analytical engine planner.",
          oneLiner: "Analytical engine planner.",
          liveUrl: "https://engine.example.com",
          githubUrl: "https://github.com/ada/engine",
          stack: ["Python", "TypeScript", "SQLite", "Docker"],
          why: "w",
          how: ["h"],
        },
      ],
      photos: [],
      contact: {
        socials: [
          { name: "GitHub", url: "https://github.com/ada" },
          { name: "LinkedIn", url: "https://linkedin.com/in/ada" },
          { name: "X", url: "https://x.com/ada" },
          { name: "Email", url: "mailto:ada@example.com" },
        ],
      },
    };

    const output = renderProfileReadme(sample);

    assert.ok(output.includes("# Ada Lovelace"));
    assert.ok(output.includes('href="https://grocer.example.com/"'));
    assert.ok(!output.includes("<sub>"));
    assert.ok(output.includes('<a href="https://ada.example.com"><img src="./me.webp"'));
    assert.ok(output.includes('<a href="https://linkedin.com/in/ada"><img src="./linkedin.svg"'));
    assert.ok(output.includes('<a href="https://x.com/ada"><img src="./x.svg"'));
    assert.ok(output.includes('<a href="mailto:ada@example.com"><img src="./gmail.svg"'));
    assert.ok(!output.includes('href="https://github.com/ada"'));
    assert.ok(!output.includes('width="96" height="96"'));
    assert.ok(!output.includes("## builds"));
    assert.ok(!output.includes("Engine"));
  });

  it("syncs the real portfolio DATA cleanly", () => {
    const output = renderProfileReadme(DATA);

    assert.ok(output.includes(`# ${DATA.name}`));
    assert.ok(output.includes(EXPECTED_BIO_HTML));
    assert.ok(output.includes('src="./me.webp"'));
    assert.ok(output.includes('src="./x.svg"'));
    assert.ok(output.includes('src="./linkedin.svg"'));
    assert.ok(output.includes('src="./gmail.svg"'));
    assert.ok(!output.includes("## builds"));
  });
});
