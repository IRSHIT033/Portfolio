"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

// two paragraphs: what I've done and where I'm headed, then what it taught me
const STATEMENT: [text: string, cls: string][][] = [
  [
    ["I've spent the last few years making data-heavy systems fast and boring to run.", ""],
    ["Now I'm going deep on how models actually run on hardware,", "acc"],
    ["and writing it all down", ""],
    ["in public.", "serif text-[var(--bone)]"],
  ],
  [
    ["Along the way I learned that every engineering decision is a tradeoff.", ""],
    ["No architecture is the best;", "acc"],
    ["the right one is whatever your system can", ""],
    ["tolerate.", "serif text-[var(--bone)]"],
  ],
];
const PARAS = STATEMENT.map((p) => p.flatMap(([text, cls]) => text.split(" ").map((w) => ({ w, cls }))));
const COUNT = PARAS.flat().length;
const START = PARAS.map((_, i) => PARAS.slice(0, i).flat().length); // index of each paragraph's first word

function Word({ p, i, cls, children }: { p: MotionValue<number>; i: number; cls: string; children: string }) {
  const opacity = useTransform(p, [i / (COUNT + 3), (i + 3) / (COUNT + 3)], [0.16, 1]);
  return <motion.span className={cls} style={{ opacity }}>{children} </motion.span>;
}

/** The "what I'm doing now" statement. Given `progress` (0 to 1) it lights word by word; without it, it is just text. */
export function Statement({ progress }: { progress?: MotionValue<number> }) {
  return (
    <div className="disp t78 flex flex-col gap-[0.7em] text-[clamp(24px,3vw,44px)] font-normal leading-[1.14] tracking-[-0.03em]">
      {PARAS.map((words, k) => (
        <p key={k} className="m-0">
          {progress
            ? words.map(({ w, cls }, j) => <Word key={j} p={progress} i={START[k] + j} cls={cls}>{w}</Word>)
            : STATEMENT[k].map(([t, cls], j) => <span key={j} className={cls}>{t} </span>)}
        </p>
      ))}
    </div>
  );
}
