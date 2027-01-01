export default {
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
};
