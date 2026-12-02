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

// one card on the wide arc, turned to face the centre. Moved by motion values, so scrolling never re-renders it
function Card({ x, i, pos }: { x: (typeof works)[number]; i: number; pos: MotionValue<number> }) {
  const th = useTransform(pos, (p) => (i - p) * 0.4);
  const transform = useTransform(th, (t) => `translate3d(${(1150 * Math.sin(t)).toFixed(1)}px,0,${(1150 * (1 - Math.cos(t))).toFixed(1)}px) rotateY(${(-t).toFixed(3)}rad)`);
  const opacity = useTransform(th, (t) => (Math.abs(t) > 1.25 ? 0 : 1));
  const zIndex = useTransform(th, (t) => 100 - Math.round(Math.abs(t) * 10));
  return (
    <motion.div className={`card tone-${x.tone}`} style={{ transform, opacity, zIndex }}>
      {x.img ? <img src={x.img} alt={x.short} draggable={false} /> : x.repo ? (
        // a side project reads as its GitHub repo
        <div className="repo absolute inset-0 flex flex-col justify-between px-6 py-[22px]">
          <div className="data flex items-center gap-2.5 text-[13px]">
            <GitHubMark />
            <span className="min-w-0 truncate"><span className="opacity-70">{x.repo.split("/")[0]} / </span>{x.repo.split("/")[1]}</span>
            <span className="pill ml-auto">Public</span>
          </div>
          <div className="data flex flex-wrap gap-x-3.5 gap-y-1.5 opacity-75">{x.sketch.map((s) => <span key={s}>{s}</span>)}</div>
          <div className="flex items-end justify-between gap-4">
            <span className="disp text-[64px] font-normal leading-none tracking-[-0.045em] max-[1000px]:text-[48px]">{x.metric}</span>
            <span className="data flex items-center gap-2 text-[12px] opacity-80"><i className="dot" />{x.lang} · {x.year}</span>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between px-6 py-[22px]">
          <div className="data flex justify-between opacity-70"><span>{pad(i + 1)}</span><span>{x.year}</span></div>
          <div className="data flex flex-wrap gap-x-3.5 gap-y-1.5 opacity-75">{x.sketch.map((s) => <span key={s}>{s}</span>)}</div>
          <span className="disp text-[64px] font-normal leading-none tracking-[-0.045em] max-[1000px]:text-[48px]">{x.metric}</span>
        </div>
      )}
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
