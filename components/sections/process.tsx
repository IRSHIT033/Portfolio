"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/icon";
import { flow } from "@/lib/content";
import { pad } from "@/lib/site";

const AT = 0.8; // a node is created once its top passes this height of the window
const R = 10; // corner radius of the connectors
const rows = [...new Set(flow.map((n) => n.row))].map((r) => flow.filter((n) => n.row === r));
const num = new Map(flow.filter((n) => !n.mini).map((n, i) => [n.id, pad(i + 1)]));
const order = new Map(flow.map((n, i) => [n.id, i]));
const loop = flow.find((n) => n.loop);
const pick = flow.find((n) => n.pick);
const after = pick && flow.find((n) => n.from.includes(pick.id)); // once this exists, the choice is settled

type Box = { x: number; y: number; w: number; h: number };
// parent's bottom port to child's top port: down, across, down, with rounded corners
const link = (a: Box, b: Box) => {
  const x1 = a.x + a.w / 2, y1 = a.y + a.h, x2 = b.x + b.w / 2, y2 = b.y, ym = (y1 + y2) / 2;
  if (Math.abs(x2 - x1) < 2 * R) return `M${x1} ${y1}V${y2}`;
  const s = Math.sign(x2 - x1);
  return `M${x1} ${y1}V${ym - R}Q${x1} ${ym} ${x1 + s * R} ${ym}H${x2 - s * R}Q${x2} ${ym} ${x2} ${ym + R}V${y2}`;
};
// out of a node's right side and back into it higher up: the agent loop
const selfLoop = ({ x, y, w, h }: Box) => {
  const r = x + w, lo = y + h * 0.62, hi = y + h * 0.3, o = r + 34;
  return `M${r} ${lo}H${o - R}Q${o} ${lo} ${o} ${lo - R}V${hi + R}Q${o} ${hi} ${o - R} ${hi}H${r + 6}`;
};
// out of the last node's left side, up the canvas edge, and into an earlier node's left side
const backLoop = (a: Box, b: Box) => {
  const y1 = a.y + a.h / 2, y2 = b.y + b.h / 2, x = 18;
  return `M${a.x} ${y1}H${x + R}Q${x} ${y1} ${x} ${y1 - R}V${y2 + R}Q${x} ${y2} ${x + R} ${y2}H${b.x - 6}`;
};

// A connector: drawn once out of its parent, then data keeps flowing along it in the direction of the work
function Wire({ d, on, dim, ports }: { d: string; on: boolean; dim?: boolean; ports?: [number, number][] }) {
  return (
    <g className={"edge" + (on ? " on" : "") + (dim ? " dim" : "")}>
      <path className="line" d={d} pathLength={1} />
      <path className="data-flow" d={d} markerEnd="url(#flow-head)" />
      {ports?.map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3.5} />)}
    </g>
  );
}

// Beat 4: how a messy problem becomes owned work, as a graph that builds itself once as you scroll. Each node is
// created in turn: its connector draws out of the parent, then the node pops off the end. Once built it stays built.
export function Process() {
  const graph = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const still = useReducedMotion();
  const [boxes, setBoxes] = useState<Map<string, Box>>(new Map());
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const [live, setLive] = useState(false);
  const { scrollY } = useScroll();

  // where every node sits, for the connectors. Offsets ignore the pop transforms, so they are the resting layout
  useLayoutEffect(() => {
    const g = graph.current;
    if (!g) return;
    const measure = () => setBoxes(new Map([...els.current].map(([id, el]) => [id, { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }])));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(g);
    // the flowing data only runs while the graph is on screen
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(g);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  // how far the scroll has reached while the graph is on screen. It only grows: built once, scrolling back up keeps it
  const reach = () => {
    const g = graph.current;
    if (!g) return;
    const { top, bottom } = g.getBoundingClientRect(), line = window.innerHeight * AT;
    // only while it is on screen: jumping past it (a nav link, a fling, a restored scroll) must not build it unseen
    if (bottom < 0 || top > window.innerHeight) return;
    const n = flow.filter((x) => top + (els.current.get(x.id)?.offsetTop ?? 1e9) < line).length;
    setTarget((t) => Math.max(t, n));
  };
  useMotionValueEvent(scrollY, "change", reach);
  useEffect(reach, []);

  // nodes are created one at a time, so even a fast scroll builds the graph in order instead of all at once
  useEffect(() => {
    if (still || shown >= target) return;
    const t = setTimeout(() => setShown((s) => s + 1), 120);
    return () => clearTimeout(t);
  }, [shown, target, still]);

  const made = (id: string) => still || (order.get(id) ?? 0) < shown;
  const picked = !!after && made(after.id);
  const lp = loop && boxes.get(loop.id), lt = loop?.loop && boxes.get(loop.loop);
  const dims = (n: (typeof flow)[number]) => picked && n.row === pick?.row && !n.pick;

  return (
    <section id="process" className="sec deep pt-24 pb-28 max-sm:pt-16 max-sm:pb-20">
      <div className="wrap">
        <h2 className="disp h2">How I <span className="serif">own the work</span></h2>
        <p className="t78 m-0 mt-5 max-w-[600px] text-[19px] leading-[1.45]">When a messy problem lands, this is how I scope it out, build it with agents, and keep owning it after it ships.</p>
        <div ref={graph} className={"graph mt-14" + (live ? " live" : "")} role="list">
          <svg className="edges" aria-hidden="true">
            <defs>
              <marker id="flow-head" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0.5L7 4L0 7.5z" />
              </marker>
            </defs>
            {flow.flatMap((n) => n.from.map((p) => {
              const a = boxes.get(p), b = boxes.get(n.id);
              if (!a || !b) return null;
              return <Wire key={p + n.id} d={link(a, b)} on={made(n.id)} dim={dims(n)} ports={[[a.x + a.w / 2, a.y + a.h], [b.x + b.w / 2, b.y]]} />;
            }))}
            {flow.filter((n) => n.self).map((n) => {
              const b = boxes.get(n.id);
              return b ? <g key={"self" + n.id} className="selfw"><Wire d={selfLoop(b)} on={made(n.id)} /></g> : null;
            })}
            {lp && lt && <g className="back"><Wire d={backLoop(lp, lt)} on={made(loop!.id)} /></g>}
          </svg>
          {lp && lt && <span className={"backnote data" + (made(loop!.id) ? " on" : "")} style={{ top: (lp.y + lt.y + lt.h) / 2 }}>{loop!.loopNote}</span>}
          {rows.map((row, r) => (
            <div key={r} className={"grow" + (row[0].mini ? " minis" : "")}>
              {row.map((n) => (
                <article
                  key={n.id}
                  ref={(el) => { if (el) els.current.set(n.id, el); else els.current.delete(n.id); }}
                  role="listitem"
                  className={"node" + (n.mini ? " mini" : "") + (n.items ? " group" : "") + (made(n.id) ? " on" : "") + (picked && n.pick ? " pick" : "") + (dims(n) ? " dim" : "")}
                >
                  <div className="flex items-start gap-3">
                    <span className="ic"><Icon name={picked && n.pick ? "check" : n.icon} size={n.mini ? 15 : 18} /></span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="disp nm">{n.title}</span>
                      <span className="data t56 who">{n.who}</span>
                    </span>
                    {!n.mini && <span className="data t56 text-[11px]">{num.get(n.id)}</span>}
                  </div>
                  {n.items && (
                    <div className="subs">
                      {n.items.map((s, k) => (
                        <div key={s.title} className="sub" style={{ "--k": k } as React.CSSProperties}>
                          <span className="ic"><Icon name={s.icon} size={15} /></span>
                          <span className="flex min-w-0 flex-col"><span className="disp nm">{s.title}</span><span className="data t56 who">{s.who}</span></span>
                        </div>
                      ))}
                    </div>
                  )}
                  {n.list && (
                    <ul className="lst">
                      {n.list.map(([k, v]) => <li key={k}><span className={k.includes(".") ? "data file" : ""}>{k}</span><span className="t56">{v}</span></li>)}
                    </ul>
                  )}
                  {n.self && <span className="data selfnote">⟲ {n.self}</span>}
                  {n.body && <p className="t78 m-0 text-[14px] leading-[1.45]">{n.body}</p>}
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
