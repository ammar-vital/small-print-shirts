"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION, navHeight } from "@/lib/gsap";
import { formatMoney, products } from "@/lib/products";

export default function Lineup() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        const track = root.current.querySelector(".lineup__track");
        const viewport = root.current.querySelector(".lineup__viewport");
        const bar = root.current.querySelector(".lineup__bar");
        const distance = () => track.scrollWidth - window.innerWidth;

        const slide = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: viewport,
            start: () => `top ${navHeight()}px`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
          },
        });

        gsap.utils.toArray(".panel", root.current).forEach((panel, i) => {
          const art = panel.querySelector(".panel__art img");
          const copy = panel.querySelectorAll(".panel__reveal");
          if (i === 0) return;
          gsap.from(art, {
            xPercent: 30,
            rotation: 12,
            scale: 0.75,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left right", end: "left 20%", scrub: true },
          });
          gsap.from(copy, {
            y: 50,
            autoAlpha: 0,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: { trigger: panel, containerAnimation: slide, start: "left 70%", end: "left 25%", scrub: true },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="lineup" ref={root} aria-label="The lineup">
      <div className="wrap lineup__head">
        <h2>The lineup</h2>
        <p>Five moods, one caveman. Keep scrolling to meet each of them.</p>
      </div>
      <div className="lineup__viewport">
        <div className="lineup__track">
          {products.map((p, i) => (
            <article key={p.slug} className="panel" data-tint={p.tint}>
              <span className="panel__num">{String(i + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span>
              <div className="panel__art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.art} alt={`${p.name} artwork`} width="900" height="1202" loading="lazy" />
              </div>
              <div>
                <h3 className="panel__name panel__reveal">{p.name}</h3>
                <p className="panel__line panel__reveal">{p.line}</p>
                <p className="panel__blurb panel__reveal">{p.blurb}</p>
                <div className="panel__buy panel__reveal">
                  <Link href={`/shop/${p.slug}`} className="btn">Get this tee</Link>
                  <span className="panel__price">{formatMoney(p.priceCents)}</span>
                  <span className="panel__chip"><i style={{ background: p.swatch }} />{p.color}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="lineup__progress" aria-hidden="true"><div className="lineup__bar" /></div>
    </section>
  );
}
