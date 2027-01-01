/** Trips ordered latest-first (with india/home last). Each trip renders on /places and /places/[slug]. */

export const places = [
  {
    slug: "singapore-2026",
    country: "singapore",
    flag: "🇸🇬",
    title: "singapore · solo",
    date: "jan 2026",
    summary: "came back solo. very different from july 2024.",
    story: [
      "went back to singapore solo in jan 2026, and it felt completely different from my first trip in july 2024.",
      "spent time walking around gardens by the bay, marina barrage, sentosa, and jewel changi, and visited ntu and nus.",
    ],
    stops: [
      { name: "singapore", note: "gardens by the bay, marina barrage, sentosa island, singapore flyer, ntu, nus, and jewel changi." },
    ],
    showPhotosFor: "singapore",
    related: [
      { label: "singapore (jul 2024)", href: "/places/singapore-2024" },
      { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
    ],
  },
  {
    slug: "uae-2025",
    country: "uae",
    flag: "🇦🇪",
    title: "dubai & abu dhabi",
    date: "sep 2025",
    summary: "if you really think you're rich, just visit dubai and the uae.",
    story: [
      "second trip abroad, starting sep 5. everything here runs at a scale that humbles you fast.",
      "if you really think you're rich, just visit dubai and the uae.",
      "bought an iphone 16 pro in abu dhabi and still kind of regret not getting a macbook instead.",
    ],
    stops: [
      { name: "dubai", note: "burj khalifa, dubai marina, arabian gulf." },
      { name: "abu dhabi", note: "grand mosque and founders memorial." },
    ],
    showPhotosFor: "uae",
    related: [
      { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
      { label: "singapore (jan 2026 · solo)", href: "/places/singapore-2026" },
    ],
  },
  {
    slug: "singapore-2024",
    country: "singapore",
    flag: "🇸🇬",
    title: "singapore",
    date: "jul 2024",
    summary: "first time abroad. changed the way i think.",
    story: [
      "this was my first time outside india, and it changed how i look at things.",
      "seeing how clean, fast, and open the world outside india is gave me the dream of moving abroad one day.",
      "the full story is a long one — i'm saving it for \"how singapore changed my thinking\" in writing.",
    ],
    stops: [
      { name: "singapore", note: "first international trip." },
    ],
    related: [
      { label: "singapore (jan 2026 · solo)", href: "/places/singapore-2026" },
      { label: "writing (coming soon)", href: "/writing" },
    ],
  },
  {
    slug: "india",
    country: "india",
    flag: "🇮🇳",
    title: "india",
    date: "home",
    summary: "based in pune, roots in nashik, breaks in udaipur and lonavala.",
    story: [
      "pune is home base and nashik is where i grew up.",
      "when i want a quiet break, udaipur and lonavala are easy escapes.",
    ],
    stops: [
      { name: "pune", note: "home base." },
      { name: "nashik", note: "hometown." },
      { name: "udaipur", note: "lake pichola and slow evenings." },
      { name: "lonavala", note: "pawna lake sunset." },
    ],
    showPhotosFor: "india",
  },
];
