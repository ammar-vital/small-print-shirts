// Store-wide settings. Change the brand name, links, shipping rules and countries here.
export const site = {
  name: "Half Minute Cinema",
  tagline: "Caveman humor for modern problems.",
  description:
    "Caveman tees for the tired, the hungry and the permanently off duty. Printed when you order.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://halfminutecinema.com",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@halfminutecinema.com",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100080697540202",
  },
  currency: "usd",
  shipping: {
    // Prices, countries and delivery times live in lib/shipping.js.
    label: "Standard shipping",
  },
  maxQtyPerLine: 10,
};
