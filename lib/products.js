// The catalogue. Prices are in cents. Confirm prices against your Printful costs before launch.
export const SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

// Extra charge (cents) for larger sizes, which cost more to print.
export const SIZE_SURCHARGE = { "2XL": 200, "3XL": 400 };

export const products = [
  {
    slug: "me-at-3-am",
    name: "Me At 3 AM",
    line: "Remembering everything.",
    blurb: "For anyone who lies awake replaying something they said years ago.",
    color: "Black",
    priceCents: 2900,
    images: ["/images/product-01.jpg", "/images/lifestyle-01.jpg"],
  },
  {
    slug: "monday-again",
    name: "Monday Again?",
    line: "One cup, zero enthusiasm.",
    blurb: "A caveman, a steaming cup and the face you make at 9 AM on a Monday.",
    color: "Black",
    priceCents: 2900,
    images: ["/images/product-02.jpg", "/images/lifestyle-02.jpg"],
  },
  {
    slug: "i-said-one-bite",
    name: "I Said One Bite",
    line: "He meant the whole leg.",
    blurb: "For the friend who asks for one bite and leaves you the bone.",
    color: "Brown",
    priceCents: 2900,
    images: ["/images/product-03.jpg", "/images/lifestyle-03.jpg"],
  },
  {
    slug: "this-is-fine",
    name: "This Is Fine",
    line: "Thumbs up. Probably.",
    blurb: "Everything is under control. Mostly. Please do not ask follow-up questions.",
    color: "White",
    priceCents: 2900,
    images: ["/images/product-04.jpg", "/images/lifestyle-04.jpg"],
  },
  {
    slug: "do-not-disturb",
    name: "Do Not Disturb",
    line: "Off duty since the Stone Age.",
    blurb: "Feet up, cup in hand, no plans to move. A shirt for your day off.",
    color: "White",
    priceCents: 2900,
    images: ["/images/product-05.jpg", "/images/lifestyle-05.jpg"],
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
