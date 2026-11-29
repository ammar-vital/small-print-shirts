"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { SIZES, getProduct, unitPriceCents } from "./products";
import { site } from "./site";

const KEY = "sp-cart-v1";
const CartContext = createContext(null);

function clampQty(n) {
  const q = Math.floor(Number(n) || 0);
  return Math.max(0, Math.min(site.maxQtyPerLine, q));
}

function sanitize(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((i) => i && getProduct(i.slug) && SIZES.includes(i.size))
    .map((i) => ({ slug: i.slug, size: i.size, qty: clampQty(i.qty) }))
    .filter((i) => i.qty > 0);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setItems(sanitize(JSON.parse(localStorage.getItem(KEY) || "[]")));
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const value = useMemo(() => {
    const lines = items.map((i) => {
      const product = getProduct(i.slug);
      const unit = unitPriceCents(product, i.size);
      return { ...i, product, unit, total: unit * i.qty };
    });
    return {
      ready,
      items,
      lines,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.total, 0),
      add(slug, size, qty = 1) {
        setItems((prev) => {
          const found = prev.find((i) => i.slug === slug && i.size === size);
          if (found) {
            return prev.map((i) => (i === found ? { ...i, qty: clampQty(i.qty + qty) } : i));
          }
          return [...prev, { slug, size, qty: clampQty(qty) }];
        });
      },
      setQty(slug, size, qty) {
        const q = clampQty(qty);
        setItems((prev) =>
          q === 0
            ? prev.filter((i) => !(i.slug === slug && i.size === size))
            : prev.map((i) => (i.slug === slug && i.size === size ? { ...i, qty: q } : i))
        );
      },
      remove(slug, size) {
        setItems((prev) => prev.filter((i) => !(i.slug === slug && i.size === size)));
      },
      clear() {
        setItems([]);
      },
    };
  }, [items, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
