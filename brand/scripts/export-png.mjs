// Rasterizes the logo SVGs to PNG (+ favicon.ico, app icons) into brand/export.
// Run after build-logo: node brand/scripts/export-png.mjs
import fs from 'node:fs';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { ROOT, C, svg, symbolMarkup } from './logo-core.mjs';

const LOGO = path.join(ROOT, 'brand', 'logo');
const OUT = path.join(ROOT, 'brand', 'export');
const ICONS = path.join(OUT, 'icons');
fs.mkdirSync(ICONS, { recursive: true });

function png(svgText, width) {
  return new Resvg(svgText, { fitTo: { mode: 'width', value: width } }).render().asPng();
}
const read = (f) => fs.readFileSync(path.join(LOGO, f), 'utf8');
let count = 0;
const write = (dir, name, buf) => { fs.writeFileSync(path.join(dir, name), buf); count++; };

// logo variants
const plan = {
  'rebrotar-symbol': [512, 1024, 2048],
  'rebrotar-symbol-dark': [512, 1024, 2048],
  'rebrotar-symbol-floresta': [512, 1024, 2048],
  'rebrotar-symbol-white': [512, 1024, 2048],
  'rebrotar-horizontal': [1200, 2400],
  'rebrotar-horizontal-dark': [1200, 2400],
  'rebrotar-horizontal-floresta': [1200, 2400],
  'rebrotar-horizontal-white': [1200, 2400],
  'rebrotar-stacked': [800, 1600],
  'rebrotar-stacked-dark': [800, 1600],
  'rebrotar-stacked-floresta': [800, 1600],
  'rebrotar-stacked-white': [800, 1600],
  'avatar-floresta': [1080, 320],
  'avatar-papel': [1080, 320],
};
for (const [name, widths] of Object.entries(plan)) {
  const s = read(`${name}.svg`);
  for (const w of widths) write(OUT, `${name}-${w}.png`, png(s, w));
}

// app icons
const fav = read('favicon.svg');
const icoSizes = [16, 32, 48];
const icoPngs = icoSizes.map(s => png(fav, s));
icoSizes.forEach((s, i) => write(ICONS, `favicon-${s}.png`, icoPngs[i]));
// apple-touch / PWA: full-bleed forest square (iOS rounds it)
const square = (scale) => svg(512, 512, `<rect width="512" height="512" fill="${C.floresta}"/><g transform="translate(256 256) scale(${scale}) translate(-60 -60)">${symbolMarkup({ color: 'ramp-dark' }).markup}</g>`);
write(ICONS, 'apple-touch-icon.png', png(square(3.2), 180));
write(ICONS, 'icon-192.png', png(square(3.2), 192));
write(ICONS, 'icon-512.png', png(square(3.2), 512));
write(ICONS, 'icon-maskable-512.png', png(square(2.5), 512)); // 80% safe zone

// favicon.ico (PNG-in-ICO)
{
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(icoPngs.length, 4);
  const dir = Buffer.alloc(16 * icoPngs.length);
  let offset = 6 + dir.length;
  icoPngs.forEach((p, i) => {
    const s = icoSizes[i], o = i * 16;
    dir.writeUInt8(s, o); dir.writeUInt8(s, o + 1); dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(p.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += p.length;
  });
  write(ICONS, 'favicon.ico', Buffer.concat([header, dir, ...icoPngs]));
}
fs.copyFileSync(path.join(LOGO, 'favicon.svg'), path.join(ICONS, 'favicon.svg'));

console.log(`exported ${count} files to brand/export`);
