import Link from "next/link";
import ClearCart from "./ClearCart";
import { site } from "@/lib/site";

export const metadata = { title: "Order received", robots: { index: false } };

export default function SuccessPage() {
  return (
    <div className="wrap">
      <ClearCart />
      <div className="prose">
        <h1 className="page-title">Thanks. Your order is in.</h1>
        <p>
          Stripe has emailed your receipt. Your shirt is printed to order, so it usually takes a few
          business days before it ships. You&apos;ll get tracking details once it&apos;s on the way.
        </p>
        <p>
          Something wrong with your order? Email{" "}
          <a className="link" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>
        <p style={{ marginTop: "var(--space-xl)" }}>
          <Link href="/shop" className="btn btn--ghost">Keep browsing</Link>
        </p>
      </div>
    </div>
  );
}
