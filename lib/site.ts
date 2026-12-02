// Site-wide switches.

/** Which block of app/palettes.css the site uses: "sage" or "steel". */
export const PALETTE = "sage";

export type RGB = [number, number, number];

/** The colours the canvases draw with, read from the palette tokens in scope at `el`. */
export function readPalette(el: Element): { ground: RGB; ink: RGB; signal: RGB } {
  const style = getComputedStyle(el);
  const hex = (name: string): RGB => {
    const m = /^#([0-9a-f]{6})$/i.exec(style.getPropertyValue(name).trim());
    if (!m) throw new Error(`${name} must be a 6-digit hex colour in app/palettes.css`);
    const n = parseInt(m[1], 16);
    return [n >> 16, (n >> 8) & 255, n & 255];
  };
  return { ground: hex("--ground"), ink: hex("--bone"), signal: hex("--signal") };
}

export const mix = (a: RGB, b: RGB, k: number) => a.map((v, i) => v + (b[i] - v) * k) as RGB;
export const pad = (n: number) => String(n).padStart(2, "0");
export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
export const youtubeUrl = (id: string, short = false) => (short ? "https://www.youtube.com/shorts/" : "https://www.youtube.com/watch?v=") + id;
