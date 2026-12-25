import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { DATA, ROLE } from "../data/resume.mjs";
import { renderProfileReadme } from "../scripts/profile-readme.mjs";

describe("renderProfileReadme", () => {
  it("renders bio, role, socials, projects, and stack from resume data", () => {
    const sample = {
      name: "Ada Lovelace",
      url: "https://ada.example.com",
      description: "Sample description",
      bio: ["builds engines & FastAPI v0.1.1 apps. writes notes in Pune."],
      avatarUrl: "/me-avatar.webp",
      featuredProjects: [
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
        {
          title: "Notes",
          slug: "notes",
          summary: "Markdown notes.",
          oneLiner: "Markdown notes.",
          githubUrl: "https://github.com/ada/notes",
          stack: ["Rust"],
          why: "w",
          how: ["h"],
        },
      ],
      coreStack: [{ category: "Languages", items: ["Python", "TypeScript"] }],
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

    const output = renderProfileReadme(sample, "AI & Systems Engineer");

    assert.ok(output.includes("# Ada Lovelace"));
    assert.ok(output.includes("builds engines &amp; FastAPI v0.1.1 apps.<br/>\nwrites notes in Pune."));
    assert.ok(output.includes("<sub>ada &nbsp;·&nbsp; AI &amp; Systems Engineer</sub>"));
    assert.ok(output.includes('<a href="https://ada.example.com"><img src="./me.webp"'));
    assert.ok(output.includes('<a href="https://linkedin.com/in/ada"><img src="./linkedin.svg"'));
    assert.ok(output.includes('<a href="https://x.com/ada"><img src="./x.svg"'));
    assert.ok(output.includes('<a href="mailto:ada@example.com"><img src="./gmail.svg"'));
    assert.ok(!output.includes('href="https://github.com/ada"'));
    assert.ok(
      output.includes(
        "- **[Engine](https://engine.example.com)** (`Python`, `TypeScript`, `SQLite`) · Analytical engine planner.",
      ),
    );
    assert.ok(output.includes("- **[Notes](https://github.com/ada/notes)** (`Rust`) · Markdown notes."));
    assert.ok(output.includes("- **Languages:** ![Python]("));
    assert.ok(output.includes("![TypeScript]("));
  });

  it("syncs the real portfolio DATA and ROLE cleanly", () => {
    const output = renderProfileReadme(DATA, ROLE);

    assert.ok(output.includes(`# ${DATA.name}`));
    for (const paragraph of DATA.bio) {
      for (const sentence of paragraph.split(/(?<=[.!?])\s+/)) {
        assert.ok(output.includes(sentence));
      }
    }
    for (const project of DATA.featuredProjects) {
      assert.ok(output.includes(`**[${project.title}]`));
      assert.ok(output.includes(project.oneLiner));
    }
    for (const group of DATA.coreStack) {
      assert.ok(output.includes(`- **${group.category}:**`));
      for (const item of group.items) {
        assert.ok(output.includes(`![${item}](`));
      }
    }
  });
});
