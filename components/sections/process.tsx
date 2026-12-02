"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

import { steps } from "@/lib/content";
import { pad } from "@/lib/site";

const HEAD = 0.72; // the stream's head sits at this height of the window
const NODE = 30; // where a box's wire joins it, from its top

// grid rows for the zigzag: each box spans two rows and the next starts halfway down it on the other side.
// A branching step takes the full width below the box before it, and the zigzag starts again under it
const rows: string[] = [], sides: boolean[] = [];
for (let i = 0, r = 1, side = false; i < steps.length; i++) {
  if (steps[i].lanes) { rows.push(`${r + 1} / span 1`); sides.push(false); r += 2; side = false; continue; }
  rows.push(`${r} / span 2`); sides.push(side); r += 1; side = !side;
}

// Beat 4: idea to production as small boxes on one wire. A stream runs down the wire as you scroll,
// and each box pops up when the stream reaches it. It runs backwards on the way up.
export function Process() {
  const flow = useRef<HTMLDivElement>(null);
  const boxes = useRef<(HTMLLIElement | null)[]>([]);
  const still = useReducedMotion();
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({ target: flow, offset: [`start ${HEAD * 100}%`, `end ${HEAD * 100}%`] });
  const p = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.0005 }); // a fast scroll glides
  const height = useTransform(p, (v) => `${(v * 100).toFixed(2)}%`);
  useMotionValueEvent(p, "change", (v) => {
    const h = flow.current?.offsetHeight ?? 0;
    setLit(boxes.current.filter((b) => b && b.offsetTop + NODE <= v * h + 1).length); // React hears only when a box pops
  });
  const on = still ? steps.length : lit;

  return (
    <section id="process" className="sec deep pt-24 pb-28 max-sm:pt-16 max-sm:pb-20">
      <div className="wrap">
        <h2 className="disp h2">How I <span className="serif">own the work</span></h2>
        <p className="t78 m-0 mt-5 max-w-[560px] text-[19px] leading-[1.45]">From idea to production. AI helps at every step; the ownership never leaves me.</p>
        <div ref={flow} className="flow mt-16 max-sm:mt-10">
          <span className="wire" aria-hidden="true">
            <motion.span className="lit" style={{ height: still ? "100%" : height }}><span className="stream" /></motion.span>
          </span>
          <ol className="boxes">
            {steps.map((s, i) => {
              const ref = (el: HTMLLIElement | null) => { boxes.current[i] = el; };
              const head = (
                <>
                  <span className="data t56 flex justify-between gap-3 text-[11px]"><span>{pad(i + 1)}</span><span>{s.who}</span></span>
                  <span className="disp nm">{s.name}</span>
                  <p className="t78 m-0 text-[15px] leading-[1.5]">{s.body}</p>
                </>
              );
              const row = { "--row": rows[i] } as React.CSSProperties;
              // a step with lanes branches the wire into parallel streams, then merges them back
              if (s.lanes) return (
                <li key={s.name} ref={ref} className={"fork" + (i < on ? " on" : "")} style={row}>
                  <div className="fhead">{head}</div>
                  <div className="lanes">
                    {s.lanes.map((l, k) => (
                      <div key={l.name} className="branch" style={{ "--k": k } as React.CSSProperties}>
                        <span className="lw" aria-hidden="true"><span className="stream" /></span>
                        <div className="chip"><span className="data">{l.name}</span><span className="t78 text-[13px] leading-[1.4]">{l.body}</span></div>
                      </div>
                    ))}
                  </div>
                  <span className="data out">→ {s.out}</span>
                </li>
              );
              return (
                <li key={s.name} ref={ref} className={"box " + (sides[i] ? "r" : "l") + (i < on ? " on" : "")} style={row}>
                  {head}
                  <span className="data out">→ {s.out}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
