import { site } from "@/lib/site";
import Link from "next/link";
import { formatMoney } from "@/lib/products";
import { ZONES, PRODUCTION_DAYS } from "@/lib/shipping";

export const metadata = { title: "Shipping, returns & FAQ" };

const rate = (z) => `${formatMoney(ZONES[z].first)} (+${formatMoney(ZONES[z].extra)} per extra shirt)`;

const faqs = [
  {
    q: "How long until my shirt arrives?",
    a: `Each shirt is printed after you order it, which takes about ${PRODUCTION_DAYS.min}–${PRODUCTION_DAYS.max} business days. Shipping then takes about ${ZONES.GB.minDays}–${ZONES.EU.maxDays} business days to most countries, and up to ${ZONES.EG.maxDays} to Egypt. You'll get a tracking link by email once it ships.`,
  },
  {
    q: "How much is shipping?",
    a: `It depends on where you are: US ${rate("US")}, Canada ${rate("CA")}, UK ${rate("GB")}, EU ${rate("EU")}, Australia ${rate("AU")}, Switzerland and Norway ${rate("CH_NO")}, Türkiye, Mexico, the Philippines, Thailand, Bangladesh and Egypt ${rate("TR")}. Your cart shows the exact amount before you pay.`,
  },
  {
    q: "Where do you ship?",
    a: "The US, Canada, Australia, the UK, every EU country, Switzerland, Norway, Türkiye, Mexico, the Philippines, Thailand, Bangladesh and Egypt. Orders outside the US, UK and EU may owe local import tax or duties on delivery. If your country isn't in the list in your cart, we can't ship there yet.",
  },
  {
    q: "What if my shirt arrives damaged or misprinted?",
    a: "Email us within 30 days of delivery with a photo and your order number, and we'll send a replacement at no cost.",
  },
  {
    q: "Can I return a shirt if it doesn't fit?",
    a: "Because every shirt is printed just for you, we can't accept returns for size or change of mind. Please check the size before you order.",
  },
  {
    q: "What sizes do you have?",
    a: "S to 3XL in a unisex fit. 2XL and 3XL cost a little more because they cost more to print.",
  },
  {
    q: "How do I pay?",
    a: "Checkout runs on Stripe, so you can pay by card and, where available, Apple Pay or Google Pay. We never see or store your card number.",
  },
];

export default function FaqPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1 className="page-title">Shipping, returns &amp; FAQ</h1>
        {faqs.map((f) => (
          <details key={f.q} className="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p style={{ marginTop: "var(--space-xl)" }}>
          Something else? Email <a href={`mailto:${site.contactEmail}`} className="link">{site.contactEmail}</a>.
        </p>
      </div>
    </div>
  );
}
