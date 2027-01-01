export default {
  slug: "stopping-ai-agents-from-double-booking",
  title: "stopping ai agents from double-booking",
  date: "oct 24, 2026",
  summary: "why i put Latch in front of Swiggy Dineout MCP.",
  sections: [
    {
      heading: "the problem",
      paragraphs: [
        "when a network call is slow, ai agents just retry. fine for reading data, bad for booking a table.",
        "Swiggy Dineout also had no way to list past bookings if you lost the order id, so a retry could quietly book twice.",
      ],
    },
    {
      heading: "the fix",
      paragraphs: [
        "Latch saves every booking attempt to postgres before calling Swiggy.",
        "if a request times out or crashes, it marks it as unclear and refuses to retry blindly. buttons and ai chat both go through that same safety layer.",
      ],
    },
  ],
  related: [
    { label: "Latch", href: "/builds/latch" },
    { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
  ],
};
