// Scrolls through a page like a visitor and saves viewport screenshots + a contact sheet.
// Usage: node scripts/tour.mjs <url> <outDir> [width=1440] [height=900] [shots=14]
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const [url, outDir, w = '1440', h = '900', shots = '14'] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--hide-scrollbars', '--enable-webgl', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`); });
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 5500)); // preloader + hero print
const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const n = +shots;
const files = [];
for (let i = 0; i < n; i++) {
  const y = Math.round((total * i) / (n - 1));
  // scroll in small steps so scroll-triggered animations run as for a real visitor
  await page.evaluate(async (y) => {
    const from = scrollY, steps = 12;
    for (let s = 1; s <= steps; s++) {
      const v = from + ((y - from) * s) / steps;
      if (window.__rbLenis) window.__rbLenis.scrollTo(v, { immediate: true }); else scrollTo(0, v);
      await new Promise((r) => requestAnimationFrame(r));
    }
  }, y);
  await new Promise((r) => setTimeout(r, 1300));
  const f = path.join(outDir, `s${String(i).padStart(2, '0')}.png`);
  await page.screenshot({ path: f });
  files.push(f);
}
console.log(errors.length ? 'console:\n' + [...new Set(errors)].join('\n') : 'no console errors');
await browser.close();
