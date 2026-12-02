"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { stats } from "@/lib/content";
import { pad } from "@/lib/site";

const STATEMENT: [text: string, cls: string][] = [
  ["I've spent the last few years making data-heavy systems fast and boring to run.", ""],
  ["Now I'm going deep on how models actually run on hardware,", "acc"],
  ["and writing it all down", ""],
  ["in public.", "serif text-[var(--bone)]"],
];
const WORDS = STATEMENT.flatMap(([text, cls]) => text.split(" ").map((w) => ({ w, cls })));
const DIGITS = "0123456789".split("");

function Word({ p, i, cls, children }: { p: MotionValue<number>; i: number; cls: string; children: string }) {
  const opacity = useTransform(p, [i / WORDS.length, (i + 1) / WORDS.length], [0.16, 1]);
  return <motion.span className={cls} style={{ opacity }}>{children} </motion.span>;
}

// Beat 2: the statement lights up word by word as it crosses the screen, then the ledger prints.
export function Proof() {
  const text = useRef<HTMLParagraphElement>(null);
  const ledger = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: text, offset: ["start 85%", "end 45%"] });
  const shown = useInView(ledger, { once: true, amount: 0.4 });

  return (
    <section className="sec py-[110px]">
      <div className="wrap flex flex-col gap-[88px]">
        <p ref={text} className="disp t78 m-0 text-[clamp(30px,3.5vw,50px)] font-normal leading-[1.14] tracking-[-0.03em]">
          {still
            ? STATEMENT.map(([t, cls], i) => <span key={i} className={cls}>{t} </span>)
            : WORDS.map(({ w, cls }, i) => <Word key={i} p={scrollYProgress} i={i} cls={cls}>{w}</Word>)}
        </p>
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
