"use client";

import type { MotionValue } from "motion/react";
import { useEffect, useRef } from "react";

import { readPalette } from "@/lib/site";

const RAMP = " .:-=+*#%@";
const GLITCH = "01<>/{}[]";

type Field = { val: Float32Array; cols: number; rows: number; aspect: number; split: number };

// The two hands from the Creation of Adam, sampled from public/adam.jpg into a grid of brightness values.
let field: Promise<Field> | null = null;
function loadField() {
  return (field ??= new Promise<Field>((resolve, reject) => {
    const img = new Image();
    img.onerror = reject;
    img.onload = () => {
      const X0 = 330, X1 = 640, Y0 = 214, Y1 = 300, SPLIT = 484, COLS = 150, ASPECT = 1.5;
      const W = X1 - X0, H = Y1 - Y0, ROWS = Math.round(COLS / (W / H) / ASPECT);
      const off = document.createElement("canvas"); off.width = W; off.height = H;
      const o = off.getContext("2d")!; o.drawImage(img, X0, Y0, W, H, 0, 0, W, H);
      const px = o.getImageData(0, 0, W, H).data, val = new Float32Array(COLS * ROWS);
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const ax = Math.floor((c * W) / COLS), bx = Math.max(ax + 1, Math.floor(((c + 1) * W) / COLS));
        const ay = Math.floor((r * H) / ROWS), by = Math.max(ay + 1, Math.floor(((r + 1) * H) / ROWS));
        if (X0 + ax > 600 && Y0 + by < 236) continue; // sleeve fragment, top right
        let m = 0, l = 0, n = 0;
        for (let y = ay; y < by; y++) for (let x = ax; x < bx; x++) {
          const i = (y * W + x) * 4, R = px[i], G = px[i + 1], B = px[i + 2];
          m += Math.max(0, Math.min(1, (R - B - 40) / 35)); // skin against the grey sky
          l += (0.3 * R + 0.59 * G + 0.11 * B) / 255; n++;
        }
        val[r * COLS + c] = (m / n) * (0.3 + (0.7 * l) / n) * Math.max(0, Math.min(1, c / 14, (COLS - 1 - c) / 14));
      }
      resolve({ val, cols: COLS, rows: ROWS, aspect: ASPECT, split: Math.round(((SPLIT - X0) / W) * COLS) });
    };
    img.src = "/adam.jpg";
  }));
}

/**
 * Two ASCII hands that close as `progress` goes from 0 to 1 and glow when they touch.
 * The left hand takes the text colour and the right the accent, from the palette in scope.
 */
export function Hands({ progress, onTouch }: { progress: MotionValue<number>; onTouch: (touching: boolean) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let stop = () => {}, dead = false;
    loadField().then((F) => {
      if (dead) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pal = readPalette(cv), ink = pal.ink.join(","), signal = pal.signal.join(",");
      let cw = 0, ch = 0, dpr = 1, visible = true, raf = 0, eased = 0, was = false, since = 0;
      const draw = (now: number) => {
        raf = 0;
        if (!visible) return;
        // the page can end before the section finishes crossing the screen, so the bottom of the page also counts as arrived
        const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
        const target = rm || atEnd ? 1 : progress.get();
        eased = rm ? 1 : eased + (target - eased) * 0.08;
        const touching = eased > 0.985;
        if (touching !== was) { was = touching; since = now; onTouch(touching); }
        const shift = Math.round(24 * (1 - eased));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
        if (touching) {
          const gx = F.split * cw, gy = F.rows * ch * 0.5, k = Math.min(1, (now - since) / 500), pulse = rm ? 1 : 0.7 + 0.3 * Math.sin(now / 150);
          const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, ch * 11);
          g.addColorStop(0, `rgba(${signal},${0.55 * k * pulse})`); g.addColorStop(1, `rgba(${signal},0)`);
          ctx.fillStyle = g; ctx.fillRect(gx - ch * 12, gy - ch * 12, ch * 24, ch * 24);
        }
        ctx.font = `500 ${(ch * 0.92).toFixed(1)}px ${getComputedStyle(cv).fontFamily}`; ctx.textBaseline = "top";
        for (let r = 0; r < F.rows; r++) for (let c = 0; c < F.cols; c++) {
          const left = c < F.split, sc = left ? c + shift : c - shift;
          if ((left ? sc >= F.split : sc < F.split) || sc < 0 || sc >= F.cols) continue;
          const v = F.val[r * F.cols + sc];
          if (v < 0.08) continue;
          let chr = RAMP[Math.min(9, Math.floor(v * 10))];
          if (!rm && Math.abs(c - F.split) < 8 && Math.random() < (touching ? 0.35 : 0.1)) chr = GLITCH[(Math.random() * GLITCH.length) | 0];
          ctx.fillStyle = `rgba(${left ? ink : signal},${0.45 + 0.55 * v})`;
          ctx.fillText(chr, c * cw, r * ch);
        }
        if (!rm) raf = requestAnimationFrame(draw);
      };
      const size = () => {
        dpr = Math.min(2, window.devicePixelRatio || 1); cw = cv.clientWidth / F.cols; ch = cw * F.aspect;
        cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(ch * F.rows * dpr); cv.style.height = ch * F.rows + "px";
        if (!raf) raf = requestAnimationFrame(draw);
      };
      size();
      const ro = new ResizeObserver(size); ro.observe(cv);
      const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(draw); });
      io.observe(cv);
      document.fonts.ready.then(() => { if (!dead && !raf) raf = requestAnimationFrame(draw); });
      stop = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
    }).catch((e) => console.error("hands", e));
    return () => { dead = true; stop(); };
  }, [progress, onTouch]);
  return <canvas ref={ref} className="data" aria-hidden="true" />;
}
