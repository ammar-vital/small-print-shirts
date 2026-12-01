// Shipping prices match Printful's own "Flat Rate" standard shipping for a
// Bella + Canvas 3001 tee (checked through the Printful API, Dec 2026):
// the first shirt costs `first`, and every extra shirt in the same order costs `extra`.
// Days are Printful's shipping time; printing takes about 2–5 business days on top.
// To ship somewhere new, add a zone (if needed) and the country below.

export const ZONES = {
  US: { first: 495, extra: 220, minDays: 4, maxDays: 6 },
  CA: { first: 859, extra: 195, minDays: 3, maxDays: 6 },
  AU: { first: 799, extra: 140, minDays: 4, maxDays: 7 },
  GB: { first: 479, extra: 150, minDays: 2, maxDays: 4 },
  EU: { first: 499, extra: 145, minDays: 3, maxDays: 9 },
  CH_NO: { first: 1039, extra: 110, minDays: 3, maxDays: 8 },
  TR: { first: 1249, extra: 600, minDays: 5, maxDays: 7 },
  INTL: { first: 1249, extra: 600, minDays: 5, maxDays: 10 },
  EG: { first: 1249, extra: 600, minDays: 10, maxDays: 20 },
};

// Checked Dec 2026: Printful will not ship to Algeria, Iraq, Madagascar or Syria.

// Printing time added to the shipping estimate shown at checkout.
export const PRODUCTION_DAYS = { min: 2, max: 5 };

export const COUNTRIES = [
  { code: "US", name: "United States", zone: "US" },
  { code: "CA", name: "Canada", zone: "CA" },
  { code: "AU", name: "Australia", zone: "AU" },
  { code: "GB", name: "United Kingdom", zone: "GB" },
  { code: "TR", name: "Türkiye", zone: "TR" },
  { code: "MX", name: "Mexico", zone: "INTL" },
  { code: "PH", name: "Philippines", zone: "INTL" },
  { code: "TH", name: "Thailand", zone: "INTL" },
  { code: "BD", name: "Bangladesh", zone: "INTL" },
  { code: "EG", name: "Egypt", zone: "EG" },
  { code: "CH", name: "Switzerland", zone: "CH_NO" },
  { code: "NO", name: "Norway", zone: "CH_NO" },
  { code: "AT", name: "Austria", zone: "EU" },
  { code: "BE", name: "Belgium", zone: "EU" },
  { code: "BG", name: "Bulgaria", zone: "EU" },
  { code: "HR", name: "Croatia", zone: "EU" },
  { code: "CY", name: "Cyprus", zone: "EU" },
  { code: "CZ", name: "Czechia", zone: "EU" },
  { code: "DK", name: "Denmark", zone: "EU" },
  { code: "EE", name: "Estonia", zone: "EU" },
  { code: "FI", name: "Finland", zone: "EU" },
  { code: "FR", name: "France", zone: "EU" },
  { code: "DE", name: "Germany", zone: "EU" },
  { code: "GR", name: "Greece", zone: "EU" },
  { code: "HU", name: "Hungary", zone: "EU" },
  { code: "IE", name: "Ireland", zone: "EU" },
  { code: "IT", name: "Italy", zone: "EU" },
  { code: "LV", name: "Latvia", zone: "EU" },
  { code: "LT", name: "Lithuania", zone: "EU" },
  { code: "LU", name: "Luxembourg", zone: "EU" },
  { code: "MT", name: "Malta", zone: "EU" },
  { code: "NL", name: "Netherlands", zone: "EU" },
  { code: "PL", name: "Poland", zone: "EU" },
  { code: "PT", name: "Portugal", zone: "EU" },
  { code: "RO", name: "Romania", zone: "EU" },
  { code: "SK", name: "Slovakia", zone: "EU" },
  { code: "SI", name: "Slovenia", zone: "EU" },
  { code: "ES", name: "Spain", zone: "EU" },
  { code: "SE", name: "Sweden", zone: "EU" },
];

export const DEFAULT_COUNTRY = "US";

export function getCountry(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

// Shipping for `shirts` shirts sent to `code`, in cents. Returns null for countries we don't ship to.
export function shippingCents(code, shirts) {
  const country = getCountry(code);
  if (!country || shirts < 1) return null;
  const zone = ZONES[country.zone];
  return zone.first + zone.extra * (shirts - 1);
}

export function deliveryDays(code) {
  const country = getCountry(code);
  if (!country) return null;
  const zone = ZONES[country.zone];
  return { min: zone.minDays + PRODUCTION_DAYS.min, max: zone.maxDays + PRODUCTION_DAYS.max };
}

// Lowest first-shirt price, for "Shipping from $X" copy.
export const SHIPPING_FROM_CENTS = Math.min(...Object.values(ZONES).map((z) => z.first));
