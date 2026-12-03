// Rebrotar logo core — "Broto em Camadas" (Layered Sprout)
// A sprout silhouette cut by thin horizontal gaps: the layer lines of a 3D print.
// Bottom layers = recycled plastic (solar/sol), top layers = plant (green).
// Everything brand-related (files, social kit, videos, the site) draws from here.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..', '..');

// ---------- palette ----------
export const C = {
  floresta: '#0F2E28',
  papel: '#F4EEDF',
  broto: '#C3E14B',
  folha: '#3E9B4F', // leaf green that holds contrast on paper
  solar: '#FF6A3D',
  sol: '#FFB938',
  agua: '#3EA6B4',
  nevoa: '#DCE8D6',
  white: '#FFFFFF',
};

export const RAMP_LIGHT = [[0, C.solar], [0.28, C.sol], [0.55, '#8CC63F'], [1, C.folha]];
export const RAMP_DARK = [[0, C.solar], [0.28, C.sol], [0.6, C.broto], [1, C.broto]];

function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgb2hex(c) { return '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); }
export function ramp(stops, t) {
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, c0] = stops[i], [t1, c1] = stops[i + 1];
    if (t >= t0 && t <= t1) {
      const k = (t - t0) / (t1 - t0), a = hex2rgb(c0), b = hex2rgb(c1);
      return rgb2hex(a.map((v, j) => v + (b[j] - v) * k));
    }
  }
  return stops[stops.length - 1][1];
}
function colorAt(color, t) {
  if (color === 'ramp-light') return ramp(RAMP_LIGHT, t);
  if (color === 'ramp-dark') return ramp(RAMP_DARK, t);
  return color;
}

// ---------- geometry (viewBox 0..120) ----------
function leaf(base, tip, width, bend, fullness = 0.85, steps = 80) {
  const dx = tip[0] - base[0], dy = tip[1] - base[1];
  const L = Math.hypot(dx, dy), d = [dx / L, dy / L], n = [-d[1], d[0]];
  const top = [], bot = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const h = (width / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, fullness)), 0.9); // fuller near base
    const b = bend * Math.sin(Math.PI * t); // curved midrib
    const cx = base[0] + d[0] * L * t + n[0] * b, cy = base[1] + d[1] * L * t + n[1] * b;
    top.push([cx + n[0] * h, cy + n[1] * h]);
    bot.push([cx - n[0] * h, cy - n[1] * h]);
  }
  return [...top, ...bot.reverse()];
}

// a tube along a quadratic bezier, tapering from w0 to w1
function tube(p0, p1, p2, w0, w1, steps = 40) {
  const L = [], R = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
    const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
    const dx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, w = (w0 + (w1 - w0) * t) / 2;
    L.push([x + nx * w, y + ny * w]); R.push([x - nx * w, y - ny * w]);
  }
  return [...L, ...R.reverse()];
}

export const SHAPE = {
  stem: [[62, 108], [55, 86], [59, 60]],
  left: { base: [58, 66], tip: [12, 34], w: 25, bend: 4 },
  right: { base: [60, 60], tip: [96, 12], w: 23, bend: -5 },
};

const toD = (poly) => 'M' + poly.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L') + 'Z';

export function silhouetteD() {
  const { stem, left, right } = SHAPE;
  return [
    tube(stem[0], stem[1], stem[2], 9, 7),
    leaf(left.base, left.tip, left.w, left.bend, 0.75),
    leaf(right.base, right.tip, right.w, right.bend, 0.75),
  ].map(toD);
}

function bboxOf(dList) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const d of dList) for (const m of d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)) {
    const x = +m[1], y = +m[2];
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}
const BBOX = bboxOf(silhouetteD());

// ---------- the layered fill (shared by the logo and the icon set) ----------
export const SIZES = {
  full: { pitch: 6, gap: 1.7 },
  small: { pitch: 11, gap: 2.6 },
  solid: { pitch: 400, gap: 0 },
};

let seq = 0;
/**
 * Fill any set of paths (0..120 box) with horizontal print layers.
 * Returns { markup, layers }. With animate, each layer <rect> gets class `${idPrefix}-l` and --i (0 = bottom).
 */
export function layered(dList, { size = 'full', color = 'ramp-light', animate = false, idPrefix = 'rb', bottom = 108, center = true, extra = '' } = {}) {
  const { pitch, gap } = SIZES[size];
  const id = `${idPrefix}-clip-${seq++}`;
  const clip = `<clipPath id="${id}">${dList.map(d => `<path d="${d}"/>`).join('')}${extra}</clipPath>`;
  const bands = [];
  for (let y = bottom; y > 2; y -= pitch) bands.push(y);
  const n = bands.length;
  let rects = '';
  bands.forEach((yb, i) => {
    const t = n === 1 ? 0.6 : i / (n - 1);
    const h = Math.min(pitch - gap, yb);
    const cls = animate ? ` class="${idPrefix}-l" style="--i:${i}"` : '';
    rects += `<rect${cls} x="0" y="${(yb - h).toFixed(2)}" width="120" height="${h.toFixed(2)}" fill="${colorAt(color, t)}"/>`;
  });
  const bb = center ? bboxOf(dList) : { cx: 60, cy: 60 };
  const tr = `translate(${(60 - bb.cx).toFixed(2)} ${(60 - bb.cy).toFixed(2)})`;
  return { markup: `<defs>${clip}</defs><g transform="${tr}"><g clip-path="url(#${id})">${rects}</g></g>`, layers: n };
}

export function symbolMarkup(opts = {}) {
  return layered(silhouetteD(), opts);
}

/**
 * Symbol where every print layer is its own group (class `${idPrefix}-b`, --i = index from bottom),
 * so CSS can pull the layers apart ("exploded view"). Clip moves with each layer.
 */
export function explodedMarkup({ color = 'ramp-dark', idPrefix = 'ex' } = {}) {
  const dList = silhouetteD();
  const { pitch, gap } = SIZES.full;
  const bb = bboxOf(dList);
  const id = `${idPrefix}-clip`;
  const bands = [];
  for (let y = 108; y > 2; y -= pitch) bands.push(y);
  const n = bands.length, h = pitch - gap;
  let out = '';
  bands.forEach((yb, i) => {
    if (yb - h > bb.y1 || yb < bb.y0) return;
    out += `<g class="${idPrefix}-b" style="--i:${i}"><g clip-path="url(#${id})"><rect x="0" y="${(yb - h).toFixed(2)}" width="120" height="${h.toFixed(2)}" fill="${colorAt(color, n === 1 ? 0.6 : i / (n - 1))}"/></g></g>`;
  });
  return { markup: `<defs><clipPath id="${id}">${dList.map(d => `<path d="${d}"/>`).join('')}</clipPath></defs><g transform="translate(${(60 - bb.cx).toFixed(2)} ${(60 - bb.cy).toFixed(2)})">${out}</g>`, layers: n };
}

// ---------- wordmark (Bricolage Grotesque Bold, outlined) ----------
const fontFile = path.join(ROOT, 'node_modules/@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff');
const font = opentype.parse(fs.readFileSync(fontFile).buffer.slice(0));

export function wordmarkPath(text, x, baseline, size, tracking = -0.035) {
  const scale = size / font.unitsPerEm;
  let cx = x, d = '';
  const glyphs = [...text].map(ch => font.charToGlyph(ch));
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, baseline, size).toPathData(2);
    let adv = g.advanceWidth * scale;
    if (i < glyphs.length - 1) adv += font.getKerningValue(g, glyphs[i + 1]) * scale;
    cx += adv + tracking * size;
  });
  return { d, width: cx - x - tracking * size };
}

// ---------- assembled marks ----------
export function svg(w, h, body, { vb = `0 0 ${w} ${h}`, title = 'Rebrotar' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
}

/** Horizontal lockup body. Returns { body, w, h, layers }. */
export function horizontalBody({ symColor = 'ramp-light', wordColor = C.floresta, animate = false, idPrefix = 'rb' } = {}) {
  const s = symbolMarkup({ color: symColor, animate, idPrefix });
  const wm = wordmarkPath('rebrotar', 128, 84, 64);
  const w = Math.ceil(128 + wm.width + 6), h = 120;
  return { body: `<g class="${idPrefix}-sym">${s.markup}</g><path class="${idPrefix}-wm" d="${wm.d}" fill="${wordColor}"/>`, w, h, layers: s.layers };
}

/** Stacked lockup body. */
export function stackedBody({ symColor = 'ramp-light', wordColor = C.floresta, animate = false, idPrefix = 'rb' } = {}) {
  const s = symbolMarkup({ color: symColor, animate, idPrefix });
  const size = 46, probe = wordmarkPath('rebrotar', 0, 0, size);
  const w = Math.ceil(Math.max(probe.width, 120) + 16), h = 180;
  const wm = wordmarkPath('rebrotar', (w - probe.width) / 2, 166, size);
  return { body: `<g transform="translate(${(w - 120) / 2} 0)"><g class="${idPrefix}-sym">${s.markup}</g></g><path class="${idPrefix}-wm" d="${wm.d}" fill="${wordColor}"/>`, w, h, layers: s.layers };
}

/** CSS for the "print" animation (layers sweep in bottom-up, alternating like a toolpath). */
export function printCSS({ idPrefix = 'rb', layers, start = 0.25, step = 0.075 } = {}) {
  const p = idPrefix;
  return `
.${p}-l{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(0);animation:${p}-print .32s cubic-bezier(.65,0,.25,1) forwards;animation-delay:calc(${start}s + var(--i)*${step * 1000}ms)}
.${p}-l:nth-child(even){transform-origin:100% 50%}
@keyframes ${p}-print{to{transform:scaleX(1)}}
.${p}-sym{transform-box:fill-box;transform-origin:50% 100%;animation:${p}-grow .9s cubic-bezier(.34,1.56,.64,1) both;animation-delay:${(start + layers * step).toFixed(3)}s}
@keyframes ${p}-grow{0%{transform:scale(1)}40%{transform:scale(1.04,.97)}100%{transform:scale(1)}}
.${p}-wm{opacity:0;transform:translateX(-12px);animation:${p}-in .7s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:${(start + 0.2 + layers * step).toFixed(3)}s}
@keyframes ${p}-in{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.${p}-l,.${p}-sym,.${p}-wm{animation:none;transform:none;opacity:1}}`;
}
