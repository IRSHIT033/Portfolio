import { pad } from "@/lib/site";

const Arrow = ({ d }: { d: string }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
);

/** "03 / 07" with previous and next buttons. `noun` names the thing for screen readers. */
export function Stepper({ index, count, onGo, noun }: { index: number; count: number; onGo: (i: number) => void; noun: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="data t78 mr-2 whitespace-nowrap text-[15px] max-sm:hidden">{pad(index + 1)} / {pad(count)}</span>
      <button className="ico" onClick={() => onGo(index - 1)} aria-label={`Previous ${noun}`}><Arrow d="M14 8H2M7 3L2 8l5 5" /></button>
      <button className="ico" onClick={() => onGo(index + 1)} aria-label={`Next ${noun}`}><Arrow d="M2 8h12M9 3l5 5-5 5" /></button>
    </div>
  );
}

/** Left and right arrow keys step a carousel. */
export const arrowKeys = (index: number, onGo: (i: number) => void) => (e: React.KeyboardEvent) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  e.preventDefault();
  onGo(index + (e.key === "ArrowRight" ? 1 : -1));
};
