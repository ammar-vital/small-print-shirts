"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP_MOTION } from "@/lib/gsap";
import { site } from "@/lib/site";

const ITEMS = [
  { src: "/stories/me-at-3-am.webp", alt: "Me At 3 AM tee worn at night", label: "Me At 3 AM", kind: "tall" },
  { src: "/images/lifestyle-02.jpg", alt: "Monday Again? tee being worn", label: "Monday Again?", kind: "photo" },
  { src: "/stories/i-said-one-bite.webp", alt: "I Said One Bite tee being worn", label: "I Said One Bite", kind: "tall" },
  { src: "/images/lifestyle-05.jpg", alt: "Do Not Disturb tee being worn", label: "Do Not Disturb", kind: "photo" },
  { src: "/stories/this-is-fine.webp", alt: "This Is Fine tee being worn", label: "This Is Fine", kind: "tall" },
];
const SPEED = [60, -40, 90, -30, 70];

export default function Wild() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(DESKTOP_MOTION, () => {
        gsap.utils.toArray(".wild__item", root.current).forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: SPEED[i] },
            { y: -SPEED[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
    },
    { scope: root }
  );

  return (
    <section className="wild" ref={root}>
      <div className="wrap">
        <div className="wild__head" data-reveal>
          <h2>Seen in the wild</h2>
          <p>
            The caveman, wearing his own shirts. New drops land on{" "}
            <a className="link" href={site.social.facebook} target="_blank" rel="noopener noreferrer">our Facebook page</a> first.
          </p>
        </div>
        <div className="wild__row">
          {ITEMS.map((it) => (
            <figure key={it.src} className={`wild__item wild__item--${it.kind}`} style={{ margin: 0 }}>
              <Image src={it.src} alt={it.alt} fill sizes="(max-width: 52rem) 60vw, 20vw" style={{ objectFit: "cover" }} />
              <figcaption>{it.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
