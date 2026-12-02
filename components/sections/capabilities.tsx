"use client";

import { useState } from "react";

import { caps } from "@/lib/content";

export function Capabilities() {
  const [on, setOn] = useState(0);
  const show = (i: number) => (i === on ? "show" : "");
  return (
    <section className="sec pt-[72px] pb-24">
      <div className="wrap"><h2 className="disp h2 mb-6">What I do</h2></div>
      <div className="wrap split">
        <div className="min-w-0 flex-auto self-stretch" style={{ borderTop: "1px solid var(--line)" }}>
          {caps.map((c, i) => (
            <div key={c.title} className={"cap" + (i === on ? " on" : "")} onPointerEnter={() => setOn(i)}>
              <button className="disp" onClick={() => setOn(i)} aria-expanded={i === on}><span className="t">{c.title}</span></button>
              <div className="more"><div>
                <div className="flex max-w-[680px] flex-col gap-3.5 pb-[22px]">
                  <p className="t78 m-0 text-[17px]">{c.line}</p>
                  <div className="flex flex-wrap gap-1.5">{c.tags.map((g) => <span key={g} className="tag">{g}</span>)}</div>
                </div>
              </div></div>
            </div>
          ))}
        </div>
        {/* the preview slides down to sit beside whichever row is open */}
        <div className="capprev" style={{ transform: `translateY(calc(${on} * var(--rh)))` }}>
          <div className="prev" aria-hidden="true">
            <div className={`${show(0)} tone-raise flex flex-col justify-center gap-2.5 p-[26px]`}>
              <span className="data t56">question</span><span className="data">which chargers idled most last week?</span>
              <span className="data t56 mt-2.5">sql · validated · 340 ms</span><span className="data acc">SELECT charger_id, sum(idle_min) …</span>
            </div>
            <div className={`${show(1)} tone-contrast flex flex-col justify-end gap-3.5 p-[26px]`}>
              <div className="flex h-[170px] items-end gap-3">
                <span className="h-full flex-1 bg-current opacity-35" /><span className="h-1/2 flex-1 bg-current opacity-60" /><span className="h-[27%] flex-1 bg-current" />
              </div>
              <div className="data grid grid-cols-3 gap-3"><span>BF16 · 16 bit</span><span>FP8 · 8 bit</span><span>MXFP4 · ~4.25</span></div>
            </div>
            <div className={show(2)}><img src="/thumbs/dcroxRr8uJc.jpg" alt="" /></div>
            <div className={show(3)}><img src="/thumbs/0RfZkwm3mTM.jpg" alt="" /></div>
          </div>
          <span className="t56 text-sm">{caps[on].note}</span>
        </div>
      </div>
    </section>
  );
}
