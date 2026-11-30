import Link from "next/link";
import Logo from "@/components/Logo";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__brand"><Logo size={56} /></div>
        <p className="footer__statement">Evolved enough to wear a shirt.</p>
        <div className="footer__row">
          <ul className="footer__links">
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/faq">Shipping &amp; returns</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
          <p>
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> · © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
