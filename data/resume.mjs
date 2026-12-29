/** Centralized portfolio data source (also synced to GitHub profile README). */

export const ROLE = "AI Engineer";

export const DATA = {
  name: "Karan Wakhare",
  url: "https://karan30.vercel.app",
  bio: {
    lead: "i build things i wish existed. mostly AI that does the boring stuff so i don't have to,",
    featuredSlug: "grocer",
    clubName: "Swiggy Builder Club",
    clubUrl: "https://mcp.swiggy.com/builders/",
  },
  artifactsDescription:
    "photos from my trips to Dubai, Singapore, Abu Dhabi, Udaipur, and Pune.",
  avatarUrl: "/me-avatar.webp",

  featuredProjects: [
    {
      title: "Grocer",
      slug: "grocer",
      summary: "Swiggy Instamart on Telegram",
      oneLiner:
        "order Swiggy Instamart groceries by sending a text on Telegram.",
      example:
        'text "milk and bread" → see live Swiggy prices → tap to add.',
      liveUrl: "https://grocerr.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Grocer",
      stack: ["Python", "FastAPI", "PostgreSQL", "Swiggy MCP", "Telegram", "Groq"],
      why: "grocery apps take too many taps when you already know what you want. Grocer lets you shop Swiggy Instamart over a quick chat.",
      whatItDoes: [
        "search in English or Hinglish, even with typos.",
        "add, remove, or clear cart items with quick buttons.",
        "pick a saved delivery address.",
        "check past orders, track delivery, or reorder in a tap.",
        "review your full Swiggy bill with a ₹1,000 order cap.",
      ],
      how: [
        "AI only understands your message. all prices, stock, and orders come straight from Swiggy.",
        "simple actions like cart and orders skip AI for faster replies.",
        "your login stays encrypted, and phone numbers or emails are never sent to AI.",
      ],
    },
    {
      title: "Recall",
      slug: "recall",
      summary: "tracks current decisions from messy threads",
      oneLiner:
        "turns messy team chats and issues into a clear list of what is true right now.",
      example:
        "paste notes or a GitHub link → pull out decisions → spot what changed or clashes.",
      liveUrl: "https://recal1.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/recall",
      stack: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Groq", "Gemini"],
      why: "teams and AI agents make mistakes when they act on old decisions buried in long threads. Recall keeps track of what is actually true today.",
      whatItDoes: [
        "organize decisions into project cards with quick search.",
        "paste notes or GitHub issue links; re-importing only grabs new comments.",
        "edit, accept, or skip pulled facts before saving them.",
        "flag clashing facts clearly instead of guessing the answer.",
        "click any fact to see the exact source quote and its history.",
      ],
      how: [
        "facts are never deleted or merged. replaced ones stay linked to what replaced them.",
        "every quote is checked word-for-word against the original text.",
        "AI agents can read the latest facts through a simple API.",
      ],
    },
    {
      title: "Latch",
      slug: "latch",
      summary: "stops AI agents from double-booking",
      oneLiner:
        "stops AI agents and slow networks from double-booking tables or losing your receipt.",
      example:
        'tap "Book" twice or hit a timeout → only 1 booking goes through → receipt saved forever.',
      liveUrl: "https://latchh.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Latch",
      stack: ["Python", "FastAPI", "PostgreSQL", "Next.js", "Gemini", "Swiggy Dineout MCP"],
      why: "Swiggy Dineout lets AI agents double-book if a request retries, and has no way to list past bookings if you lose the order ID. Latch sits in front to make every booking safe and traceable.",
      whatItDoes: [
        "blocks double-taps and retries so one request makes at most one booking.",
        "saves every booking attempt and receipt in a permanent history.",
        "works with both buttons and AI chat through the same safety layer.",
        "checks unclear bookings safely instead of booking again.",
        "includes a test demo for double-taps, timeouts, and crashes.",
      ],
      how: [
        "saves each booking attempt to the database before calling Swiggy.",
        "marks timed-out or crashed bookings as unclear and never retries them blindly.",
        "checks booking status directly when a response is missed.",
      ],
    },
    {
      title: "Beam",
      slug: "beam",
      summary: "Windows 11 floating pill for daily tools",
      oneLiner:
        "a small Windows 11 pill for music, files, clipboard, timers, and calendar.",
      example:
        "press Alt+Space → check your next meeting, pause music, or grab a recent clip.",
      liveUrl: "https://beamm.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/beam",
      stack: ["TypeScript", "Electron", "C#", ".NET 10", "SQLite"],
      why: "i got tired of switching apps just to pause music, start a timer, or grab an old copy-paste. Beam puts all of it one shortcut away.",
      whatItDoes: [
        "today view with your next event, focus timer, music, and recent clip.",
        "calendar reminders and one-click meeting join links.",
        "file shelf and recent downloads in one place.",
        "searchable clipboard history with pins and ignored apps.",
        "media controls and quick search across everything.",
      ],
      how: [
        "runs on Windows 11 with a small helper for system media controls.",
        "clipboard, files, and cached events stay on your PC.",
        "works from the keyboard with Alt+Space, /, and Ctrl+1 to 5.",
      ],
    },
    {
      title: "Git for Prompts",
      slug: "git-for-prompts",
      summary: "version control and tests for AI prompts",
      oneLiner:
        "save versions of AI prompts and test if edits actually make them better.",
      example:
        "save a prompt change → test it on past cases → see if it improved or broke.",
      liveUrl: "https://gitforprompts.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Git-for-Prompts",
      stack: ["Next.js", "TypeScript", "Drizzle", "PostgreSQL", "SQLite", "Groq", "OpenRouter"],
      why: "small prompt edits can quietly break an AI app or raise costs. Git for Prompts helps you track every change and prove whether it helped.",
      whatItDoes: [
        "save prompt, model, and output settings together with side-by-side diffs.",
        "run each test multiple times to catch flaky results and provider errors.",
        "compare two versions to see if the new one is better, worse, or unclear.",
        "check if an AI grader actually agrees with human labels.",
        "find the exact prompt change that caused a drop, plus cost and speed.",
      ],
      how: [
        "CLI runs locally on your machine; the web app syncs versions for sharing.",
        "tested on real prompt history from Grocer across 36 test cases.",
        "works with Groq and OpenRouter models.",
      ],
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

export const SITE_NAME = DATA.name;
export const SITE_TITLE = `${DATA.name} | ${ROLE}`;
export const SITE_DESCRIPTION = `${DATA.name}, ${ROLE}.`;
