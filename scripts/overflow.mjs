// Reports horizontal overflow (WCAG 1.4.10 reflow) across widths. Usage: node scripts/overflow.mjs <url> [w1,w2,...]
import puppeteer from 'puppeteer-core';
const [url, list = '320,360,480,600,720,800,960,1024,1180'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const w of list.split(',').map(Number)) {
  const p = await b.newPage(); await p.setViewport({ width: w, height: 800 });
  if (!process.env.MOTION) await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(url, { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));
  const r = await p.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const rc = el.getBoundingClientRect();
      if (!rc.width || rc.right <= vw + 1) continue;
      let clipped = false;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        if (/(hidden|clip)/.test(getComputedStyle(a).overflowX) && a.getBoundingClientRect().right <= vw + 1) { clipped = true; break; }
      }
      if (!clipped) out.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${[...el.classList].filter(c => !c.startsWith('astro')).join('.')} → ${Math.round(rc.right)}`);
    }
    return { sw: document.documentElement.scrollWidth, vw, out: [...new Set(out)].slice(0, 8) };
  });
  console.log(`${w}px: ${r.sw > r.vw ? `OVERFLOW (${r.sw - r.vw}px)` : 'ok'}${r.out.length ? '\n   ' + r.out.join('\n   ') : ''}`);
  await p.close();
}
await b.close();
