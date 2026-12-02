"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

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

// Beat 4: idea to production as a graph that builds itself. As you scroll, each node is created in turn:
// the connector draws out of its parent, then the node pops off the end of it. Scrolling up takes it apart.
export function Process() {
  const graph = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<string, HTMLElement>());
  const still = useReducedMotion();
  const [boxes, setBoxes] = useState<Map<string, Box>>(new Map());
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const { scrollY } = useScroll();

  // where every node sits, for the connectors. Offsets ignore the pop transforms, so they are the resting layout
  useLayoutEffect(() => {
    const g = graph.current;
    if (!g) return;
    const measure = () => setBoxes(new Map([...els.current].map(([id, el]) => [id, { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }])));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(g);
    return () => ro.disconnect();
  }, []);

  // how many nodes the scroll has reached
  const reach = () => {
    const g = graph.current;
    if (!g) return;
    const top = g.getBoundingClientRect().top, line = window.innerHeight * AT;
    setTarget(flow.filter((n) => top + (els.current.get(n.id)?.offsetTop ?? 1e9) < line).length);
  };
  useMotionValueEvent(scrollY, "change", reach);
  useEffect(reach, []);

  // nodes are created one at a time, so even a fast scroll builds the graph in order instead of all at once
  useEffect(() => {
    if (still || shown === target) return;
    const t = setTimeout(() => setShown((s) => s + Math.sign(target - s)), shown < target ? 120 : 45);
    return () => clearTimeout(t);
  }, [shown, target, still]);

  const made = (id: string) => still || (order.get(id) ?? 0) < shown;
  const picked = !!after && made(after.id);
  const lp = loop && boxes.get(loop.id), lt = loop?.loop && boxes.get(loop.loop);

  return (
    <section id="process" className="sec deep pt-24 pb-28 max-sm:pt-16 max-sm:pb-20">
      <div className="wrap">
        <h2 className="disp h2">How I <span className="serif">own the work</span></h2>
        <p className="t78 m-0 mt-5 max-w-[560px] text-[19px] leading-[1.45]">From idea to production. AI helps at every step; the ownership never leaves me.</p>
        <div ref={graph} className="graph mt-14" role="list">
          <svg className="edges" aria-hidden="true">
            {flow.flatMap((n) => n.from.map((p) => {
              const a = boxes.get(p), b = boxes.get(n.id);
              if (!a || !b) return null;
              return (
                <g key={p + n.id} className={"edge" + (made(n.id) ? " on" : "") + (picked && n.row === pick?.row && !n.pick ? " dim" : "")}>
                  <path d={link(a, b)} pathLength={1} />
                  <circle cx={a.x + a.w / 2} cy={a.y + a.h} r={3.5} />
                  <circle cx={b.x + b.w / 2} cy={b.y} r={3.5} />
                </g>
              );
            }))}
            {lp && lt && (
              <path
                className={"back" + (made(loop!.id) ? " on" : "")}
                d={`M${lp.x} ${lp.y + lp.h / 2}H${18 + R}Q18 ${lp.y + lp.h / 2} 18 ${lp.y + lp.h / 2 - R}V${lt.y + lt.h / 2 + R}Q18 ${lt.y + lt.h / 2} ${18 + R} ${lt.y + lt.h / 2}H${lt.x}`}
              />
            )}
          </svg>
          {lp && lt && <span className={"backnote data" + (made(loop!.id) ? " on" : "")} style={{ top: (lp.y + lt.y + lt.h) / 2 }}>notes → the next problem</span>}
          {rows.map((row, r) => (
            <div key={r} className={"grow" + (row[0].mini ? " minis" : "")}>
              {row.map((n) => (
                <article
                  key={n.id}
                  ref={(el) => { if (el) els.current.set(n.id, el); else els.current.delete(n.id); }}
                  role="listitem"
                  className={"node" + (n.mini ? " mini" : "") + (made(n.id) ? " on" : "") + (picked && n.pick ? " pick" : "") + (picked && n.row === pick?.row && !n.pick ? " dim" : "")}
                >
                  <div className="flex items-center gap-3">
                    <span className="ic data" aria-hidden="true">{n.mini ? (picked && n.pick ? "✓" : "·") : num.get(n.id)}</span>
                    <span className="flex min-w-0 flex-col">
                      <span className="disp nm">{n.title}</span>
                      <span className="data t56 who">{n.who}</span>
                    </span>
                  </div>
                  {n.list && (
                    <ul className="lst">
                      {n.list.map(([k, v]) => <li key={k}><span>{k}</span><span className="t56">{v}</span></li>)}
                    </ul>
                  )}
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
