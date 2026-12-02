import { caps } from "@/lib/content";
import { pad } from "@/lib/site";

// One picture per capability, in the same order as `caps`.
const VISUALS = [
  <div key="sql" className="tone-raise flex h-full flex-col justify-center gap-2 p-5">
    <span className="data t56">question</span><span className="data">which chargers idled most last week?</span>
    <span className="data t56 mt-2">sql · validated · 340 ms</span><span className="data acc">SELECT charger_id, sum(idle_min) …</span>
  </div>,
  <div key="quant" className="tone-contrast flex h-full flex-col justify-end gap-3 p-5">
    <div className="flex h-[62%] items-end gap-3">
      <span className="h-full flex-1 bg-current opacity-35" /><span className="h-1/2 flex-1 bg-current opacity-60" /><span className="h-[27%] flex-1 bg-current" />
    </div>
    <div className="data grid grid-cols-3 gap-3 text-[12px]"><span>BF16 · 16 bit</span><span>FP8 · 8 bit</span><span>MXFP4 · ~4.25</span></div>
  </div>,
  <img key="ws" src="/thumbs/dcroxRr8uJc.jpg" alt="" loading="lazy" />,
  <img key="canary" src="/thumbs/0RfZkwm3mTM.jpg" alt="" loading="lazy" />,
];

// Four boxed cells: what I do, what it looks like, and the tools.
export function Capabilities() {
  return (
    <section className="sec pt-[72px] pb-24">
      <div className="wrap">
        <h2 className="disp h2 mb-10">What I do</h2>
        <div className="caps">
          {caps.map((c, i) => (
            <article key={c.title} className="capc">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="disp m-0 text-[clamp(26px,2.6vw,36px)] font-medium tracking-[-0.03em]">{c.title}</h3>
                <span className="data t56">{pad(i + 1)}</span>
              </div>
              <figure className="m-0 flex flex-col gap-2"><div className="vis" aria-hidden="true">{VISUALS[i]}</div><figcaption className="t56 text-[13px]">{c.note}</figcaption></figure>
              <p className="t78 m-0 text-[16px] leading-[1.5]">{c.line}</p>
              <div className="mt-auto flex flex-wrap gap-1.5">{c.tags.map((g) => <span key={g} className="tag">{g}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
