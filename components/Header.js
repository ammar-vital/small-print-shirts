"use client";

import Link from "next/link";
import FacebookIcon from "@/components/FacebookIcon";
import Logo from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { site } from "@/lib/site";

export default function Header() {
  const { count, ready } = useCart();
  return (
    <header className="nav">
      <nav className="wrap nav__inner" aria-label="Main">
        <Link href="/" className="nav__mark" aria-label={`${site.name} home`}><Logo /></Link>
        <ul className="nav__links">
          <li><Link href="/shop">Shop</Link></li>
          <li className="nav__hide-sm"><Link href="/about">About</Link></li>
          <li className="nav__hide-sm"><Link href="/faq">FAQ</Link></li>
          <li className="nav__hide-sm">
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on Facebook`} className="nav__icon">
              <FacebookIcon />
            </a>
          </li>
          <li>
            <Link href="/cart" className="nav__cart" aria-label={`Cart, ${ready ? count : 0} items`}>
              Cart <span className="nav__count">({ready ? count : 0})</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
