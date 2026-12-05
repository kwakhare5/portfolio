import { describe, it, expect } from "vitest";
import { DATA, ROLE, type ResumeData } from "@/data/resume";
import { renderProfileReadme } from "./profile-readme";

describe("renderProfileReadme", () => {
  it("renders bio, role, socials, projects, and stack from resume data", () => {
    const sample: ResumeData = {
      name: "Ada Lovelace",
      url: "https://ada.example.com",
      description: "Sample description",
      bio: ["builds engines & Next.js v0.1.1 apps. writes notes in Pune."],
      avatarUrl: "/me.png",
      featuredProjects: [
        {
          title: "Engine",
          slug: "engine",
          icon: "box",
          oneLiner: "Analytical engine planner.",
          liveUrl: "https://engine.example.com",
          githubUrl: "https://github.com/ada/engine",
          stack: ["Python", "TypeScript", "SQLite", "Docker"],
          schemaCategory: "DeveloperApplication",
          schemaPlatform: "Web",
          specs: {
            problem: "p",
            architecture: "a",
            highlights: ["h"],
            status: "s",
          },
        },
        {
          title: "Notes",
          slug: "notes",
          icon: "prompt",
          oneLiner: "Markdown notes.",
          githubUrl: "https://github.com/ada/notes",
          stack: ["Rust"],
          schemaCategory: "DeveloperApplication",
          schemaPlatform: "CLI",
          specs: {
            problem: "p",
            architecture: "a",
            highlights: ["h"],
            status: "s",
          },
        },
      ],
      coreStack: [
        { category: "Languages", items: ["Python", "TypeScript"] },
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

    const output = renderProfileReadme(sample, "AI & Systems Engineer");

    expect(output).toContain("# Ada Lovelace");
    expect(output).toContain("builds engines &amp; Next.js v0.1.1 apps.<br/>\nwrites notes in Pune.");
    expect(output).toContain("<sub>ada &nbsp;·&nbsp; AI &amp; Systems Engineer</sub>");
    expect(output).toContain('<a href="https://ada.example.com"><img src="./me.webp"');
    expect(output).toContain('<a href="https://linkedin.com/in/ada"><img src="./linkedin.svg"');
    expect(output).toContain('<a href="https://x.com/ada"><img src="./x.svg"');
    expect(output).toContain('<a href="mailto:ada@example.com"><img src="./gmail.svg"');
    expect(output).not.toContain('href="https://github.com/ada"');
    expect(output).toContain(
      "- **[Engine](https://engine.example.com)** (`Python`, `TypeScript`, `SQLite`) — Analytical engine planner.",
    );
    expect(output).toContain(
      "- **[Notes](https://github.com/ada/notes)** (`Rust`) — Markdown notes.",
    );
    expect(output).toContain("- **Languages:** Python, TypeScript");
  });

  it("syncs the real portfolio DATA and ROLE cleanly", () => {
    const output = renderProfileReadme(DATA, ROLE);

    expect(output).toContain(`# ${DATA.name}`);
    for (const paragraph of DATA.bio) {
      for (const sentence of paragraph.split(/(?<=[.!?])\s+/)) {
        expect(output).toContain(sentence);
      }
    }
    for (const project of DATA.featuredProjects) {
      expect(output).toContain(`**[${project.title}]`);
      expect(output).toContain(project.oneLiner);
    }
    for (const group of DATA.coreStack) {
      expect(output).toContain(`- **${group.category}:** ${group.items.join(", ")}`);
    }
  });
});
