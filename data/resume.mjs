/** Centralized portfolio data source (also synced to GitHub profile README). */

export const DATA = {
  name: "Karan Wakhare",
  url: "https://karan30.vercel.app",
  description:
    "Karan Wakhare is an AI engineer and full stack developer in Pune. He builds AI agents, developer tools, and desktop apps including Beam, Grocer, Git for Prompts, and Recall.",
  bio: [
    "I build AI agents and full-stack apps with Python and TypeScript. Grocer is one of them, which got me into the Swiggy Builder Club.",
  ],
  avatarUrl: "/me-avatar.webp",

  featuredProjects: [
    {
      title: "Beam",
      slug: "beam",
      summary: "Offline Windows 11 taskbar pill",
      oneLiner:
        "A small pill above the Windows 11 taskbar for music, quick file drops, timers, and my calendar.",
      liveUrl: "https://beamm.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/beam",
      stack: ["TypeScript", "Electron", "Vite", ".NET", "Windows SMTC"],
      why: "I got tired of switching apps just to pause music, start a timer, or grab a file I had just saved, so I built a tiny pill that stays above the taskbar and opens with Alt+Space.",
      how: [
        "It hooks into Windows SMTC for media playback, lets you drag files straight into Explorer, hides itself in fullscreen, and stays completely offline at around 90 MB of memory.",
        "v0.1.1 is out with a Windows installer, and the live link runs an interactive demo in the browser.",
      ],
    },
    {
      title: "Grocer",
      slug: "grocer",
      summary: "Telegram grocery agent for Instamart",
      oneLiner:
        "Text Grocer your grocery list on Telegram and it builds your Instamart cart after checking live stock.",
      liveUrl: "https://grocerr.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Grocer",
      stack: ["Python", "FastAPI", "Swiggy Instamart MCP", "Telegram API", "Next.js"],
      why: "When one item goes out of stock or a pack size changes, grocery apps often force you to rebuild the cart. Grocer takes a plain Telegram list, checks live inventory, and suggests real swaps before checkout.",
      how: [
        "The AI only parses the message. A Python server checks live stock, prices, and coupons through Swiggy Instamart MCP, caps orders at ₹1,000, deletes cart and address data after 24 hours, and waits for your tap in Telegram before ordering.",
        "Checkout is wired up and tested across 293 checks, though no real order has been placed with it yet.",
      ],
    },
    {
      title: "Git for Prompts",
      slug: "git-for-prompts",
      summary: "Version control and evals for AI prompts",
      oneLiner:
        "Save every prompt edit, run repeat evaluations, calibrate judges, and bisect regressions.",
      liveUrl: "https://gitforprompts.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Git-for-Prompts",
      stack: ["Next.js", "TypeScript", "Drizzle", "Monaco Editor", "PostgreSQL", "Tailwind CSS"],
      why: "Prompts usually end up in loose text files where a small edit quietly breaks the output or raises token cost. Git for Prompts brings version commits and side-by-side diffs to prompt templates, model settings, and expected outputs.",
      how: [
        "The CLI runs offline against a local database, executes repeat evaluations across Groq, OpenAI, Anthropic, and Ollama, calibrates judge scoring, and lets you bisect regressions to the exact commit. To share versions, the web studio syncs to Postgres with hashed API keys and signed webhooks.",
        "It also connects to Claude Desktop or Cursor over MCP, with tests running against a real Postgres database.",
      ],
    },
    {
      title: "Recall",
      slug: "recall",
      summary: "Memory layer for teams and AI agents",
      oneLiner:
        "A memory layer for teams and AI agents that tracks what is true right now from messy threads.",
      liveUrl: "https://recal1.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/recall",
      stack: ["TypeScript"],
      why: "Important decisions get buried across long chat threads and documents, leaving both teammates and AI agents acting on outdated context. Recall extracts and tracks what is currently true.",
      how: [
        "It ingests messy threads and surfaces up-to-date facts so teams and agents can query current state instead of re-reading entire conversations.",
      ],
    },
  ],

  coreStack: [
    {
      category: "Languages",
      items: ["Python", "TypeScript", "JavaScript"],
    },
    {
      category: "Frameworks",
      items: ["Next.js", "React", "FastAPI", "Node.js"],
    },
    {
      category: "AI",
      items: ["Groq", "LangGraph", "Swiggy MCP"],
    },
    {
      category: "Data",
      items: ["PostgreSQL", "Supabase", "Drizzle"],
    },
  ],

  photos: [
    {
      url: "/photos/burj-khalifa-clouds.jpg",
      thumbUrl: "/photos/thumbs/burj-khalifa-clouds.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "downtown, dubai",
    },
    {
      url: "/photos/supertree-grove-gardens-by-the-bay.jpg",
      thumbUrl: "/photos/thumbs/supertree-grove-gardens-by-the-bay.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "gardens by the bay, singapore",
    },
    {
      url: "/photos/sheikh-zayed-grand-mosque.jpg",
      thumbUrl: "/photos/thumbs/sheikh-zayed-grand-mosque.webp",
      thumbWidth: 440,
      thumbHeight: 782,
      caption: "grand mosque, abu dhabi",
    },
    {
      url: "/photos/marina-barrage-singapore.jpg",
      thumbUrl: "/photos/thumbs/marina-barrage-singapore.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "marina barrage, singapore",
    },
    {
      url: "/photos/burj-al-arab-gulf.jpg",
      thumbUrl: "/photos/thumbs/burj-al-arab-gulf.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "arabian gulf, dubai",
    },
    {
      url: "/photos/founders-memorial-abu-dhabi.jpg",
      thumbUrl: "/photos/thumbs/founders-memorial-abu-dhabi.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "founders memorial, abu dhabi",
    },
    {
      url: "/photos/dubai-marina-golden-hour.jpg",
      thumbUrl: "/photos/thumbs/dubai-marina-golden-hour.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "dubai marina",
    },
    {
      url: "/photos/pawna-lake-sunset.jpg",
      thumbUrl: "/photos/thumbs/pawna-lake-sunset.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "pawna lake, lonavala",
    },
    {
      url: "/photos/burj-khalifa-night.jpg",
      thumbUrl: "/photos/thumbs/burj-khalifa-night.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "burj khalifa at night, dubai",
    },
    {
      url: "/photos/dubai-at-the-top.jpg",
      thumbUrl: "/photos/thumbs/dubai-at-the-top.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "at the top, dubai",
    },
    {
      url: "/photos/dubai-skyline-mist.jpg",
      thumbUrl: "/photos/thumbs/dubai-skyline-mist.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "dubai skyline",
    },
    {
      url: "/photos/sentosa-beach-singapore.jpg",
      thumbUrl: "/photos/thumbs/sentosa-beach-singapore.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "sentosa island, singapore",
    },
    {
      url: "/photos/singapore-flyer-marina-bay.jpg",
      thumbUrl: "/photos/thumbs/singapore-flyer-marina-bay.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "singapore flyer, singapore",
    },
    {
      url: "/photos/lake-pichola-udaipur.jpg",
      thumbUrl: "/photos/thumbs/lake-pichola-udaipur.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "lake pichola, udaipur",
    },
  ],

  contact: {
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/kwakhare5",
      },
      {
        name: "X",
        url: "https://x.com/kwakhare5",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/karanwakhare",
      },
      {
        name: "Email",
        url: "mailto:kwakhare5@gmail.com",
      },
    ],
  },
};

export const ROLE = "AI Engineer & Full Stack Developer";
export const SITE_NAME = `${DATA.name} Portfolio`;
export const SITE_TITLE = `${DATA.name} | ${ROLE}`;
export const SITE_DESCRIPTION = DATA.description;
