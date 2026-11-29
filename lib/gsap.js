"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Dev-only handle for debugging animations in the browser console.
if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") window.__gsap = gsap;

// Shared media queries so every animation respects reduced-motion settings.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION = "(prefers-reduced-motion: no-preference) and (min-width: 52.0625rem)";

export function navHeight() {
  if (typeof window === "undefined") return 68;
  return parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.25;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
