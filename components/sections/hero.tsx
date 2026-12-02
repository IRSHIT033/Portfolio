"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

import { Statement } from "@/components/ui/statement";
import { Oni } from "@/components/visuals/oni";

const NAME = "Irshit Mukherjee";

// Beat 1: the stage stays pinned for a moment while the mask shrinks back and the name lifts away.
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  // 0 to 1 across the pin: the name lifts away, the mask settles back, then a circle opens onto the next scene
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // eased through a spring: a fast scroll glides through the scene instead of jumping frames. Being a JS value also
  // keeps Motion off its native scroll-timeline shortcut, which maps this tall pinned section backwards
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 34, restDelta: 0.0005 });
  const maskScale = useTransform(p, [0, 1], [1, 0.62]);
  const maskY = useTransform(p, [0, 1], [0, -40]);
  const textY = useTransform(p, [0, 0.5], [0, -140]);
  const textO = useTransform(p, [0, 0.4], [1, 0]);
  const iris = useTransform(p, [0.28, 0.55], ["circle(0% at 50% 42%)", "circle(100% at 50% 42%)"]);
  const words = useTransform(p, [0.5, 0.84], [0, 1]); // fully lit with room to spare before the pin lets go

  return (
    <section id="top" ref={ref} className="hero-pin">
      <div className="hero1">
        <motion.div className="onibox" style={still ? undefined : { scale: maskScale, y: maskY }}>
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
            <p className="fade disp lead" style={{ animationDelay: "420ms" }}>I ship AI features that hold up in production, dig into how models run on hardware, and keep backends fast and boring to run.</p>
            <div className="fade flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3" style={{ animationDelay: "560ms" }}>
              <span className="serif metal text-[30px] leading-[1.1]">Problem solver by nature.</span>
              <span className="inline-flex gap-7">
                <a className="cta" href="#contact">Let&apos;s talk</a>
                <a className="cta" href="#work">See the work</a>
              </span>
            </div>
          </div>
        </motion.div>
        {!still && <motion.div className="iris deep" style={{ clipPath: iris }}><div className="wrap"><Statement progress={words} /></div></motion.div>}
      </div>
    </section>
  );
}
