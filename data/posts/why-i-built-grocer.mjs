export default {
  slug: "why-i-built-grocer",
  title: "why i built Grocer",
  date: "draft",
  summary: "too many taps just to buy milk and bread.",
  comingSoon: true,
  sections: [
    {
      heading: "the itch",
      paragraphs: [
        "when you already know you need milk and bread, opening a grocery app and tapping through banners just feels annoying.",
        "i wanted to text what i needed on telegram, see real Swiggy Instamart prices, and tap to add.",
      ],
    },
    {
      heading: "what worked",
      paragraphs: [
        "i only let ai understand the message. prices, stock, and orders all come straight from Swiggy.",
        "simple stuff like checking the cart or past orders skips ai completely so it replies fast. building it also showed me how easily a small prompt tweak can break things, which is why i ended up building Git for Prompts.",
      ],
    },
  ],
  related: [
    { label: "Grocer", href: "/builds/grocer" },
    { label: "Git for Prompts", href: "/builds/git-for-prompts" },
    { label: "what i built in 2026", href: "/writing/what-i-built-in-2026" },
  ],
};
