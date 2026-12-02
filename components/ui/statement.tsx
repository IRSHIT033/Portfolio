"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

const STATEMENT: [text: string, cls: string][] = [
  ["I've spent the last few years making data-heavy systems fast and boring to run.", ""],
  ["Now I'm going deep on how models actually run on hardware,", "acc"],
  ["and writing it all down", ""],
  ["in public.", "serif text-[var(--bone)]"],
];
const WORDS = STATEMENT.flatMap(([text, cls]) => text.split(" ").map((w) => ({ w, cls })));

function Word({ p, i, cls, children }: { p: MotionValue<number>; i: number; cls: string; children: string }) {
  const opacity = useTransform(p, [i / (WORDS.length + 3), (i + 3) / (WORDS.length + 3)], [0.16, 1]);
  return <motion.span className={cls} style={{ opacity }}>{children} </motion.span>;
}

/** The "what I'm doing now" statement. Given `progress` (0 to 1) it lights word by word; without it, it is just text. */
export function Statement({ progress }: { progress?: MotionValue<number> }) {
  return (
    <p className="disp t78 m-0 text-[clamp(30px,3.5vw,50px)] font-normal leading-[1.14] tracking-[-0.03em]">
      {progress
        ? WORDS.map(({ w, cls }, i) => <Word key={i} p={progress} i={i} cls={cls}>{w}</Word>)
        : STATEMENT.map(([t, cls], i) => <span key={i} className={cls}>{t} </span>)}
    </p>
  );
}
