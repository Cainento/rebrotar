// Runs axe-core (WCAG 2.2 A/AA tags) on a page after revealing all content. Usage: node scripts/a11y.mjs <url> [width] [height]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [url, w = '1440', h = '900'] = process.argv.slice(2);
const axe = fs.readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage(); await p.setViewport({ width: +w, height: +h });
await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); // static state: everything visible
await p.goto(url, { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 1500));
await p.evaluate(axe);
const res = await p.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }));
for (const v of res.violations) {
  console.log(`\n[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})`);
  for (const n of v.nodes.slice(0, 60)) console.log('   ', n.target.join(' '), '|', (n.failureSummary || '').split('\n').slice(1, 2).join(' ').slice(0, 160));
}
console.log(`\n${res.violations.length} violation types, ${res.incomplete.length} need review, ${res.passes.length} passed`);
for (const v of res.incomplete) console.log('  review:', v.id, v.nodes.length);
await b.close();
