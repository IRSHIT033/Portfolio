"use client";

import { useState } from "react";

import { signals } from "@/lib/content";

// An editorial index: date, source, headline, and my take behind each row.
export function Signals() {
  const [open, setOpen] = useState(0);
  if (signals.length === 0) return null; // nothing to say yet
  return (
    <section id="signals" className="sec pt-[72px] pb-24">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="disp h2">Signals <span className="serif">&amp; my take</span></h2>
          <span className="t56 max-w-[300px] text-right text-[15px]">What&apos;s moving in AI and infra this month, and what I think it means.</span>
        </div>
        <div style={{ borderTop: "1px solid var(--line)" }}>
          {signals.map((g, i) => (
            <div key={g.url} className={"sig" + (open === i ? " open" : "")}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="meta data t56">{g.when}</span>
                <span className="meta t78 text-[15px]">{g.who}</span>
                <span className="disp hd">{g.head}</span>
                <span className="pl ico" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" /></svg></span>
              </button>
              <div className="tk"><div><div className="tkin">
                <p className="serif m-0 mb-1 text-[26px] leading-[1.25]">{g.take}</p>
                <a className="lnk" href={g.url} target="_blank" rel="noopener">Read the original ↗</a>
              </div></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
