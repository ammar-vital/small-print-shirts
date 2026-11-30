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
    // Flat rate in cents, and the subtotal (in cents) above which shipping is free.
    standardCents: 499,
    freeOverCents: 7500,
    label: "Standard shipping",
    minBusinessDays: 5,
    maxBusinessDays: 10,
  },
  // ISO country codes Stripe Checkout will accept a shipping address for.
  allowedCountries: ["US", "CA", "GB", "AU", "NZ", "IE", "DE", "FR", "NL", "SE", "DK", "NO", "FI", "ES", "IT", "BE", "AT"],
  maxQtyPerLine: 10,
};
