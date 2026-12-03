// Copies brand outputs into the site (public/) and writes logo markup data for Astro components.
// Run: node brand/scripts/sync-public.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, C, symbolMarkup, horizontalBody, stackedBody, layered, explodedMarkup } from './logo-core.mjs';
import { ICONS, SCENES } from './icons.mjs';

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
  scenes: Object.fromEntries(Object.keys(SCENES).map(k => [k, layered(SCENES[k](), { color: 'ramp-dark', idPrefix: `sc-${k}`, center: false, bottom: 118 }).markup])),
}, null, 0));

console.log('public synced: icons, manifest, og.png; wrote src/generated/brand.json');
