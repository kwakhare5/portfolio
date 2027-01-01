/** Flagship shipped builds shown on home and /builds/[slug]. */

export const builds = [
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
    why: "Swiggy Dineout lets ai agents double-book if a request retries, and has no way to list past bookings if you lose the order id. Latch sits in front to make every booking safe and traceable.",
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
];
