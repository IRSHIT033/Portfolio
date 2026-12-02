"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

// the claim at display size, then two columns under it: how I got here, and what it taught me
const STATEMENT: [text: string, cls: string][][] = [
  [
    ["A generalist by range,", "acc"],
    ["a specialist at", ""],
    ["solving problems.", "serif text-[var(--bone)]"],
  ],
  [
    ["Over the last few years I've followed my curiosity across the layers of engineering: databases and distributed systems, cloud infrastructure, ML inference and blockchain. I enjoy unfamiliar territory, finding the gaps worth solving and building around them.", ""],
  ],
  [
    ["Everything comes at a cost. Every decision is a tradeoff: performance versus complexity, scale versus cost, flexibility versus simplicity.", ""],
    ["There's no perfect architecture,", "acc"],
    ["only deliberate tradeoffs and systems built around", ""],
    ["what matters most.", "serif text-[var(--bone)]"],
  ],
];
// a small label above each paragraph after the first
const LABELS = ["The last few years", "What it taught me"];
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
    <div className="stmt disp t78">
      {PARAS.map((words, k) => (
        <p key={k} className={"m-0 s" + k}>
          {k > 0 && <span className="lbl data">{LABELS[k - 1]}</span>}
          {progress
            ? words.map(({ w, cls }, j) => <Word key={j} p={progress} i={START[k] + j} cls={cls}>{w}</Word>)
            : STATEMENT[k].map(([t, cls], j) => <span key={j} className={cls}>{t} </span>)}
        </p>
      ))}
    </div>
  );
}
