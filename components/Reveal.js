"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

// Fades up any element marked with data-reveal as it scrolls into view.
export default function Reveal() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const els = gsap.utils.toArray("[data-reveal]");
        gsap.set(els, { y: 40, autoAlpha: 0 });
        ScrollTrigger.batch(els, {
          start: "top 88%",
          once: true,
          onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.1 }),
        });
        ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );
  return null;
}
