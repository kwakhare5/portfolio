export default {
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
};
