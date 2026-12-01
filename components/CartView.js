"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/products";
import { site } from "@/lib/site";
import { COUNTRIES, DEFAULT_COUNTRY, deliveryDays, getCountry, shippingCents } from "@/lib/shipping";

const COUNTRY_KEY = "hmc-ship-country";

export default function CartView() {
  const { ready, lines, subtotal, setQty, remove, items } = useCart();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [country, setCountry] = useState(DEFAULT_COUNTRY);

  useEffect(() => {
    const saved = window.localStorage.getItem(COUNTRY_KEY);
    if (getCountry(saved)) setCountry(saved);
  }, []);

  function chooseCountry(code) {
    setCountry(code);
    window.localStorage.setItem(COUNTRY_KEY, code);
  }

  if (!ready) return <p className="hint" style={{ paddingBottom: "var(--space-4xl)" }}>Loading your cart…</p>;

  if (!lines.length) {
    return (
      <div className="empty">
        <p className="hint">Your cart is empty.</p>
        <Link href="/shop" className="btn">Browse the shirts</Link>
      </div>
    );
  }

  const shirts = lines.reduce((n, l) => n + l.qty, 0);
  const shipping = shippingCents(country, shirts);
  const days = deliveryDays(country);

  async function checkout() {
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, country }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error || "We couldn't start checkout. Please try again.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e.message);
      setStatus("error");
    }
  }

  return (
    <div className="cart">
      <ul className="lines">
        {lines.map((l) => (
          <li key={`${l.slug}-${l.size}`} className="line">
            <Link href={`/shop/${l.slug}`} className="line__img" tabIndex={-1} aria-hidden="true">
              <Image src={l.product.images[0]} alt="" fill sizes="88px" style={{ objectFit: "cover" }} />
            </Link>
            <div>
              <Link href={`/shop/${l.slug}`} className="line__name">{l.product.name}</Link>
              <p className="line__meta">{l.product.color} · Size {l.size} · {formatMoney(l.unit)} each</p>
              <div className="line__controls">
                <div className="qty" role="group" aria-label={`Quantity for ${l.product.name}, size ${l.size}`}>
                  <button type="button" onClick={() => setQty(l.slug, l.size, l.qty - 1)} aria-label="Decrease quantity">−</button>
                  <output>{l.qty}</output>
                  <button type="button" onClick={() => setQty(l.slug, l.size, l.qty + 1)} disabled={l.qty >= site.maxQtyPerLine} aria-label="Increase quantity">+</button>
                </div>
                <button type="button" className="remove" onClick={() => remove(l.slug, l.size)}>Remove</button>
              </div>
            </div>
            <span className="line__total">{formatMoney(l.total)}</span>
          </li>
        ))}
      </ul>

      <aside className="summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div className="summary__row"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
        <label className="summary__field">
          <span>Ship to</span>
          <select value={country} onChange={(e) => chooseCountry(e.target.value)}>
            {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>
        </label>
        <div className="summary__row"><span>Shipping</span><span>{formatMoney(shipping)}</span></div>
        <p className="hint">Arrives in about {days.min}–{days.max} business days, including printing.</p>
        <div className="summary__row summary__row--total"><span>Total</span><span>{formatMoney(subtotal + shipping)}</span></div>
        <p className="hint">Taxes, if any, are calculated at checkout.</p>
        <button type="button" className="btn btn--block" onClick={checkout} disabled={status === "loading"} aria-busy={status === "loading"}>
          {status === "loading" ? "Opening secure checkout…" : "Check out"}
        </button>
        {error && <p className="error" role="alert">{error}</p>}
        <p className="hint">Payments are handled by Stripe. We never see your card details.</p>
      </aside>
    </div>
  );
}
