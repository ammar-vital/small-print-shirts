"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

const TILT = [-4, 8, -9, 6, -7];

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        SplitText.create(".hero__title", {
          type: "words,chars",
          mask: "chars",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, { yPercent: 115, duration: 0.9, ease: "power4.out", stagger: 0.022 }),
        });
        gsap.from(".hero__fade", { y: 24, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.55 });
        gsap.from(".hero__moon", { scale: 0.4, autoAlpha: 0, duration: 1.4, ease: "power2.out" });

        const pieces = gsap.utils.toArray(".hero__piece");
        gsap.from(pieces, {
          y: 160,
          scale: 0.8,
          autoAlpha: 0,
          rotation: (i) => TILT[i] * 2.5,
          duration: 1.3,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.15,
        });

        // Idle float on the image layer, scroll drift on the middle layer.
        gsap.utils.toArray(".hero__float").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 14 : -14, rotation: i % 2 ? 1.5 : -1.5, duration: 2.6 + i * 0.35, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
        gsap.utils.toArray(".hero__drift").forEach((el, i) => {
          gsap.to(el, {
            y: -(60 + i * 35),
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });

        // Pointer parallax on the whole stage.
        const stage = root.current.querySelector(".hero__stage");
        const xTo = gsap.quickTo(stage, "x", { duration: 0.8, ease: "power3.out" });
        const yTo = gsap.quickTo(stage, "y", { duration: 0.8, ease: "power3.out" });
        const onMove = (e) => {
          const r = root.current.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * 30);
          yTo(((e.clientY - r.top) / r.height - 0.5) * 20);
        };
        root.current.addEventListener("pointermove", onMove);
        return () => root.current?.removeEventListener("pointermove", onMove);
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
          <h1 className="hero__title">
            Evolved just <span className="accent">enough.</span>
          </h1>
          <p className="hero__lede hero__fade">
            Caveman tees for modern problems: 3 AM thoughts, Mondays, and one bite too many. Printed when you order.
          </p>
          <div className="hero__actions hero__fade">
            <Link href="/shop" className="btn">Shop the tees</Link>
            <Link href="/about" className="btn btn--ghost">Meet the caveman</Link>
          </div>
        </div>
        <div className="hero__stage" aria-hidden="true">
          {products.map((p, i) => (
            <div key={p.slug} className={`hero__piece hero__piece--${i + 1}`} style={{ rotate: `${TILT[i]}deg` }}>
              <div className="hero__drift">
                <div className="hero__float">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.art} alt="" width="900" height="1202" fetchPriority={i === 0 ? "high" : "auto"} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="hero__scroll" aria-hidden="true">Scroll ↓</p>
      <span className="visually-hidden">{site.name}</span>
    </section>
  );
}
