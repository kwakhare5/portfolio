/** Trips ordered latest-first (with India/home last). Each trip renders on /places and /places/[slug]. */

export const places = [
  {
    slug: "singapore-2026",
    country: "singapore",
    flag: "🇸🇬",
    title: "Singapore · solo",
    date: "jan 2026",
    summary: "came back solo. very different from july 2024.",
    story: [
      "went back to Singapore solo in jan 2026, and it felt completely different from my first trip in july 2024.",
      "spent time walking around gardens by the bay, marina barrage, sentosa, and jewel changi, and visited ntu and nus.",
    ],
    stops: [
      { name: "Singapore", note: "gardens by the bay, marina barrage, sentosa island, singapore flyer, ntu, nus, and jewel changi." },
    ],
    showPhotosFor: "singapore",
    related: [
      { label: "Singapore (jul 2024)", href: "/places/singapore-2024" },
      { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
    ],
  },
  {
    slug: "uae-2025",
    country: "uae",
    flag: "🇦🇪",
    title: "Dubai & Abu Dhabi",
    date: "sep 2025",
    summary: "if you really think you're rich, just visit Dubai and the UAE.",
    story: [
      "second trip abroad, starting sep 5. everything here runs at a scale that humbles you fast.",
      "if you really think you're rich, just visit Dubai and the UAE.",
      "bought an iphone 16 pro in Abu Dhabi and still kind of regret not getting a macbook instead.",
    ],
    stops: [
      { name: "Dubai", note: "burj khalifa, dubai marina, arabian gulf." },
      { name: "Abu Dhabi", note: "grand mosque and founders memorial." },
    ],
    showPhotosFor: "uae",
    related: [
      { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
      { label: "Singapore (jan 2026 · solo)", href: "/places/singapore-2026" },
    ],
  },
  {
    slug: "singapore-2024",
    country: "singapore",
    flag: "🇸🇬",
    title: "Singapore",
    date: "jul 2024",
    summary: "first time abroad. changed the way i think.",
    story: [
      "this was my first time outside India, and it changed how i look at things.",
      "seeing how clean, fast, and open the world outside India is gave me the dream of moving abroad one day.",
      "the full story is a long one. i'm saving it for \"how Singapore changed my thinking\" in writing.",
    ],
    stops: [
      { name: "Singapore", note: "first international trip." },
    ],
    related: [
      { label: "Singapore (jan 2026 · solo)", href: "/places/singapore-2026" },
      { label: "writing (coming soon)", href: "/writing" },
    ],
  },
  {
    slug: "india",
    country: "india",
    flag: "🇮🇳",
    title: "India",
    date: "home",
    summary: "based in Pune, roots in Nashik, breaks in Udaipur and Lonavala.",
    story: [
      "Pune is home base and Nashik is where i grew up.",
      "when i want a quiet break, Udaipur and Lonavala are easy escapes.",
    ],
    stops: [
      { name: "Pune", note: "home base." },
      { name: "Nashik", note: "hometown." },
      { name: "Udaipur", note: "lake pichola and slow evenings." },
      { name: "Lonavala", note: "pawna lake sunset." },
    ],
    showPhotosFor: "india",
  },
];
