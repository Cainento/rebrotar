// Renders the Rebrotar social kit (Instagram posts/stories/highlights, covers, OG image) to PNG.
// Edit COPY below, then: node brand/scripts/build-social.mjs
// HTML sources are written to brand/social/src (open them in a browser to tweak live).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import { ROOT, C, symbolMarkup, layered, horizontalBody, stackedBody } from './logo-core.mjs';
import { ICONS } from './icons.mjs';

// ---------------- editable copy ----------------
const COPY = {
  handle: '@rebrotar', // placeholder until the handle is registered
  manifesto: { a: 'O futuro não precisa ser comprado.', b: 'Ele pode ser construído.', tag: 'Manifesto' },
  ciclo: ['Reciclar para criar.', 'Criar para cultivar.', 'Cultivar para compartilhar.'],
  diario: {
    tag: 'Diário do protótipo · v0.1',
    title: 'Primeira camada impressa.',
    body: 'Cada peça da torre começa como plástico separado com cuidado. Hoje começamos a imprimir.',
    photo: '', // path or URL to a photo; empty = placeholder
  },
  convite: { title: 'Cultivando novas possibilidades.', cta: 'Participe · link na bio' },
  pilares: 'Reciclagem · Impressão 3D · Hidroponia',
  local: 'Goianésia – GO',
  og: 'Reciclagem, impressão 3D e hidroponia para comunidades que constroem o próprio futuro.',
};
const HIGHLIGHTS = { ciclo: 'Ciclo', torre: 'Protótipo', oficina: 'Oficina', comunidade: 'Comunidade', aberto: 'Código aberto', agua: 'Cultivo' };

// ---------------- shared styles ----------------
const fontURL = (pkg, file) => pathToFileURL(path.join(ROOT, 'node_modules/@fontsource', pkg, 'files', file)).href;
const ff = (fam, pkg, w) => `@font-face{font-family:'${fam}';font-weight:${w};font-display:block;src:url('${fontURL(pkg, `${pkg}-latin-${w}-normal.woff2`)}') format('woff2')}`;
const FONTS = [
  ...[500, 700, 800].map(w => ff('Bricolage', 'bricolage-grotesque', w)),
  ...[400, 500, 600].map(w => ff('Inter', 'inter', w)),
  ...[500, 700].map(w => ff('Mono', 'jetbrains-mono', w)),
].join('\n');

const NOISE = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const BASE = `${FONTS}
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

const sym = (color = 'ramp-dark', size = 'full') => `<svg viewBox="0 0 120 120">${symbolMarkup({ color, size, idPrefix: 's' + Math.random().toString(36).slice(2, 7) }).markup}</svg>`;
const lockH = (dark = true) => { const l = horizontalBody({ symColor: dark ? 'ramp-dark' : 'ramp-light', wordColor: dark ? C.papel : C.floresta, idPrefix: 'h' + Math.random().toString(36).slice(2, 7) }); return `<svg viewBox="0 0 ${l.w} ${l.h}">${l.body}</svg>`; };
const lockS = (dark = true) => { const l = stackedBody({ symColor: dark ? 'ramp-dark' : 'ramp-light', wordColor: dark ? C.papel : C.floresta, idPrefix: 'k' + Math.random().toString(36).slice(2, 7) }); return `<svg viewBox="0 0 ${l.w} ${l.h}">${l.body}</svg>`; };
const page = (w, h, css, body) => ({ w, h, html: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${BASE}\n${css}</style></head><body style="width:${w}px;height:${h}px">${body}</body></html>` });

// ---------------- templates ----------------
const T = {};

T['ig-post-manifesto'] = page(1080, 1350, `
.frame{padding:84px 84px 72px}
.top{display:flex;justify-content:space-between;font-size:22px;color:var(--broto)}
.txt{margin-top:auto}
h1{font-size:128px}
h1+h1{margin-top:28px;--lp:11px;--lg:4px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:86px;font-size:22px;opacity:.85}
.foot svg{height:58px;width:auto}
.lines{right:-40px;top:120px;width:300px;height:360px;color:var(--papel);opacity:.05}`,
`<div class="frame dark grain"><div class="lines"></div>
  <div class="top mono"><span>${COPY.manifesto.tag}</span><span>01 / 05</span></div>
  <div class="txt"><h1 class="display">${COPY.manifesto.a}</h1><h1 class="display layers">${COPY.manifesto.b}</h1></div>
  <div class="foot"><span>${lockH(true)}</span><span class="mono">${COPY.handle}</span></div></div>`);

T['ig-post-ciclo'] = page(1080, 1350, `
.frame{padding:84px}
.wm{position:absolute;right:70px;top:150px;width:400px}
.top{display:flex;justify-content:space-between;font-size:22px;color:var(--solar)}
ol{list-style:none;margin-top:auto;position:relative}
li{display:flex;gap:28px;align-items:baseline;padding:30px 0;border-top:3px solid var(--floresta)}
li:last-child{border-bottom:3px solid var(--floresta)}
li .n{font-size:26px;color:var(--solar);min-width:56px}
li .display{font-size:90px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:70px;font-size:22px;position:relative}
.foot svg{height:58px;width:auto}`,
`<div class="frame light grain"><div class="wm">${sym('ramp-light')}</div>
  <div class="top mono" style="position:relative"><span>A ideia central</span><span>Rebrotar</span></div>
  <ol>${COPY.ciclo.map((t, i) => `<li><span class="n mono">0${i + 1}</span><span class="display">${t}</span></li>`).join('')}</ol>
  <div class="foot"><span>${lockH(false)}</span><span class="mono">${COPY.handle}</span></div></div>`);

const photo = COPY.diario.photo
  ? `<div class="ph" style="background:url('${COPY.diario.photo.startsWith('http') ? COPY.diario.photo : pathToFileURL(path.resolve(ROOT, COPY.diario.photo)).href}') center/cover"></div>`
  : `<div class="ph ph-empty"><span class="mono">Foto · 1080 × 860</span></div>`;
T['ig-post-diario'] = page(1080, 1350, `
.ph{height:860px;position:relative}
.ph-empty{background:var(--floresta);display:grid;place-items:center;color:var(--broto);font-size:22px;
  background-image:repeating-linear-gradient(to bottom,rgba(195,225,75,.10) 0 14px,transparent 14px 20px)}
.card{flex:1;padding:56px 72px 60px;display:flex;flex-direction:column}
.tag{color:var(--solar);font-size:22px}
h2{font-size:84px;margin-top:20px}
p{font-size:30px;line-height:1.35;margin-top:22px;max-width:880px;opacity:.85}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:20px}
.foot svg{height:46px;width:auto}`,
`<div class="frame light grain">${photo}
  <div class="card"><span class="tag mono">${COPY.diario.tag}</span><h2 class="display">${COPY.diario.title}</h2><p>${COPY.diario.body}</p>
  <div class="foot"><span>${lockH(false)}</span><span class="mono">${COPY.handle}</span></div></div></div>`);

T['ig-story-convite'] = page(1080, 1920, `
.frame{padding:120px 90px;align-items:center;text-align:center}
.top svg{height:64px;width:auto}
.big{width:640px;margin:auto 0 0}
h1{font-size:118px;margin-top:40px}
h1 .layers{--lp:10px;--lg:4px}
.cta{margin:auto 0 0;font-size:26px;color:var(--floresta);background:var(--broto);padding:26px 44px;border-radius:999px}
.loc{margin-top:28px;font-size:20px;opacity:.6}`,
`<div class="frame dark grain"><div class="top">${lockH(true)}</div>
  <div class="big">${sym('ramp-dark')}</div>
  <h1 class="display">Cultivando novas <span class="layers">possibilidades.</span></h1>
  <span class="cta mono">${COPY.convite.cta}</span><span class="loc mono">${COPY.local}</span></div>`);

for (const [key, label] of Object.entries(HIGHLIGHTS)) {
  const icon = layered(ICONS[key](), { color: 'ramp-dark', idPrefix: 'i' + key, center: false, bottom: 116 }).markup;
  T[`ig-highlight-${key}`] = page(1080, 1920, `
.frame{display:grid;place-items:center}
.ring{width:640px;height:640px;border-radius:50%;display:grid;place-items:center;background:rgba(244,238,223,.04);box-shadow:inset 0 0 0 3px rgba(195,225,75,.18)}
.ring svg{width:440px;height:440px}`,
  `<div class="frame dark grain"><div class="ring"><svg viewBox="0 0 120 120" aria-label="${label}">${icon}</svg></div></div>`);
}

T['og-image'] = page(1200, 630, `
.frame{padding:64px 72px;flex-direction:row;gap:40px}
.l{flex:1;display:flex;flex-direction:column}
.l svg{height:76px;width:auto;align-self:flex-start}
h1{font-size:72px;margin-top:auto}
h1 .layers{--lp:8px;--lg:2.5px}
p{font-size:24px;line-height:1.4;margin-top:22px;opacity:.8;max-width:640px}
.r{width:330px;display:grid;place-items:center}
.lines{left:0;right:0;bottom:0;height:12px;color:var(--folha);opacity:.0}`,
`<div class="frame dark grain"><div class="l">${lockH(true)}<h1 class="display">O futuro pode ser <span class="layers">construído.</span></h1><p>${COPY.og}</p></div><div class="r">${sym('ramp-dark')}</div></div>`);

const banner = (w, h, lockH_px, symW) => page(w, h, `
.frame{flex-direction:row;align-items:center;justify-content:center;gap:${Math.round(h * 0.12)}px;padding:0 6%}
.lk svg{height:${lockH_px}px;width:auto}
.tag{font-size:${Math.round(h * 0.042)}px;color:var(--broto);margin-top:${Math.round(h * 0.06)}px}
.loc{font-size:${Math.round(h * 0.034)}px;opacity:.6;margin-top:10px}
.bg{position:absolute;right:-${Math.round(symW * 0.18)}px;top:50%;transform:translateY(-50%);width:${symW}px;opacity:.07}`,
`<div class="frame dark grain"><div class="bg">${sym(C.papel)}</div><div class="lk">${lockH(true)}<div class="tag mono">${COPY.pilares}</div><div class="loc mono">${COPY.local}</div></div></div>`);
T['cover-facebook'] = banner(1640, 624, 150, 900);
T['banner-linkedin'] = banner(1584, 396, 96, 620);

// ---------------- render ----------------
const SRC = path.join(ROOT, 'brand', 'social', 'src');
const OUT = path.join(ROOT, 'brand', 'social');
fs.mkdirSync(SRC, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--allow-file-access-from-files', '--hide-scrollbars'],
});
const pg = await browser.newPage();
const only = process.argv[2];
for (const [name, t] of Object.entries(T)) {
  if (only && !name.includes(only)) continue;
  const file = path.join(SRC, `${name}.html`);
  fs.writeFileSync(file, t.html);
  await pg.setViewport({ width: t.w, height: t.h, deviceScaleFactor: 1 });
  await pg.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log('✓', name, `${t.w}×${t.h}`);
}
await browser.close();
