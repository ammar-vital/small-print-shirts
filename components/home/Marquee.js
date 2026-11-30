"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products } from "@/lib/products";

export default function Marquee() {
  const root = useRef(null);

  // A slow, steady scroll of the shirt names.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(".marquee__track", { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      });
    },
    { scope: root }
  );

  const words = products.map((p) => `${p.name} tee`);
  return (
    <div className="marquee" ref={root} aria-hidden="true">
      <div className="marquee__track">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="marquee__item">{w}</span>
        ))}
      </div>
    </div>
  );
}
