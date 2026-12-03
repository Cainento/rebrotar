// Writes every logo variant as SVG to brand/logo + the animated preview page.
// Run: node brand/scripts/build-logo.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, C, svg, symbolMarkup, horizontalBody, stackedBody, printCSS } from './logo-core.mjs';

const OUT = path.join(ROOT, 'brand', 'logo');
fs.mkdirSync(OUT, { recursive: true });
const sym = (opts) => symbolMarkup(opts).markup;
const files = {};

// symbols
files['rebrotar-symbol.svg'] = svg(120, 120, sym({ color: 'ramp-light' }));
files['rebrotar-symbol-dark.svg'] = svg(120, 120, sym({ color: 'ramp-dark' }));
files['rebrotar-symbol-floresta.svg'] = svg(120, 120, sym({ color: C.floresta }));
files['rebrotar-symbol-white.svg'] = svg(120, 120, sym({ color: C.white }));
files['rebrotar-symbol-small.svg'] = svg(120, 120, sym({ size: 'small', color: 'ramp-light' }));
files['rebrotar-symbol-small-dark.svg'] = svg(120, 120, sym({ size: 'small', color: 'ramp-dark' }));

// lockups
const lock = (fn, o) => { const l = fn(o); return svg(l.w, l.h, l.body); };
files['rebrotar-horizontal.svg'] = lock(horizontalBody, { symColor: 'ramp-light', wordColor: C.floresta });
files['rebrotar-horizontal-dark.svg'] = lock(horizontalBody, { symColor: 'ramp-dark', wordColor: C.papel });
files['rebrotar-horizontal-floresta.svg'] = lock(horizontalBody, { symColor: C.floresta, wordColor: C.floresta });
files['rebrotar-horizontal-white.svg'] = lock(horizontalBody, { symColor: C.white, wordColor: C.white });
files['rebrotar-stacked.svg'] = lock(stackedBody, { symColor: 'ramp-light', wordColor: C.floresta });
files['rebrotar-stacked-dark.svg'] = lock(stackedBody, { symColor: 'ramp-dark', wordColor: C.papel });
files['rebrotar-stacked-floresta.svg'] = lock(stackedBody, { symColor: C.floresta, wordColor: C.floresta });
files['rebrotar-stacked-white.svg'] = lock(stackedBody, { symColor: C.white, wordColor: C.white });

// social avatar (circle-safe), 1080px
const avatar = (bg, color) => svg(1080, 1080, `<rect width="1080" height="1080" fill="${bg}"/><g transform="translate(540 540) scale(6.8) translate(-60 -60)">${sym({ color })}</g>`);
files['avatar-floresta.svg'] = avatar(C.floresta, 'ramp-dark');
files['avatar-papel.svg'] = avatar(C.papel, 'ramp-light');

// favicon (small variant on rounded forest tile)
files['favicon.svg'] = svg(120, 120, `<rect width="120" height="120" rx="28" fill="${C.floresta}"/><g transform="translate(60 62) scale(.82) translate(-60 -60)">${sym({ size: 'small', color: 'ramp-dark' })}</g>`);

for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), content);

// animated preview page (click to replay)
const h = horizontalBody({ symColor: 'ramp-dark', wordColor: C.papel, animate: true });
fs.writeFileSync(path.join(ROOT, 'brand', 'logo-animated.html'), `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Rebrotar — logo animado</title><style>
html,body{margin:0;height:100%;background:${C.floresta};display:grid;place-items:center}
svg{width:min(80vw,900px);height:auto;overflow:visible}${printCSS({ layers: h.layers })}
</style></head><body>
<svg viewBox="0 0 ${h.w} ${h.h}" role="img" aria-label="Rebrotar">${h.body}</svg>
<script>document.addEventListener('click',()=>{const s=document.querySelector('svg');s.replaceWith(s.cloneNode(true))})</script>
</body></html>`);

console.log(`wrote ${Object.keys(files).length} SVGs to brand/logo (+ brand/logo-animated.html), ${h.layers} layers`);
