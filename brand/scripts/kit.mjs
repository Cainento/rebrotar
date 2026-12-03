// Builds the downloadable brand kit served at /marca: copies brand/ outputs into public/marca and zips them.
// Pure JS (no Chrome, no fonts), so it runs on any OS and before every build (npm "prebuild").
// Run: node brand/scripts/kit.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const B = (...p) => path.join(ROOT, 'brand', ...p);
const kit = path.join(ROOT, 'public', 'marca');

const sets = {
  logo: [B('logo'), (f) => f.endsWith('.svg')],
  png: [B('export'), (f) => f.endsWith('.png')],
  social: [B('social'), (f) => f.endsWith('.png')],
  motion: [B('motion'), () => true],
};

fs.rmSync(kit, { recursive: true, force: true });
const zip = {};
const counts = {};
for (const [name, [from, keep]] of Object.entries(sets)) {
  if (!fs.existsSync(from)) continue;
  const to = path.join(kit, name);
  fs.mkdirSync(to, { recursive: true });
  counts[name] = 0;
  for (const f of fs.readdirSync(from)) {
    const src = path.join(from, f);
    if (!fs.statSync(src).isFile() || !keep(f)) continue;
    fs.copyFileSync(src, path.join(to, f));
    zip[`${name}/${f}`] = [new Uint8Array(fs.readFileSync(src)), { level: /\.(png|mp4|webm|gif)$/.test(f) ? 0 : 6 }];
    counts[name]++;
  }
}
fs.writeFileSync(path.join(kit, 'rebrotar-kit-de-marca.zip'), zipSync(zip));
console.log('brand kit:', counts, '+ rebrotar-kit-de-marca.zip');
