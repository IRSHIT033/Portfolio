"use client";

import { useEffect, useRef, useState } from "react";

import { arrowKeys, Stepper } from "@/components/ui/stepper";
import { series, type Item } from "@/lib/content";
import { clamp, pad } from "@/lib/site";

const N = series.length;
const isVideo = (it: Item) => it.kind === "Video" || it.kind === "Short";
const count = (items: Item[]) => {
  const v = items.filter(isVideo).length, p = items.length - v;
  return [v && `${v} video${v > 1 ? "s" : ""}`, p && `${p} post${p > 1 ? "s" : ""}`].filter(Boolean).join(" · ");
};

// A shelf of closed folders. Clicking one opens it in place, and everything in the series is inside.
export function Series() {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState(0);
  const drag = useRef<{ x: number; moved: number } | null>(null);
  const swallow = useRef(false); // a drag must not also count as a click on the folder
  const close = useRef<HTMLButtonElement>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // focus follows the folder: into it when it opens, back to the shelf when it closes
  useEffect(() => {
    if (open) close.current?.focus();
    else if (wasOpen.current) shelf.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const go = (i: number) => { setCur(clamp(i, 0, N - 1)); setDx(0); };
  const end = () => {
    if (!drag.current) return;
    swallow.current = drag.current.moved > 6;
    drag.current = null;
    if (dx < -60) go(cur + 1); else if (dx > 60) go(cur - 1); else setDx(0);
  };
  const s = series[cur];

  return (
    <section id="series" className="sec bg-[var(--raise)] pt-[72px] pb-20">
      <div className="wrap flex items-center justify-between gap-4">
        <h2 className="disp h2">Series <span className="serif">to binge</span></h2>
        <Stepper index={cur} count={N} onGo={go} noun="series" />
      </div>
      <div className="wrap mt-10">
        {open ? (
          <div key={cur} className="openf" style={{ background: s.color, color: s.ink }} onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); else arrowKeys(cur, go)(e); }}>
            <div className="inside">
              <span className="data flex justify-between text-[12px] opacity-75"><span>{s.coverSub}</span><span>{pad(cur + 1)} / {pad(N)}</span></span>
              <h3 className="m-0 whitespace-pre-line font-bold leading-[0.92] tracking-[-0.03em]" style={{ fontSize: s.coverSize * 0.8, fontFamily: s.coverFont, fontStyle: s.coverStyle }}>{s.cover}</h3>
              <p className="m-0 text-[16px] leading-[1.45] opacity-85">{s.about}</p>
              <button ref={close} className="shut data mt-auto self-start text-[13px]" onClick={() => setOpen(false)}>← Back to all folders</button>
            </div>
            <div className="paper">
              <span className="data t56 text-[12px]">{s.title} · {count(s.items)}</span>
              <div className="mt-3" style={{ borderTop: "1px solid var(--line)" }}>
                {s.items.map((it, k) => (
                  <a key={it.url + k} className="item" href={it.url} target="_blank" rel="noopener" style={{ animationDelay: `${120 + k * 45}ms` }}>
                    <span className="data t56">{pad(k + 1)}</span>
                    <span className="flex min-w-0 flex-col gap-0.5"><span className="text-[15px] leading-[1.3]">{it.title}</span><span className="t56 text-[13px]">{it.kind} · {it.date}</span></span>
                    <span className="go t56" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            ref={shelf}
            className={"rail w-full" + (drag.current && dx ? " drag" : "")}
            tabIndex={0}
            role="region"
            aria-label="Series folders. Drag or use the arrow keys to browse, and open a folder to see everything in it."
            onPointerDown={(e) => { drag.current = { x: e.clientX, moved: 0 }; }}
            onPointerMove={(e) => { if (!drag.current) return; const d = e.clientX - drag.current.x; drag.current.moved = Math.abs(d); if (Math.abs(d) > 6) setDx(d); }}
            onPointerUp={end}
            onPointerCancel={end}
            onPointerLeave={end}
            onKeyDown={arrowKeys(cur, go)}
          >
            {series.map((x, i) => {
              const d = i - cur;
              const [tx, sc, op] = d < 0 ? [-260, 0.8, 0] : d === 0 ? [0, 1, 1] : [330 + (d - 1) * 190, 0.56, Math.max(0.35, 1 - (d - 1) * 0.18)];
              return (
                <div key={x.title} className={"slot" + (d === 0 ? " cur" : "")} style={{ transform: `translateX(${(tx + dx * 0.6).toFixed(1)}px) scale(${sc})`, opacity: op, zIndex: 50 - Math.abs(d) }}>
                  <button
                    className="folder"
                    tabIndex={d < 0 ? -1 : 0}
                    aria-label={`Open ${x.title}: ${count(x.items)}`}
                    onClick={() => {
                      if (swallow.current) { swallow.current = false; return; }
                      setCur(i); setOpen(true);
                    }}
                  >
                    <span className="back" style={{ background: x.color }} /><span className="tab" style={{ background: x.color }} />
                    <span className="sheet s2"><span>{(x.items[1] ?? x.items[0]).title}</span></span>
                    <span className="sheet s1"><span className="opacity-60">{count(x.items)}</span><span>{x.items[0].title}</span></span>
                    <span className="cover" style={{ background: x.color, color: x.ink }}>
                      <span className="whitespace-pre-line font-bold leading-[0.92] tracking-[-0.03em]" style={{ fontSize: x.coverSize, fontFamily: x.coverFont, fontStyle: x.coverStyle }}>{x.cover}</span>
                      <span className="data flex justify-between text-[11px] opacity-80"><span>{x.coverSub}</span><span>{pad(i + 1)}</span></span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
