"use client";

import { useEffect, useRef, useState } from "react";

import { arrowKeys, Stepper } from "@/components/ui/stepper";
import { series, type Item } from "@/lib/content";
import { pad } from "@/lib/site";

const N = series.length;
const isVideo = (it: Item) => it.kind === "Video" || it.kind === "Short";
const count = (items: Item[]) => {
  const v = items.filter(isVideo).length, p = items.length - v;
  return [v && `${v} video${v > 1 ? "s" : ""}`, p && `${p} post${p > 1 ? "s" : ""}`].filter(Boolean).join(" · ");
};
const wrap = (i: number) => ((i % N) + N) % N; // the shelf is a loop: after the last folder comes the first

// A looping shelf of folders. The front one opens where it stands: the cover swings back on its hinge
// and the paper inside lifts out with every video and post in the series.
export function Series() {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState(0);
  const drag = useRef<{ x: number; moved: number } | null>(null);
  const swallow = useRef(false); // a drag must not also count as a click on a folder
  const back = useRef<HTMLButtonElement>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // focus follows the folder: onto the paper when it opens, back to the shelf when it closes
  useEffect(() => {
    if (open) back.current?.focus({ preventScroll: true });
    else if (wasOpen.current) shelf.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open, cur]);

  const go = (i: number) => { setCur(wrap(i)); setDx(0); };
  const end = () => {
    if (!drag.current) return;
    swallow.current = drag.current.moved > 6;
    drag.current = null;
    if (dx < -60) go(cur + 1); else if (dx > 60) go(cur - 1); else setDx(0);
  };

  return (
    <section id="series" className="sec band raise pt-[72px] pb-20">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-3 max-sm:w-full">
          <h2 className="disp h2">Series <span className="serif">to binge</span></h2>
          <p className="t78 m-0 max-w-[520px] text-[17px] leading-[1.45]">My YouTube videos and blog posts, curated into series. Open a folder to watch or read it in order.</p>
        </div>
        <Stepper index={cur} count={N} onGo={go} noun="series" />
      </div>
      <div className="wrap mt-10">
        <div
          ref={shelf}
          className={"rail w-full" + (open ? " open" : "") + (drag.current && dx ? " drag" : "")}
          tabIndex={0}
          role="region"
          aria-label="Series folders. Drag or use the arrow keys to browse, and open a folder to see everything in it."
          onPointerDown={(e) => { if (!open) drag.current = { x: e.clientX, moved: 0 }; }}
          onPointerMove={(e) => { if (!drag.current) return; const d = e.clientX - drag.current.x; drag.current.moved = Math.abs(d); if (Math.abs(d) > 6) setDx(d); }}
          onPointerUp={end}
          onPointerCancel={end}
          onPointerLeave={end}
          onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); else arrowKeys(cur, go)(e); }}
        >
          {series.map((x, i) => {
            const d = wrap(i - cur), front = d === 0, opened = front && open;
            const [tx, sc, op] = front ? [0, 1, 1] : [330 + (d - 1) * 190, 0.56, Math.max(0.3, 1 - (d - 1) * 0.18)];
            const style = opened
              ? { transform: "translateX(var(--hinge))", zIndex: 60 }
              : { transform: `translateX(${(tx + (open ? 900 : dx * 0.6)).toFixed(1)}px) scale(${sc})`, opacity: open ? 0 : op, zIndex: 50 - d };
            return (
              <div key={x.title} className={"slot" + (front ? " cur" : "") + (opened ? " open" : "")} style={{ ...style, ...({ "--c": x.color, "--ink": x.ink } as React.CSSProperties) }} aria-hidden={open && !opened}>
                <span className="back" /><span className="tab" />
                <span className="sheet s2"><span>{(x.items[1] ?? x.items[0]).title}</span></span>
                <div className="sheet s1" data-lenis-prevent={opened || undefined}>
                  {opened ? (
                    <>
                      <button ref={back} className="shut data" onClick={() => setOpen(false)}>← Close folder</button>
                      <span className="data t56 mt-3 text-[12px]">{x.title} · {count(x.items)}</span>
                      <div className="mt-2" style={{ borderTop: "1px solid var(--line)" }}>
                        {x.items.map((it, k) => (
                          <a key={it.url + k} className="item" href={it.url} target="_blank" rel="noopener" style={{ animationDelay: `${450 + k * 50}ms` }}>
                            <span className="data t56">{pad(k + 1)}</span>
                            <span className="flex min-w-0 flex-col gap-0.5"><span className="text-[15px] leading-[1.3]">{it.title}</span><span className="t56 text-[13px]">{it.kind} · {it.date}</span></span>
                            <span className="go t56" aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </>
                  ) : (
                    <><span className="opacity-60">{count(x.items)}</span><span>{x.items[0].title}</span></>
                  )}
                </div>
                <div className="cover" aria-hidden="true">
                  <span className="face front">
                    <span className="whitespace-pre-line font-bold leading-[0.92] tracking-[-0.03em]" style={{ fontSize: x.coverSize, fontFamily: x.coverFont, fontStyle: x.coverStyle }}>{x.cover}</span>
                    <span className="data flex justify-between text-[11px] opacity-80"><span>{x.coverSub}</span><span>{pad(i + 1)}</span></span>
                  </span>
                  <span className="face inner">
                    <span className="data text-[11px] opacity-75">{x.coverSub}</span>
                    <span className="disp text-[30px] font-medium leading-[1] tracking-[-0.03em]">{x.title}</span>
                    <span className="text-[15px] leading-[1.45] opacity-85">{x.about}</span>
                  </span>
                </div>
                {!opened && (
                  <button
                    className="hit"
                    tabIndex={front || !open ? 0 : -1}
                    aria-label={`Open ${x.title}: ${count(x.items)}`}
                    onClick={() => {
                      if (swallow.current) { swallow.current = false; return; }
                      setCur(i); setOpen(true);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
