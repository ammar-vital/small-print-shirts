import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Shipping, returns & FAQ" };

const free = `$${site.shipping.freeOverCents / 100}`;
const flat = `$${(site.shipping.standardCents / 100).toFixed(2)}`;

const faqs = [
  {
    q: "How long until my shirt arrives?",
    a: `Each shirt is printed after you order it, which usually takes a few business days. Shipping then takes about ${site.shipping.minBusinessDays}–${site.shipping.maxBusinessDays} business days depending on where you are. You'll get a tracking link by email once it ships.`,
  },
  {
    q: "How much is shipping?",
    a: `${flat} flat rate, or free on orders over ${free}. You'll see the exact amount before you pay.`,
  },
  {
    q: "Where do you ship?",
    a: "The US, Canada, the UK, Australia, New Zealand and much of Europe. If your country isn't listed at checkout, we can't ship there yet.",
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
          Something else? <Link href="/contact" className="link">Get in touch</Link>.
        </p>
      </div>
    </div>
  );
}
