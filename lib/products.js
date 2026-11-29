// The catalogue. Prices are in cents. Confirm prices against your Printful costs before launch.
// Add a new shirt by adding an entry here and its images in public/.
export const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

// Extra charge (cents) for larger sizes, which cost more to print.
export const SIZE_SURCHARGE = { "2XL": 200, "3XL": 400 };

const assets = (slug, n, { story = false } = {}) => ({
  images: [`/images/product-0${n}.jpg`, `/images/lifestyle-0${n}.jpg`, ...(story ? [`/stories/${slug}.webp`] : [])],
  art: `/art/${slug}.webp`,
  model: `/models/${slug}.glb`,
});

export const products = [
  {
    slug: "me-at-3-am",
    name: "Me At 3 AM",
    line: "Remembering everything.",
    blurb: "For anyone who lies awake replaying something they said years ago.",
    color: "Black",
    tint: "black",
    swatch: "oklch(18% 0.005 255)",
    priceCents: 2900,
    ...assets("me-at-3-am", 1, { story: true }),
  },
  {
    slug: "monday-again",
    name: "Monday Again?",
    line: "One cup, zero enthusiasm.",
    blurb: "A caveman, a steaming cup and the face you make at 9 AM on a Monday.",
    color: "Black",
    tint: "black",
    swatch: "oklch(18% 0.005 255)",
    priceCents: 2900,
    ...assets("monday-again", 2),
  },
  {
    slug: "i-said-one-bite",
    name: "I Said One Bite",
    line: "He meant the whole leg.",
    blurb: "For the friend who asks for one bite and leaves you the bone.",
    color: "Brown",
    tint: "brown",
    swatch: "oklch(36% 0.07 45)",
    priceCents: 2900,
    ...assets("i-said-one-bite", 3, { story: true }),
  },
  {
    slug: "this-is-fine",
    name: "This Is Fine",
    line: "Thumbs up. Probably.",
    blurb: "Everything is under control. Mostly. Please do not ask follow-up questions.",
    color: "White",
    tint: "white",
    swatch: "oklch(96% 0.005 90)",
    priceCents: 2900,
    ...assets("this-is-fine", 4, { story: true }),
  },
  {
    slug: "do-not-disturb",
    name: "Do Not Disturb",
    line: "Off duty since the Stone Age.",
    blurb: "Feet up, cup in hand, no plans to move. A shirt for your day off.",
    color: "White",
    tint: "white",
    swatch: "oklch(96% 0.005 90)",
    priceCents: 2900,
    ...assets("do-not-disturb", 5),
  },
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function unitPriceCents(product, size) {
  return product.priceCents + (SIZE_SURCHARGE[size] || 0);
}

export function formatMoney(cents) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
