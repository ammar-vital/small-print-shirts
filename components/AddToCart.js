"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { SIZES, SIZE_SURCHARGE, formatMoney, unitPriceCents } from "@/lib/products";
import { site } from "@/lib/site";

export default function AddToCart({ product }) {
  const { add } = useCart();
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);
  const sizesRef = useRef(null);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 2400);
    return () => clearTimeout(t);
  }, [added]);

  const price = unitPriceCents(product, size || "M");

  function onAdd() {
    if (!size) {
      setError("Pick a size first.");
      sizesRef.current?.querySelector("input")?.focus();
      return;
    }
    add(product.slug, size, qty);
    setError("");
    setAdded(true);
  }

  return (
    <>
      <p className="pdp__price" aria-live="polite">{formatMoney(price)}</p>

      <fieldset className="field">
        <legend>Size</legend>
        <div className="sizes" ref={sizesRef} aria-invalid={error ? "true" : undefined} aria-describedby="size-hint">
          {SIZES.map((s) => (
            <label key={s} className="size">
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => { setSize(s); setError(""); }}
              />
              <span>{s}</span>
            </label>
          ))}
        </div>
        <p id="size-hint" className={error ? "error" : "hint"} style={{ marginTop: "var(--space-xs)" }}>
          {error || `Unisex fit. 2XL +${formatMoney(SIZE_SURCHARGE["2XL"])}, 3XL +${formatMoney(SIZE_SURCHARGE["3XL"])}.`}
        </p>
      </fieldset>

      <div className="buy-row">
        <div className="qty" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">−</button>
          <output aria-live="polite">{qty}</output>
          <button type="button" onClick={() => setQty((q) => Math.min(site.maxQtyPerLine, q + 1))} disabled={qty >= site.maxQtyPerLine} aria-label="Increase quantity">+</button>
        </div>
        <button type="button" className="btn" onClick={onAdd} data-state={added ? "success" : undefined}>
          {added ? "Added to cart ✓" : "Add to cart"}
        </button>
      </div>
      {added && (
        <p className="hint" role="status">
          Added. <Link href="/cart" className="link">View cart and check out →</Link>
        </p>
      )}
    </>
  );
}
