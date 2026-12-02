"use client";

import { useEffect, useRef } from "react";

import { mix, readPalette, type RGB } from "@/lib/site";

// The oni mask: a 42,000-point cloud (public/cloud.bin) redrawn as ASCII every frame,
// circled by two rings of katakana. It sways on its own and turns to follow the pointer.

const RAMP = " .:-=+*#%@";
const KANA = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンブグズッゥプペー・  ";
// shortcut: assumes the system has a Japanese font (Windows, macOS, Android, iOS do); add a web font if the rings ever show boxes
const PHRASE = "エブリシング・カムズ・アット・ア・プライス・トゥ・ペイ・";
const RINGS = [
  { radius: 1.12, y: -0.22, tilt: 0.22, speed: 13e-5, seed: 0 },
  { radius: 1.18, y: 0.22, tilt: 0.3, speed: -1e-4, seed: 91711 },
];
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

type Cloud = { n: number; x: Float32Array; y: Float32Array; z: Float32Array; nx: Float32Array; ny: Float32Array; nz: Float32Array; tone: Float32Array; cover: Float32Array };

let cloud: Promise<Cloud> | null = null;
function loadCloud() {
  return (cloud ??= fetch("/cloud.bin").then((r) => r.arrayBuffer()).then((buf) => {
    const dv = new DataView(buf);
    if (dv.getUint32(0, false) !== 0x41434c31) throw new Error("cloud: bad magic");
    const n = dv.getUint32(4, true);
    if (buf.byteLength < 8 + 11 * n) throw new Error("cloud: truncated");
    const xyz = new Int16Array(buf, 8, 3 * n), nrm = new Int8Array(buf, 8 + 6 * n, 3 * n), tn = new Uint8Array(buf, 8 + 9 * n, n), cov = new Uint8Array(buf, 8 + 10 * n, n);
    const f = () => new Float32Array(n);
    const p: Cloud = { n, x: f(), y: f(), z: f(), nx: f(), ny: f(), nz: f(), tone: f(), cover: f() };
    for (let i = 0; i < n; i++) {
      p.x[i] = xyz[3 * i] / 65534; p.y[i] = xyz[3 * i + 1] / 65534; p.z[i] = xyz[3 * i + 2] / 65534;
      p.nx[i] = nrm[3 * i] / 127; p.ny[i] = nrm[3 * i + 1] / 127; p.nz[i] = nrm[3 * i + 2] / 127;
      p.tone[i] = tn[i] / 255; p.cover[i] = cov[i] / 255;
    }
    return p;
  }));
}

const hash = (a: number, b: number) => { const n = (0x165667b1 * a + 0x27d4eb2f * b) >>> 0; return ((Math.imul(n ^ (n >>> 13), 0x4bf19f61) >>> 0) >>> 8) / 0x1000000; };

function start(cv: HTMLCanvasElement, p: Cloud) {
  const g = cv.getContext("2d");
  if (!g) return () => {};
  const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOP = RAMP.length - 1;
  const lv = [-0.5, -0.62, -0.6], ll = Math.hypot(lv[0], lv[1], lv[2]), lx = lv[0] / ll, ly = lv[1] / ll, lz = lv[2] / ll;
  const kIdx = PHRASE.split("").map((ch) => Math.max(0, KANA.indexOf(ch)));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = (cv.width = Math.round((cv.offsetWidth || 1248) * dpr)), Ht = (cv.height = Math.round((cv.offsetHeight || 560) * dpr));
  const V = 0.93 * Math.min(W, Ht), J = Math.max(2, Math.round(V / 124)), K = Math.max(2, Math.round((V / 124) * 1.8)), Z = Math.max(4, Math.round(4.4 * J));

  // glyph atlases: one column per character, 14 rows of brightness
  const sheet = (n: number, cw: number, ch: number, paint: (x: CanvasRenderingContext2D) => void) => {
    const c = document.createElement("canvas"); c.width = cw * n; c.height = ch * 14;
    const x = c.getContext("2d")!; x.textAlign = "center"; x.textBaseline = "middle"; paint(x); return c;
  };
  // dim glyphs sink into the page ground, strong ones reach the text colour, so the mask reads on any palette
  const { ground, ink, signal } = readPalette(cv);
  const rgb = (c: RGB, t: number) => "rgb(" + (t <= 1 ? mix(ground, c, t) : mix(c, ink, Math.min(1, (t - 1) / 0.55))).map((v) => v | 0).join(",") + ")";
  const stops: [number, RGB][] = [[0, signal], [0.3, mix(signal, ink, 0.3)], [0.62, mix(signal, ink, 0.6)], [1, ink]];
  const tone = (v: number) => {
    let a = stops[0], b = stops[3];
    for (let i = 0; i < 3; i++) if (v >= stops[i][0] && v <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
    const k = (v - a[0]) / (b[0] - a[0] || 1);
    return mix(a[1], b[1], k);
  };
  const faceSheet = sheet(RAMP.length, J, K, (x) => {
    x.font = "700 " + Math.max(4, J / 0.6) + "px " + MONO;
    for (let r = 0; r < 14; r++) for (let i = 1; i < RAMP.length; i++) { x.fillStyle = rgb(tone((i + 0.5) / RAMP.length), 0.85 + (0.7 * r) / 13); x.fillText(RAMP[i], i * J + J / 2, r * K + K / 2); }
  });
  const ringSheet = sheet(KANA.length, Z, Z, (x) => {
    x.font = Math.round(Z * 0.86) + 'px "Yu Gothic", "Hiragino Sans", "Noto Sans JP", Meiryo, ' + MONO;
    for (let r = 0; r < 14; r++) { x.fillStyle = rgb(signal, 0.1 + (1.16 * r) / 13); for (let i = 0; i < KANA.length; i++) x.fillText(KANA[i], i * Z + Z / 2, r * Z + Z / 2); }
  });

  // shrink the rings until both fit the canvas
  const hw = W / 2 / V, hh = Ht / 2 / V, wide = (hw * (1 + 1.2 * Math.min(1, Math.max(0, hh / hw - 1)))) / 1.3;
  let fit = 1;
  for (const r of RINGS) fit = Math.min(fit, wide / r.radius, (hh / 1.3 - Math.abs(r.y) * Math.cos(r.tilt)) / (r.radius * Math.sin(r.tilt)));
  fit = Math.max(0.1, fit);
  const per = RINGS.map((r) => Math.max(1, Math.round((2 * Math.PI * r.radius * fit) / ((1.15 * Z) / V) / kIdx.length)) * kIdx.length);
  const cols = Math.ceil(W / J) + 1, rows = Math.ceil(Ht / K) + 1, cell = new Int32Array(cols * rows), depth = new Float32Array(cols * rows), lit = new Float32Array(p.n);
  let yaw = 0, pitch = 0, tx = 0, ty = 0, over = false, raf = 0, visible = true;

  const move = (e: PointerEvent) => {
    const b = cv.getBoundingClientRect(), nx = (e.clientX - b.left) / b.width, ny = (e.clientY - b.top) / b.height;
    over = nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1;
    if (over) { tx = -(nx - 0.5); ty = (ny - 0.5) * 0.56; }
  };
  const ring = (t: number, cy: number, sy: number, cp: number, sp: number, front: boolean) => RINGS.forEach((r, ri) => {
    const ct = Math.cos(r.tilt), st = Math.sin(r.tilt), rad = r.radius * fit, n = per[ri];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + t * r.speed, x0 = Math.cos(a) * rad, d = Math.sin(a) * rad, y0 = r.y * ct - d * st, z0 = r.y * st + d * ct;
      const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy, y2 = y0 * cp - z1 * sp, z2 = y0 * sp + z1 * cp;
      if ((z2 <= 0) !== front) continue;
      const k = 1 / (1 + 0.44 * z2), id = r.seed + i, w = (t / 110 + 9 * hash(id, 7)) | 0;
      const ch = hash(id, w) < 0.07 ? (hash(id, w + 1) * KANA.length) | 0 : kIdx[i % kIdx.length];
      const sh = Math.min(13, (14 * (0.04 + 0.96 * Math.min(1, Math.max(0, (k - 0.86) / 0.3)))) | 0);
      g.drawImage(ringSheet, ch * Z, sh * Z, Z, Z, Math.round(W / 2 + x1 * k * V - Z / 2), Math.round(Ht / 2 + y2 * k * V - Z / 2), Z, Z);
    }
  });
  const frame = (t: number) => {
    raf = 0;
    if (rm) t = 0; else if (!over) { tx = 0.3 * Math.sin(t * 2.4e-4); ty = 0.045 * Math.cos(t * 1.8e-4); }
    yaw += (tx - yaw) * 0.045; pitch += (ty - pitch) * 0.045;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    cell.fill(-1);
    for (let i = 0; i < p.n; i++) {
      const nx = p.nx[i], ny = p.ny[i], nz = p.nz[i], a = nx * cy + nz * sy, b0 = -nx * sy + nz * cy, c = ny * cp - b0 * sp, hd = ny * sp + b0 * cp;
      if (hd > 0.05) continue; // facing away
      const x1 = p.x[i] * cy + p.z[i] * sy, z1 = -p.x[i] * sy + p.z[i] * cy, y2 = p.y[i] * cp - z1 * sp, z2 = p.y[i] * sp + z1 * cp, k = 1 / (1 + 0.44 * z2);
      const gx = Math.floor((W / 2 + x1 * k * V) / J), gy = Math.floor((Ht / 2 + y2 * k * V) / K);
      if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
      const q = gy * cols + gx;
      if (cell[q] >= 0 && depth[q] <= z2) continue;
      cell[q] = i; depth[q] = z2;
      const dot = a * lx + c * ly + hd * lz, rim = 1 - Math.abs(hd), near = Math.min(1, Math.max(0, (k - 0.87) / 0.3));
      lit[i] = (0.2 + 0.82 * Math.max(0, dot) + 0.34 * rim * rim * rim) * p.tone[i] * (0.66 + 0.68 * near) * (0.55 + 0.45 * p.cover[i]);
    }
    g.clearRect(0, 0, W, Ht);
    ring(t, cy, sy, cp, sp, false);
    for (let q = 0; q < cell.length; q++) {
      const i = cell[q]; if (i < 0) continue;
      const v = lit[i], ch = Math.min(TOP, Math.max(0, (v * RAMP.length) | 0)); if (!ch) continue;
      g.drawImage(faceSheet, ch * J, Math.min(13, Math.max(0, (13 * v) | 0)) * K, J, K, (q % cols) * J, ((q / cols) | 0) * K, J, K);
    }
    ring(t, cy, sy, cp, sp, true);
    if (!rm && visible) raf = requestAnimationFrame(frame);
  };
  // stop drawing once the hero has scrolled away
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible && !raf && !rm) raf = requestAnimationFrame(frame); });
  io.observe(cv);
  window.addEventListener("pointermove", move, { passive: true });
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("pointermove", move); };
}

export function Oni() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let stop = () => {}, dead = false, timer = 0, w = cv.offsetWidth, h = cv.offsetHeight, ro: ResizeObserver | undefined;
    loadCloud().then((p) => {
      if (dead) return;
      stop = start(cv, p);
      // the grid is sized once per start, so rebuild when the canvas box changes
      ro = new ResizeObserver(() => {
        if (cv.offsetWidth === w && cv.offsetHeight === h) return;
        w = cv.offsetWidth; h = cv.offsetHeight;
        clearTimeout(timer);
        timer = window.setTimeout(() => { stop(); stop = start(cv, p); }, 150);
      });
      ro.observe(cv);
    }).catch((e) => console.error("oni", e));
    return () => { dead = true; clearTimeout(timer); ro?.disconnect(); stop(); };
  }, []);
  return <canvas ref={ref} role="img" aria-label="An oni mask drawn in ASCII characters, circled by two rings of katakana. It turns to follow the pointer." />;
}
