// Shared look for every social template (posts, stories, covers): fonts, grain, layered text, logo helpers,
// and the HTML → PNG renderer. Used by build-social.mjs and build-instagram.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { ROOT, C, symbolMarkup, horizontalBody, stackedBody } from './logo-core.mjs';

// ---------------- shared styles ----------------
const fontURL = (pkg, file) => pathToFileURL(path.join(ROOT, 'node_modules/@fontsource', pkg, 'files', file)).href;
const ff = (fam, pkg, w) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url('${fontURL(pkg, `${pkg}-latin-${w}-normal.woff2`)}') format('woff2')}`;
export const FONTS = [
  ...[500, 700, 800].map(w => ff('Bricolage', 'bricolage-grotesque', w)),
  ...[400, 500, 600].map(w => ff('Inter', 'inter', w)),
  ...[500, 700].map(w => ff('Mono', 'jetbrains-mono', w)),
].join('\n');

export const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

export const BASE = `${FONTS}
:root{--floresta:${C.floresta};--papel:${C.papel};--broto:${C.broto};--folha:${C.folha};--solar:${C.solar};--sol:${C.sol};--agua:${C.agua};--nevoa:${C.nevoa}}
*{box-sizing:border-box;margin:0;padding:0}
html,body{overflow:hidden}
body{font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision}
.frame{position:relative;width:100vw;height:100vh;overflow:hidden;display:flex;flex-direction:column}
.dark{background:var(--floresta);color:var(--papel)}
.light{background:var(--papel);color:var(--floresta)}
.grain::after{content:'';position:absolute;inset:0;background-image:${NOISE};opacity:.22;mix-blend-mode:overlay;pointer-events:none}
.light.grain::after{mix-blend-mode:multiply;opacity:.12}
.display{font-family:Bricolage;font-weight:800;letter-spacing:-.035em;line-height:.94}
.mono{font-family:Mono;font-weight:500;text-transform:uppercase;letter-spacing:.12em}
/* text printed in layers: color ramp + layer gaps */
.layers{background:linear-gradient(to top,var(--solar),var(--sol) 40%,var(--broto) 85%);-webkit-background-clip:text;background-clip:text;color:transparent;
  -webkit-mask-image:repeating-linear-gradient(to bottom,#000 0 var(--lp,9px),transparent var(--lp,9px) calc(var(--lp,9px) + var(--lg,3px)));padding-bottom:.08em}
.light .layers{background-image:linear-gradient(to top,var(--solar) 10%,#E39A1C 45%,var(--folha) 85%)}
.lines{position:absolute;pointer-events:none;background:repeating-linear-gradient(to bottom,currentColor 0 var(--lp,10px),transparent var(--lp,10px) calc(var(--lp,10px) + var(--lg,6px)))}
svg{display:block}`;

export const sym = (color = 'ramp-dark', size = 'full') => `<svg viewBox="0 0 120 120">${symbolMarkup({ color, size, idPrefix: 's' + Math.random().toString(36).slice(2, 7) }).markup}</svg>`;
export const lockH = (dark = true) => { const l = horizontalBody({ symColor: dark ? 'ramp-dark' : 'ramp-light', wordColor: dark ? C.papel : C.floresta, idPrefix: 'h' + Math.random().toString(36).slice(2, 7) }); return `<svg viewBox="0 0 ${l.w} ${l.h}">${l.body}</svg>`; };
export const lockS = (dark = true) => { const l = stackedBody({ symColor: dark ? 'ramp-dark' : 'ramp-light', wordColor: dark ? C.papel : C.floresta, idPrefix: 'k' + Math.random().toString(36).slice(2, 7) }); return `<svg viewBox="0 0 ${l.w} ${l.h}">${l.body}</svg>`; };
export const page = (w, h, css, body) => ({ w, h, html: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${BASE}\n${css}</style></head><body style="width:${w}px;height:${h}px">${body}</body></html>` });


// Render templates { name: { w, h, html } } to PNG; HTML sources are kept next to them for live tweaking.
// scale > 1 supersamples: renders at scale× and downsizes (Lanczos) to the exact size, for cleaner edges on thin layers.
export async function render(T, { out, src, only = '', transparent = [], scale = 1 }) {
  fs.mkdirSync(src, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--allow-file-access-from-files', '--hide-scrollbars'],
  });
  const pg = await browser.newPage();
  for (const [name, t] of Object.entries(T)) {
    if (only && !name.includes(only)) continue;
    const file = path.join(src, `${name.replace(/\//g, '__')}.html`);
    fs.writeFileSync(file, t.html);
    const target = path.join(out, `${name}.png`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    await pg.setViewport({ width: t.w, height: t.h, deviceScaleFactor: scale });
    await pg.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    const shot = await pg.screenshot({ omitBackground: transparent.includes(name) });
    await (scale === 1 ? sharp(shot) : sharp(shot).resize(t.w, t.h, { kernel: 'lanczos3' }))
      .png({ compressionLevel: 9, adaptiveFiltering: true, palette: false }).toFile(target);
    console.log('✓', name, `${t.w}×${t.h}`);
  }
  await browser.close();
}
