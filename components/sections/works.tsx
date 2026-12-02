"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { scrollPage } from "@/components/smooth-scroll";
import { arrowKeys, Stepper } from "@/components/ui/stepper";
import { works } from "@/lib/content";
import { clamp, pad } from "@/lib/site";

const N = works.length;
// pin only where there is room for it and the visitor has not asked for less motion
const PIN_QUERY = "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";


// Beat 3: the section pins and vertical scroll turns the carousel, one project per stop.
// Without the pin (phones, short windows, reduced motion) the arrows and keys turn it instead.
export function Works() {
  const ref = useRef<HTMLElement>(null);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY), sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (pinned) setPos(v * (N - 1)); });

  const cur = clamp(Math.round(pos), 0, N - 1);
  const go = (target: number) => {
    target = clamp(target, 0, N - 1);
    const el = ref.current;
    if (!pinned || !el) return setPos(target);
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollPage(top + (target / (N - 1)) * (el.offsetHeight - window.innerHeight));
  };
  // a sideways swipe or drag on the cards steps the carousel
  const swipe = useRef<number | null>(null);
  const w = works[cur];

  return (
    <section id="work" ref={ref} className="sec" style={pinned ? { height: `calc(100vh + ${(N - 1) * 55}vh)` } : undefined}>
      <div className={"works-in" + (pinned ? " pinned" : "")}>
        <div className="wrap flex w-full items-center justify-between gap-4">
          <h2 className="disp h2">Selected work</h2>
          <Stepper index={cur} count={N} onGo={go} noun="project" />
        </div>
        <div className="titles disp" aria-live="polite">
          {works.map((x) => <span key={x.short} style={{ transform: `translateY(-${cur * 100}%)` }}>{x.short}</span>)}
        </div>
        <div
          className={"stage" + (pinned ? "" : " ease")}
          tabIndex={0}
          role="region"
          aria-label="Projects. Swipe, or use the left and right arrow keys."
          onKeyDown={arrowKeys(cur, go)}
          onPointerDown={(e) => { swipe.current = e.clientX; }}
          onPointerCancel={() => { swipe.current = null; }}
          onPointerUp={(e) => {
            if (swipe.current === null) return;
            const d = e.clientX - swipe.current;
            swipe.current = null;
            if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1));
          }}
        >
          {works.map((x, i) => {
            // cards sit on a wide arc and turn to face the centre
            const th = (i - pos) * 0.4, X = 1150 * Math.sin(th), Z = 1150 * (1 - Math.cos(th));
            return (
              <div key={x.short} className={`card tone-${x.tone}`} style={{ transform: `translate3d(${X.toFixed(1)}px,0,${Z.toFixed(1)}px) rotateY(${(-th).toFixed(3)}rad)`, opacity: Math.abs(th) > 1.25 ? 0 : 1, zIndex: 100 - Math.round(Math.abs(th) * 10) }}>
                {x.img ? <img src={x.img} alt={x.short} draggable={false} /> : (
                  <div className="absolute inset-0 flex flex-col justify-between px-6 py-[22px]">
                    <div className="data flex justify-between opacity-70"><span>{pad(i + 1)}</span><span>{x.year}</span></div>
                    <div className="data flex flex-wrap gap-x-3.5 gap-y-1.5 opacity-75">{x.sketch.map((s) => <span key={s}>{s}</span>)}</div>
                    <span className="disp text-[64px] font-normal leading-none tracking-[-0.045em] max-[1000px]:text-[48px]">{x.metric}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="wrap mt-5 w-full">
          <div key={cur} className="det grid items-start gap-x-16 gap-y-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="flex flex-col gap-3">
              <span className="t56">{w.cat} · {w.place}</span>
              <p className="m-0 text-[clamp(18px,1.7vw,24px)] leading-[1.35] tracking-[-0.01em]">{w.blurb}</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="disp acc text-[44px] font-medium">{w.metric}</span>
              <span className="t78 max-w-[340px] text-[15px]">{w.metricLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
