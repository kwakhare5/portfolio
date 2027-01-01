/** Trips in chronological order, shown on /places. */

export const places = [
  {
    country: "singapore",
    flag: "🇸🇬",
    heading: "singapore (july 2024)",
    note: "first time abroad. this trip changed the way i think, gave me the dream of moving outside india, and showed me how beautiful the world outside india really is.",
    stops: [
      { name: "singapore", note: "first international trip. full story coming soon in writing." },
    ],
  },
  {
    country: "uae",
    flag: "🇦🇪",
    heading: "dubai & abu dhabi (sep 2025)",
    note: "second trip, sep 5 onwards. made me realize: if you really think you are rich, just visit dubai and the uae.",
    stops: [
      { name: "dubai", note: "burj khalifa, dubai marina, arabian gulf." },
      { name: "abu dhabi", note: "grand mosque and founders memorial. bought an iphone 16 pro here, kind of regret not buying a macbook instead.", link: { label: "read recap", href: "/writing/what-i-built-in-2026" } },
    ],
    showPhotosFor: "uae",
  },
  {
    country: "singapore",
    flag: "🇸🇬",
    heading: "singapore (jan 2026 · solo)",
    note: "came back solo. a very different experience from july 2024.",
    stops: [
      { name: "singapore", note: "gardens by the bay, marina barrage, sentosa island, singapore flyer, ntu, nus, and jewel changi.", link: { label: "read recap", href: "/writing/what-i-built-in-2026" } },
    ],
    showPhotosFor: "singapore",
  },
  {
    country: "india",
    flag: "🇮🇳",
    heading: "india",
    note: "based in pune, roots in nashik, plus quick breaks in udaipur and lonavala.",
    stops: [
      { name: "pune", note: "home base." },
      { name: "nashik", note: "hometown." },
      { name: "udaipur", note: "lake pichola and slow evenings." },
      { name: "lonavala", note: "pawna lake sunset." },
    ],
    showPhotosFor: "india",
  },
];
