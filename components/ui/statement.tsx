"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

// two paragraphs: how I've grown, then what it keeps teaching me
const STATEMENT: [text: string, cls: string][][] = [
  [
    ["I've spent the last few years learning whatever the problem in front of me needed: databases, infrastructure, and now how models run on hardware.", ""],
    ["A generalist by range,", "acc"],
    ["a specialist at", ""],
    ["solving problems.", "serif text-[var(--bone)]"],
  ],
  [
    ["Every engineering decision is a tradeoff.", ""],
    ["There's no best architecture,", "acc"],
    ["only the one your system can", ""],
    ["live with.", "serif text-[var(--bone)]"],
  ],
];
// a small label above each paragraph after the first
const LABELS = ["What it taught me"];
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
