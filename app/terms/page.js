import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Terms of sale" };

// DRAFT: review with the store owner (and a lawyer if needed) before launch.
export default function TermsPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1 className="page-title">Terms of sale</h1>
        <p>By placing an order with {site.name} you agree to these terms.</p>
        <h2>Orders and prices</h2>
        <p>Prices are shown in US dollars. Your order is confirmed once payment goes through at checkout. We may cancel and refund an order if there is an error in pricing or availability.</p>
        <h2>Made to order</h2>
        <p>Every shirt is printed after you order it. Colors on screen may look slightly different from the printed shirt.</p>
        <h2>Shipping, returns and replacements</h2>
        <p>See <Link href="/faq" className="link">Shipping, returns &amp; FAQ</Link> for delivery times and our replacement policy for damaged or misprinted items.</p>
        <h2>Contact</h2>
        <p>Questions about these terms? <Link href="/contact" className="link">Contact us</Link>.</p>
      </div>
    </div>
  );
}
