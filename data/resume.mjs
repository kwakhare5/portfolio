/** Centralized portfolio data source (also synced to GitHub profile README). */

export const ROLE = "AI Engineer";

export const DATA = {
  name: "Karan Wakhare",
  url: "https://karan30.vercel.app",
  bio: {
    lead: "i build things i wish existed",
    featuredSlug: "grocer",
    clubName: "Swiggy Builder Club",
    clubUrl: "https://mcp.swiggy.com/builders/",
  },
  avatarUrl: "/me-avatar.webp",

  now: {
    city: "pune, india",
    updated: "jan 2027",
    lines: [
      "building real ai tools and learning the engineering underneath them (apis, auth, databases, debugging).",
      "looking for an AI Engineer role or paid internship at an ai startup (including yc-backed teams).",
      "writing short honest posts about what i build, break, and learn.",
    ],
  },

  goals: {
    year: 2027,
    items: [
      {
        title: "land an AI Engineer role or paid internship at an ai startup",
        current: 0,
        target: 1,
        note: "including yc-backed teams, or hit first real product revenue.",
      },
      {
        title: "travel to 2 to 3 new countries or places",
        current: 0,
        target: 3,
        note: "see where i have been on places.",
      },
      {
        title: "write and publish posts regularly",
        current: 4,
        target: 12,
        note: "4 posts live in writing.",
      },
      {
        title: "grow audience and share builds in public on x and github",
        current: 0,
        target: 1,
        note: "posting progress, tradeoffs, and demos as i ship.",
      },
    ],
    recap2026: {
      summary: "shipped 5 live builds and visited 3 countries.",
      builds: ["Grocer", "Recall", "Latch", "Beam", "Git for Prompts"],
      countries: ["india", "uae", "singapore"],
    },
  },

  posts: [
    {
      slug: "2027-what-im-focused-on",
      title: "2027: what i'm focused on",
      date: "jan 1, 2027",
      summary: "four simple goals for the year and keeping the bar high.",
      sections: [
        {
          heading: "the plan",
          paragraphs: [
            "i don't want a huge list of vague resolutions. this year comes down to four things.",
            "first, land an AI Engineer role or paid internship at an ai startup (including yc-backed teams), or make my first real revenue from something i built.",
            "second, write more. i build a lot of things and rarely explain what broke or what actually worked.",
            "third, share in public on x and github more consistently instead of waiting until something feels finished.",
            "fourth, travel to 2 or 3 new places so life isn't only a laptop screen.",
          ],
        },
        {
          heading: "how i'm working",
          paragraphs: [
            "i learn by shipping instead of tutorials: prompting, testing, inspecting, and fixing.",
            "this year i'm going deeper on the engineering underneath my builds, especially apis, auth, databases, and debugging.",
          ],
        },
      ],
    },
    {
      slug: "what-i-built-in-2026",
      title: "what i built in 2026",
      date: "dec 31, 2026",
      summary: "five live builds, a few trips, and what each project taught me.",
      sections: [
        {
          heading: "how it started",
          paragraphs: [
            "i started building real tools with ai about 4 to 5 months before the end of 2026. i learned by shipping instead of watching tutorials: prompting, testing, inspecting what broke, and fixing it.",
            "shipping Grocer got me into the Swiggy Builder Club, and that pushed me to keep building and go deeper on the engineering underneath.",
          ],
        },
        {
          heading: "five builds",
          paragraphs: [
            "Grocer lets you order Swiggy Instamart groceries on telegram by sending a quick message. Latch sits in front of Swiggy Dineout so ai agents and slow networks cannot double-book tables.",
            "Recall turns messy threads and github issues into a clear list of what is true right now. Git for Prompts lets you version prompts and test if edits actually made them better. Beam is a small windows 11 pill for music, files, clipboard, timers, and calendar.",
          ],
        },
        {
          heading: "outside code",
          paragraphs: [
            "i went to singapore in jan 2026 (gardens by the bay, marina barrage, sentosa, ntu, nus, and jewel changi), and dubai and abu dhabi in sep 2026 starting sep 5. i bought an iphone 16 pro in abu dhabi and still kind of regret not buying a macbook instead.",
            "back home in india, i also got to udaipur and lonavala. the photos live under places.",
          ],
        },
      ],
    },
    {
      slug: "why-i-built-grocer",
      title: "why i built Grocer",
      date: "nov 12, 2026",
      summary: "grocery apps take too many taps when you already know what you want.",
      sections: [
        {
          heading: "the itch",
          paragraphs: [
            "when you already know you need milk and bread, opening a grocery app and tapping through banners feels slow.",
            "i wanted to text what i needed on telegram, see real Swiggy Instamart prices, and tap to add.",
          ],
        },
        {
          heading: "what actually worked",
          paragraphs: [
            "letting ai only understand the message kept it reliable. all prices, stock, and orders come straight from Swiggy.",
            "simple actions like cart updates and past orders skip ai completely for faster replies. that also taught me how easy it is to break prompts, which led directly to Git for Prompts.",
          ],
        },
      ],
    },
    {
      slug: "stopping-ai-agents-from-double-booking",
      title: "stopping ai agents from double-booking",
      date: "oct 24, 2026",
      summary: "why i built Latch in front of Swiggy Dineout MCP.",
      sections: [
        {
          heading: "the problem",
          paragraphs: [
            "ai agents retry when a network call is slow. with real actions like booking a table, a blind retry turns into a double-booking.",
            "Swiggy Dineout also had no way to list past bookings if you lost the order id.",
          ],
        },
        {
          heading: "the fix",
          paragraphs: [
            "Latch saves every booking attempt to postgres before calling Swiggy.",
            "if a request times out or crashes, it marks the booking as unclear and never retries it blindly. both buttons and ai chat go through the same safety layer.",
          ],
        },
      ],
    },
  ],

  places: [
    {
      country: "india",
      note: "based in pune, roots in nashik, plus quick breaks in udaipur and lonavala.",
      stops: [
        { name: "pune", note: "home base." },
        { name: "nashik", note: "hometown." },
        { name: "udaipur", note: "lake pichola and slow evenings." },
        { name: "lonavala", note: "pawna lake sunset." },
      ],
    },
    {
      country: "uae",
      note: "dubai and abu dhabi (sep 2026).",
      stops: [
        { name: "dubai", note: "sep 5 onwards. burj khalifa, dubai marina, arabian gulf." },
        { name: "abu dhabi", note: "grand mosque and founders memorial. bought an iphone 16 pro here, kind of regret not buying a macbook instead." },
      ],
    },
    {
      country: "singapore",
      note: "jan 2026. gardens by the bay, marina barrage, sentosa island, and campuses.",
      stops: [
        { name: "singapore", note: "singapore flyer, ntu, nus, and jewel changi." },
      ],
    },
  ],

  collection: {
    movies: [
      { title: "spider-man / marvel", note: "" },
      { title: "rush hour", note: "" },
      { title: "crazy rich asians", note: "" },
    ],
    tools: [
      { title: "windows 11", note: "daily driver + Beam." },
      { title: "python & fastapi", note: "backend and ai services." },
      { title: "typescript & next.js", note: "web apps and ui." },
      { title: "electron & .net 10", note: "desktop helpers." },
      { title: "postgresql & sqlite", note: "storage." },
      { title: "groq, gemini & openrouter", note: "model inference and evals." },
      { title: "telegram", note: "fast interface for bots like Grocer." },
    ],
    wishlist: [
      // add things you want to learn or own here: { title: "...", note: "..." }
    ],
  },

  featuredProjects: [
    {
      title: "Grocer",
      slug: "grocer",
      summary: "Swiggy Instamart on telegram",
      oneLiner:
        "order Swiggy Instamart groceries by sending a text on telegram.",
      example:
        'text "milk and bread" → see live Swiggy prices → tap to add.',
      liveUrl: "https://grocerr.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Grocer",
      stack: ["python", "fastapi", "postgresql", "Swiggy MCP", "telegram", "groq"],
      why: "grocery apps take too many taps when you already know what you want. Grocer lets you shop Swiggy Instamart over a quick chat.",
      whatItDoes: [
        "search in english or hinglish, even with typos.",
        "add, remove, or clear cart items with quick buttons.",
        "pick a saved delivery address.",
        "check past orders, track delivery, or reorder in a tap.",
        "review your full Swiggy bill with a ₹1,000 order cap.",
      ],
      how: [
        "ai only understands your message. all prices, stock, and orders come straight from Swiggy.",
        "simple actions like cart and orders skip ai for faster replies.",
        "your login stays encrypted, and phone numbers or emails are never sent to ai.",
      ],
    },
    {
      title: "Recall",
      slug: "recall",
      summary: "tracks current decisions from messy threads",
      oneLiner:
        "turns messy team chats and issues into a clear list of what is true right now.",
      example:
        "paste notes or a github link → pull out decisions → spot what changed or clashes.",
      liveUrl: "https://recal1.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/recall",
      stack: ["next.js", "typescript", "fastapi", "python", "postgresql", "groq", "gemini"],
      why: "teams and ai agents make mistakes when they act on old decisions buried in long threads. Recall keeps track of what is actually true today.",
      whatItDoes: [
        "organize decisions into project cards with quick search.",
        "paste notes or github issue links; re-importing only grabs new comments.",
        "edit, accept, or skip pulled facts before saving them.",
        "flag clashing facts clearly instead of guessing the answer.",
        "click any fact to see the exact source quote and its history.",
      ],
      how: [
        "facts are never deleted or merged. replaced ones stay linked to what replaced them.",
        "every quote is checked word-for-word against the original text.",
        "ai agents can read the latest facts through a simple api.",
      ],
    },
    {
      title: "Latch",
      slug: "latch",
      summary: "stops ai agents from double-booking",
      oneLiner:
        "stops ai agents and slow networks from double-booking tables or losing your receipt.",
      example:
        'tap "book" twice or hit a timeout → only 1 booking goes through → receipt saved forever.',
      liveUrl: "https://latchh.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Latch",
      stack: ["python", "fastapi", "postgresql", "next.js", "gemini", "Swiggy Dineout MCP"],
      why: "Swiggy Dineout lets ai agents double-book if a request retries, and has no way to list past bookings if you lose the order ID. Latch sits in front to make every booking safe and traceable.",
      whatItDoes: [
        "blocks double-taps and retries so one request makes at most one booking.",
        "saves every booking attempt and receipt in a permanent history.",
        "works with both buttons and ai chat through the same safety layer.",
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
      summary: "windows 11 floating pill for daily tools",
      oneLiner:
        "a small windows 11 pill for music, files, clipboard, timers, and calendar.",
      example:
        "press alt+space → check your next meeting, pause music, or grab a recent clip.",
      liveUrl: "https://beamm.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/beam",
      stack: ["typescript", "electron", "c#", ".net 10", "sqlite"],
      why: "i got tired of switching apps just to pause music, start a timer, or grab an old copy-paste. Beam puts all of it one shortcut away.",
      whatItDoes: [
        "today view with your next event, focus timer, music, and recent clip.",
        "calendar reminders and one-click meeting join links.",
        "file shelf and recent downloads in one place.",
        "searchable clipboard history with pins and ignored apps.",
        "media controls and quick search across everything.",
      ],
      how: [
        "runs on windows 11 with a small helper for system media controls.",
        "clipboard, files, and cached events stay on your pc.",
        "works from the keyboard with alt+space, /, and ctrl+1 to 5.",
      ],
    },
    {
      title: "Git for Prompts",
      slug: "git-for-prompts",
      summary: "version control and tests for ai prompts",
      oneLiner:
        "save versions of ai prompts and test if edits actually make them better.",
      example:
        "save a prompt change → test it on past cases → see if it improved or broke.",
      liveUrl: "https://gitforprompts.vercel.app/",
      githubUrl: "https://github.com/kwakhare5/Git-for-Prompts",
      stack: ["next.js", "typescript", "drizzle", "postgresql", "sqlite", "groq", "openrouter"],
      why: "small prompt edits can quietly break an ai app or raise costs. Git for Prompts helps you track every change and prove whether it helped.",
      whatItDoes: [
        "save prompt, model, and output settings together with side-by-side diffs.",
        "run each test multiple times to catch flaky results and provider errors.",
        "compare two versions to see if the new one is better, worse, or unclear.",
        "check if an ai grader actually agrees with human labels.",
        "find the exact prompt change that caused a drop, plus cost and speed.",
      ],
      how: [
        "cli runs locally on your machine; the web app syncs versions for sharing.",
        "tested on real prompt history from Grocer across 36 test cases.",
        "works with groq and openrouter models.",
      ],
    },
  ],

  photos: [
    {
      url: "/photos/burj-khalifa-night.jpg",
      thumbUrl: "/photos/thumbs/burj-khalifa-night.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "burj khalifa at night, dubai",
    },
    {
      url: "/photos/supertree-grove-gardens-by-the-bay.jpg",
      thumbUrl: "/photos/thumbs/supertree-grove-gardens-by-the-bay.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "gardens by the bay, singapore",
    },
    {
      url: "/photos/singapore-flyer-marina-bay.jpg",
      thumbUrl: "/photos/thumbs/singapore-flyer-marina-bay.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "singapore flyer, singapore",
    },
    {
      url: "/photos/burj-al-arab-gulf.jpg",
      thumbUrl: "/photos/thumbs/burj-al-arab-gulf.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "arabian gulf, dubai",
    },
    {
      url: "/photos/burj-khalifa-clouds.jpg",
      thumbUrl: "/photos/thumbs/burj-khalifa-clouds.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "downtown, dubai",
    },
    {
      url: "/photos/marina-barrage-singapore.jpg",
      thumbUrl: "/photos/thumbs/marina-barrage-singapore.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "marina barrage, singapore",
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
      url: "/photos/sheikh-zayed-grand-mosque.jpg",
      thumbUrl: "/photos/thumbs/sheikh-zayed-grand-mosque.webp",
      thumbWidth: 440,
      thumbHeight: 587,
      caption: "grand mosque, abu dhabi",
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
