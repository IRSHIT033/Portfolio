"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { steps } from "@/lib/content";
import { pad } from "@/lib/site";

// Beat 4: the four steps fill and light up in order as the section scrolls through.
export function Process() {
  const grid = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: grid, offset: ["start 85%", "end 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const at = Math.min(3.999, v * 4);
    setStep(Math.floor(at));
    grid.current?.style.setProperty("--fill", (at % 1).toFixed(3)); // no re-render per scroll frame
  });

  return (
    <section id="process" className="sec deep py-24">
      <div className="pbgbox" aria-hidden="true"><div className="pbg" /></div>
      <div className="wrap relative z-[1]">
        <h2 className="disp h2">How I solve <span className="serif">problems</span></h2>
        <div ref={grid} className="steps">
          {steps.map((s, i) => (
            <div key={s.name} className={"step" + (i <= step ? " on" : "")} style={{ "--f": i < step ? 1 : i === step ? "var(--fill, 0)" : 0 } as React.CSSProperties}>
              <span className="data t56">{pad(i + 1)}</span>
              <span className="disp nm">{s.name}</span>
              <p className="t78 m-0 max-w-[300px]">{s.body}</p>
              <span className="ex data mt-1.5">{s.proof}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
