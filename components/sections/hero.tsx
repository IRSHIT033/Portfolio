"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { Oni } from "@/components/visuals/oni";

const NAME = "Irshit Mukherjee";

// Beat 1: the stage stays pinned for a moment while the mask shrinks back and the name lifts away.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const maskScale = useTransform(p, [0, 1], [1, 0.72]);
  const maskY = useTransform(p, [0, 1], [0, -50]);
  const maskO = useTransform(p, [0, 0.7, 1], [1, 0.9, 0.55]);
  const textY = useTransform(p, [0, 1], [0, -160]);
  const textO = useTransform(p, [0, 0.55], [1, 0]);

  return (
    <section id="top" ref={ref} className="hero-pin">
      <div className="hero1">
        <motion.div className="onibox" style={still ? undefined : { scale: maskScale, y: maskY, opacity: maskO }}>
          <Oni />
        </motion.div>
        <motion.div className="wrap lay" style={still ? undefined : { y: textY, opacity: textO }}>
          <div className="fade t56 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm">
            <span>AI engineer · Inference engineer · Backend engineer</span>
            <span>Open to roles · Bengaluru</span>
          </div>
          <div className="flex flex-col gap-[22px]">
            <h1 className="disp name" aria-label={NAME}>
              {NAME.split("").map((c, i) => (
                <span key={i} aria-hidden="true" style={{ animationDelay: `${120 + i * 38}ms` }}>{c === " " ? " " : c}</span>
              ))}
            </h1>
            <div className="fade flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3" style={{ animationDelay: "500ms" }}>
              <span className="serif metal text-[34px] leading-[1.1]">Problem solver by nature.</span>
              <p className="t78 m-0 max-w-[440px] flex-[1_1_320px] text-[17px] leading-[1.45]">I take slow, messy, real-world systems and make them fast, honest and boring to run.</p>
              <span className="inline-flex gap-7">
                <a className="cta" href="#contact">Let&apos;s talk</a>
                <a className="cta" href="#work">See the work</a>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
