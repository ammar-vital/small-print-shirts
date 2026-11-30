"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Dev-only handle for debugging animations in the browser console.
if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") window.__gsap = gsap;

// Shared media queries so every animation respects reduced-motion settings.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
