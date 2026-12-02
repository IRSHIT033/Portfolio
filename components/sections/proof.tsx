"use client";

import { useReducedMotion } from "motion/react";

import { Statement } from "@/components/ui/statement";

// The dark tail of the hero's scene: it covers the window below the hero stage as the pin lets go.
// (The statement lights inside the hero's circle; with reduced motion it sits here instead.)
export function Proof() {
  const still = useReducedMotion();
  return (
    <section className="sec deep joined pb-16 pt-[calc(100svh-var(--hero-h)+24px)] max-md:pb-0 max-md:pt-[calc(100svh-var(--hero-h))]">
      <div className="wrap">{still && <Statement />}</div>
    </section>
  );
}
