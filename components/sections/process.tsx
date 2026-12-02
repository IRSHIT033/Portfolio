"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

import { usePinned } from "@/components/ui/use-pinned";
import { steps } from "@/lib/content";
import { pad } from "@/lib/site";

// Beat 4: the scene holds the screen while scrolling fills the four steps, one after another.
// Without the pin (phones, short windows, reduced motion) they fill as the section passes.
export function Process() {
  const sec = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const pinned = usePinned();
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll(pinned ? { target: sec, offset: ["start start", "end end"] } : { target: grid, offset: ["start 85%", "end 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const at = Math.min(3.999, Math.max(0, v * 4.3 - 0.15)); // a beat of stillness at each end
    setStep(Math.floor(at));
    grid.current?.style.setProperty("--fill", (at % 1).toFixed(3)); // no re-render per scroll frame
  });

  return (
    <section id="process" ref={sec} className="sec deep" style={pinned ? { height: "300vh" } : undefined}>
      <div className={"proc-in" + (pinned ? " pinned" : "")}>
        <div className="pbgbox" aria-hidden="true"><div className="pbg" /></div>
        <div className="wrap relative z-[1] w-full">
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
      </div>
    </section>
  );
}
