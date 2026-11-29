import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__statement">Evolved enough to wear a shirt.</p>
        <div className="footer__row">
          <ul className="footer__links">
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/faq">Shipping &amp; returns</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
