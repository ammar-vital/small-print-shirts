"use client";

import { useState } from "react";
import ModelView from "@/components/ModelView";
import { products } from "@/lib/products";

export default function Spin() {
  const [active, setActive] = useState(products[0]);
  return (
    <section className="spin">
      <div className="wrap spin__grid">
        <div className="spin__copy" data-reveal>
          <p className="eyebrow">3D preview</p>
          <h2>Turn him around.</h2>
          <p>Drag to spin each shirt in 3D, front to back. Pinch or scroll to zoom in on the print.</p>
          <div className="spin__picker" role="group" aria-label="Choose a shirt to view in 3D">
            {products.map((p) => (
              <button
                key={p.slug}
                type="button"
                className="spin__pick"
                aria-pressed={active.slug === p.slug}
                onClick={() => setActive(p)}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <div className="spin__stage">
          <ModelView src={active.model} alt={`3D view of the ${active.name} tee`} />
          <p className="spin__note">3D concept preview. The printed shirt may differ slightly.</p>
        </div>
      </div>
    </section>
  );
}
