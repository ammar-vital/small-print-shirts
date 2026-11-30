"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products } from "@/lib/products";

const TILT = [-4, 8, -9, 6, -7];

export default function Hero() {
  const root = useRef(null);

  // One gentle entrance: text fades up, artwork fades in. Nothing loops or follows the mouse.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".hero__fade", { y: 24, autoAlpha: 0, duration: 0.8, ease: "power2.out", stagger: 0.1 });
        gsap.from(".hero__piece", { y: 30, autoAlpha: 0, duration: 0.9, ease: "power2.out", stagger: 0.08, delay: 0.2 });
      });
    },
    { scope: root }
  );

  return (
    <section className="hero" ref={root}>
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__moon" aria-hidden="true" />
      <div className="wrap hero__inner">
        <div>
          <h1 className="hero__title hero__fade">
            Evolved just <span className="accent">enough.</span>
          </h1>
          <p className="hero__lede hero__fade">
            Caveman T-shirts for modern problems: 3 AM thoughts, Mondays, and one bite too many. Printed when you order.
          </p>
          <div className="hero__actions hero__fade">
            <Link href="/shop" className="btn">Shop the tees</Link>
            <Link href="/about" className="btn btn--ghost">Meet the caveman</Link>
          </div>
        </div>
        <div className="hero__stage" aria-hidden="true">
          {products.map((p, i) => (
            <div key={p.slug} className={`hero__piece hero__piece--${i + 1}`} style={{ rotate: `${TILT[i]}deg` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.art} alt="" width="900" height="1202" fetchPriority={i === 0 ? "high" : "auto"} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
