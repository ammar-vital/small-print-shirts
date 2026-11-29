import { site } from "@/lib/site";

export const metadata = { title: "Privacy policy" };

// DRAFT: review with the store owner (and a lawyer if needed) before launch.
export default function PrivacyPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1 className="page-title">Privacy policy</h1>
        <p>This page explains what {site.name} collects when you shop with us and why.</p>
        <h2>What we collect</h2>
        <ul>
          <li>Your name, email, phone number and shipping address, so we can deliver your order and contact you about it.</li>
          <li>What you bought and when.</li>
        </ul>
        <h2>Payments</h2>
        <p>Payments are processed by Stripe. Your card details go directly to Stripe; we never see or store them.</p>
        <h2>Who we share it with</h2>
        <p>Our print partner receives your name, shipping address and order details so they can print and ship your shirt. We don&apos;t sell your data.</p>
        <h2>Your cart</h2>
        <p>Your cart is saved in your browser&apos;s local storage on your device. It isn&apos;t sent to us until you check out.</p>
        <h2>Your choices</h2>
        <p>You can ask us to see, correct or delete the personal details we hold about you by using the contact page.</p>
      </div>
    </div>
  );
}
