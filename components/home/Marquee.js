"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products } from "@/lib/products";

export default function Marquee() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loop = gsap.to(".marquee__track", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        // Scrolling speeds the band up, and flips its direction when you scroll back up.
        ScrollTrigger.create({
          onUpdate(self) {
            const dir = self.direction === 1 ? 1 : -1;
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 5);
            gsap.to(loop, { timeScale: dir * (1 + boost), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25 });
          },
        });
      });
    },
    { scope: root }
  );

  const words = products.map((p) => p.name);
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
