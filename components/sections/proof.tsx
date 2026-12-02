"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { Statement } from "@/components/ui/statement";
import { stats } from "@/lib/content";
import { pad } from "@/lib/site";

const DIGITS = "0123456789".split("");

// Beat 2: the results print as a receipt. (The statement lights inside the hero's circle; with reduced motion it sits here instead.)
export function Proof() {
  const ledger = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  // printed once the ledger starts to come on screen. Read from the scroll position rather than a visibility
  // threshold, so a fast scroll that jumps straight past it still prints it
  const [shown, setShown] = useState(false);
  const { scrollYProgress } = useScroll({ target: ledger, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (v > 0.08) setShown(true); });

  return (
    <section className="sec deep joined pb-[110px] pt-[calc(100svh-var(--hero-h)+24px)]">
      <div className="wrap flex flex-col gap-[88px]">
        {still && <Statement />}
        <div ref={ledger} className="ledger">
          <div className="lh"><span>Results</span><span>{pad(stats.length)} entries</span></div>
          {stats.map(([value, label], r) => {
            let k = 0;
            return (
              <motion.div key={value} className="lr" initial={still ? false : { opacity: 0, y: 14 }} animate={shown || still ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.5, delay: r * 0.14, ease: [0.23, 1, 0.32, 1] }}>
                <p>{label}</p>
                <i />
                <div className="disp num" aria-label={`${value} ${label}`}>
                  {value.split("").map((ch, i) => /\d/.test(ch) ? (
                    <span key={i} className="col" aria-hidden="true">
                      <span className="ostrip" style={{ transform: `translateY(${shown ? -(+ch * 10) : 0}%)`, transitionDelay: `${r * 0.14 + k++ * 0.12}s` }}>
                        {DIGITS.map((d) => <span key={d}>{d}</span>)}
                      </span>
                    </span>
                  ) : <span key={i} aria-hidden="true">{ch}</span>)}
                </div>
              </motion.div>
            );
          })}
        </div>
        <div><a className="cta" href="#process">How I do it</a></div>
      </div>
    </section>
  );
}
