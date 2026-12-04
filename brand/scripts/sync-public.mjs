// Copies brand outputs into the site (public/) and writes logo markup data for Astro components.
// Run: node brand/scripts/sync-public.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, C, symbolMarkup, horizontalBody, stackedBody, layered, explodedMarkup } from './logo-core.mjs';
import { ICONS, SCENES } from './icons.mjs';
import { Resvg } from '@resvg/resvg-js';

// Trim each band of a cycle scene to the part of the shape it covers (and drop bands that miss it),
// so the site's print animation can run the print head along real geometry without hit-testing in the browser.
function trimBands(markup) {
  const clip = markup.match(/<clipPath[^>]*>([\s\S]*?)<\/clipPath>/)?.[1];
  if (!clip) return markup;
  const S = 4, N = 120 * S;
  const img = new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${N}" height="${N}">${clip}</svg>`).render();
  const px = img.pixels, w = img.width;
  return markup.replace(/<rect x="0" y="([\d.]+)" width="120" height="([\d.]+)"([^>]*)\/>/g, (all, y, h, rest) => {
    let x0 = Infinity, x1 = -Infinity;
    for (let r = Math.max(0, Math.floor(+y * S)); r < Math.min(N, Math.ceil((+y + +h) * S)); r++)
      for (let c = 0; c < w; c++) if (px[(r * w + c) * 4 + 3] > 8) { if (c < x0) x0 = c; if (c > x1) x1 = c; }
    if (x1 < x0) return '';
    const a = Math.max(0, x0 / S - 0.5), b = Math.min(120, (x1 + 1) / S + 0.5);
    return `<rect x="${a.toFixed(2)}" y="${y}" width="${(b - a).toFixed(2)}" height="${h}"${rest}/>`;
  });
}

const B = (...p) => path.join(ROOT, 'brand', ...p);
const P = (...p) => path.join(ROOT, 'public', ...p);
const copyDir = (from, to, filter = () => true) => {
  if (!fs.existsSync(from)) return 0;
  fs.mkdirSync(to, { recursive: true });
  let n = 0;
  for (const f of fs.readdirSync(from)) {
    const src = path.join(from, f);
    if (fs.statSync(src).isFile() && filter(f)) { fs.copyFileSync(src, path.join(to, f)); n++; }
  }
  return n;
};

// site icons + share image
copyDir(B('export', 'icons'), P(), f => !f.startsWith('favicon-'));
if (fs.existsSync(B('social', 'og-image.png'))) fs.copyFileSync(B('social', 'og-image.png'), P('og.png'));
fs.writeFileSync(P('manifest.webmanifest'), JSON.stringify({
  name: 'Rebrotar', short_name: 'Rebrotar', lang: 'pt-BR',
  description: 'Reciclagem, impressão 3D e hidroponia para comunidades.',
  start_url: '/', display: 'standalone', background_color: C.floresta, theme_color: C.floresta,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2));

// downloadable brand kit (public/marca + zip)
await import('./kit.mjs');

// logo markup for the site components
const gen = path.join(ROOT, 'src', 'generated');
fs.mkdirSync(gen, { recursive: true });
const icons = Object.fromEntries(Object.keys(ICONS).map(k => [k, {
  dark: layered(ICONS[k](), { color: 'ramp-dark', idPrefix: `ic-${k}-d`, center: false, bottom: 116 }).markup,
  light: layered(ICONS[k](), { color: 'ramp-light', idPrefix: `ic-${k}-l`, center: false, bottom: 116 }).markup,
}]));
const lock = (fn, o) => { const l = fn(o); return { body: l.body, w: l.w, h: l.h, layers: l.layers }; };
fs.writeFileSync(path.join(gen, 'brand.json'), JSON.stringify({
  colors: C,
  symbol: {
    light: symbolMarkup({ color: 'ramp-light', idPrefix: 'sym-l' }).markup,
    dark: symbolMarkup({ color: 'ramp-dark', idPrefix: 'sym-d' }).markup,
    floresta: symbolMarkup({ color: C.floresta, idPrefix: 'sym-f' }).markup,
    papel: symbolMarkup({ color: C.papel, idPrefix: 'sym-p' }).markup,
    small: symbolMarkup({ size: 'small', color: 'ramp-light', idPrefix: 'sym-s' }).markup,
    solid: symbolMarkup({ size: 'solid', color: 'ramp-light', idPrefix: 'sym-x' }).markup,
    animatedDark: symbolMarkup({ color: 'ramp-dark', animate: true, idPrefix: 'rbp' }),
    animatedLight: symbolMarkup({ color: 'ramp-light', animate: true, idPrefix: 'rbp' }),
    exploded: explodedMarkup({ color: 'ramp-dark', idPrefix: 'ex' }),
  },
  horizontal: {
    light: lock(horizontalBody, { symColor: 'ramp-light', wordColor: C.floresta, idPrefix: 'hl' }),
    dark: lock(horizontalBody, { symColor: 'ramp-dark', wordColor: C.papel, idPrefix: 'hd' }),
    animatedDark: lock(horizontalBody, { symColor: 'ramp-dark', wordColor: C.papel, animate: true, idPrefix: 'rbp' }),
    animatedLight: lock(horizontalBody, { symColor: 'ramp-light', wordColor: C.floresta, animate: true, idPrefix: 'rbp' }),
  },
  stacked: {
    light: lock(stackedBody, { symColor: 'ramp-light', wordColor: C.floresta, idPrefix: 'sl' }),
    dark: lock(stackedBody, { symColor: 'ramp-dark', wordColor: C.papel, idPrefix: 'sd' }),
  },
  icons,
  scenes: Object.fromEntries(Object.keys(SCENES).map(k => [k, trimBands(layered(SCENES[k](), { color: 'ramp-dark', idPrefix: `sc-${k}`, center: false, bottom: 118 }).markup)])),
}, null, 0));

console.log('public synced: icons, manifest, og.png; wrote src/generated/brand.json');
