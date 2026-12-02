"use client";

import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";

import { scrollPage } from "@/components/smooth-scroll";
import { arrowKeys, Stepper } from "@/components/ui/stepper";
import { usePinned } from "@/components/ui/use-pinned";
import { works } from "@/lib/content";
import { clamp, pad } from "@/lib/site";

const N = works.length;
const smooth = (t: number) => t * t * (3 - 2 * t);
// scroll to carousel position, with a beat of stillness on each project so the cards settle instead of drifting
const settle = (v: number) => { const r = v * (N - 1), i = Math.min(Math.floor(r), N - 2); return i + smooth(clamp((r - i - 0.2) / 0.6, 0, 1)); };

// GitHub's mark, for repo cards and links
const GitHubMark = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
  </svg>
);

// a small plane flying right, for the route line
const Plane = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ transform: "rotate(90deg)" }}>
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
  </svg>
);
// a label over a value, the way a boarding pass sets its fields
const Field = ({ k, v, big }: { k: string; v: React.ReactNode; big?: boolean }) => (
  <span className="flex min-w-0 flex-col gap-1">
    <span className="data text-[10px] uppercase tracking-[0.12em] opacity-60">{k}</span>
    <span className={big ? "fv disp line-clamp-2 text-[20px] leading-[1.05] tracking-[-0.02em]" : "data line-clamp-2 text-[12px] leading-[1.35]"}>{v}</span>
  </span>
);

// one project as a boarding pass on the wide arc, turned to face the centre. Its stack is the route; the stub tears off.
// Moved by motion values, so scrolling never re-renders it
function Card({ x, i, pos }: { x: (typeof works)[number]; i: number; pos: MotionValue<number> }) {
  const th = useTransform(pos, (p) => (i - p) * 0.47); // far enough apart that neighbouring tickets never touch
  const transform = useTransform(th, (t) => `translate3d(${(1150 * Math.sin(t)).toFixed(1)}px,0,${(1150 * (1 - Math.cos(t))).toFixed(1)}px) rotateY(${(-t).toFixed(3)}rad)`);
  const opacity = useTransform(th, (t) => (Math.abs(t) > 1.45 ? 0 : 1));
  const zIndex = useTransform(th, (t) => 100 - Math.round(Math.abs(t) * 10));
  const [from, ...rest] = x.sketch, to = rest.pop(), via = rest;
  return (
    <motion.div className="card" style={{ transform, opacity, zIndex }}>
      <div className={`tix tone-${x.tone}`}>
        {x.img ? <div className="main p-0"><img src={x.img} alt={x.short} draggable={false} /></div> : (
          <div className="main">
            <div className="data flex items-center gap-2.5 text-[12px]">
              {x.repo ? <><GitHubMark /><span className="min-w-0 truncate"><span className="opacity-70 max-sm:hidden">{x.repo.split("/")[0]} / </span>{x.repo.split("/")[1]}</span><span className="pill ml-auto">Public</span></>
                : <><span className="opacity-70">No. {pad(i + 1)}</span><span className="ml-auto truncate opacity-70">{x.place}</span></>}
            </div>
            <div className="flex flex-col gap-2">
              <div className="leg flex items-end gap-3">
                <Field k="From" v={from} big />
                <span className="route"><i /><Plane /><i /></span>
                {to && <Field k="To" v={to} big />}
              </div>
              {via.length > 0 && <span className="data truncate text-[11px] opacity-70">via {via.join(" · ")}</span>}
            </div>
            <span className="disp text-[clamp(34px,8vw,44px)] font-normal leading-none tracking-[-0.045em]">{x.metric}</span>
          </div>
        )}
        <div className="stub">
          <Field k={x.lang ? "Lang" : "Class"} v={x.lang ? <><i className="dot mr-1.5 inline-block" />{x.lang}</> : x.cat} />
          {x.img ? <Field k="Result" v={x.metric} big /> : <Field k="Year" v={x.year} />}
          <i className="barcode" aria-hidden="true" />
        </div>
      </div>
    </motion.div>
  );
}

// Beat 3: the section pins and vertical scroll turns the carousel, one project per stop.
// Without the pin (phones, short windows, reduced motion) the arrows and keys turn it instead.
export function Works() {
  const ref = useRef<HTMLElement>(null);
  const pinned = usePinned();
  const still = useReducedMotion();
  const aim = useMotionValue(0); // where the carousel is headed
  const eased = useSpring(aim, { stiffness: 140, damping: 26, restDelta: 0.001 }); // a fast scroll glides there instead of jumping
  const pos = still ? aim : eased;
  const [cur, setCur] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => { if (pinned) aim.set(settle(v)); });
  useMotionValueEvent(aim, "change", (p) => setCur(clamp(Math.round(p), 0, N - 1))); // React hears only when the project changes

  const go = (target: number) => {
    target = clamp(target, 0, N - 1);
    const el = ref.current;
    if (!pinned || !el) return aim.set(target);
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollPage(top + (target / (N - 1)) * (el.offsetHeight - window.innerHeight));
  };
  // a sideways swipe or drag on the cards steps the carousel
  const swipe = useRef<number | null>(null);

  return (
    <section id="work" ref={ref} className="sec pt-24 pb-28 max-sm:pt-16 max-sm:pb-20" style={pinned ? { height: `calc(100vh + ${(N - 1) * 55}vh)` } : undefined}>
      <div className={"works-in" + (pinned ? " pinned" : "")}>
        <div className="wrap flex w-full items-center justify-between gap-4">
          <h2 className="disp h2">Selected work</h2>
          <Stepper index={cur} count={N} onGo={go} noun="project" />
        </div>
        <div className="titles disp" aria-live="polite">
          {works.map((x) => <span key={x.short} style={{ transform: `translateY(-${cur * 100}%)` }}>{x.short}</span>)}
        </div>
        <div
          className="stage"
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
          {works.map((x, i) => <Card key={x.short} x={x} i={i} pos={pos} />)}
        </div>
        <div className="wrap mt-5 w-full">
          {/* every project's details share one cell, so the block is always as tall as the longest and nothing shifts as you scroll */}
          <div className="dets">
            {works.map((w, i) => (
              <div key={w.short} aria-hidden={i !== cur} className={"grid items-start gap-x-16 gap-y-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" + (i === cur ? " cur" : "")}>
                <div className="flex flex-col gap-3">
                  <span className="t56">{w.cat} · {w.place}</span>
                  <p className="m-0 text-[clamp(18px,1.7vw,24px)] leading-[1.35] tracking-[-0.01em]">{w.blurb}</p>
                  {w.repo && <a className="cta self-start text-[15px]" href={`https://github.com/${w.repo}`} target="_blank" rel="noopener"><span className="mr-2 inline-flex"><GitHubMark /></span>View on GitHub ↗</a>}
                </div>
                <div className="flex flex-col gap-2">
                  <span className="disp acc text-[44px] font-medium">{w.metric}</span>
                  <span className="t78 max-w-[340px] text-[15px]">{w.metricLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
