"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/** The page's smooth scroller, or null when the visitor prefers reduced motion. */
export let lenis: Lenis | null = null;

/** Scroll the page to `top`, smoothly when smooth scrolling is on. */
export const scrollPage = (top: number) => (lenis ? lenis.scrollTo(top) : window.scrollTo({ top }));

// Eases wheel scrolling and anchor jumps across the whole page. Touch keeps the phone's own scrolling.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;
    lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -nav } });
    return () => { lenis?.destroy(); lenis = null; };
  }, []);
  return null;
}
