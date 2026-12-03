// Renders the "print" logo animation to video: MP4 (landscape/vertical/square), WebM with alpha, GIF.
// Frame-exact: every CSS animation is paused and stepped to each frame time before capture.
// Run: node brand/scripts/build-motion.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import ffmpeg from 'ffmpeg-static';
import { ROOT, C, horizontalBody, stackedBody, printCSS } from './logo-core.mjs';

const OUT = path.join(ROOT, 'brand', 'motion');
fs.mkdirSync(OUT, { recursive: true });
const FPS = 30, DURATION = 4.0;

const JOBS = [
  { name: 'rebrotar-intro-1920x1080', w: 1920, h: 1080, lock: 'h', scale: 0.62, bg: C.floresta, out: ['mp4'] },
  { name: 'rebrotar-intro-1080x1920', w: 1080, h: 1920, lock: 's', scale: 0.72, bg: C.floresta, out: ['mp4'] },
  { name: 'rebrotar-intro-1080x1080', w: 1080, h: 1080, lock: 's', scale: 0.62, bg: C.floresta, out: ['mp4', 'gif'] },
  { name: 'rebrotar-intro-alpha-1920x1080', w: 1920, h: 1080, lock: 'h', scale: 0.62, bg: null, out: ['webm'] },
];

function html(job) {
  const l = (job.lock === 'h' ? horizontalBody : stackedBody)({ symColor: 'ramp-dark', wordColor: C.papel, animate: true });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:${job.w}px;height:${job.h}px;overflow:hidden;background:${job.bg ?? 'transparent'}}
body{display:grid;place-items:center}
svg{width:${Math.round(job.w * job.scale)}px;height:auto;overflow:visible}
${job.lock === 's' ? `svg{width:auto;height:${Math.round(job.h * (job.h > job.w ? 0.28 : 0.5))}px}` : ''}
${printCSS({ layers: l.layers })}
</style></head><body><svg viewBox="0 0 ${l.w} ${l.h}">${l.body}</svg></body></html>`;
}

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--hide-scrollbars'] });
const page = await browser.newPage();

for (const job of JOBS) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-frames-'));
  await page.setViewport({ width: job.w, height: job.h, deviceScaleFactor: 1 });
  await page.setContent(html(job), { waitUntil: 'load' });
  await page.evaluate(() => document.getAnimations().forEach(a => a.pause()));
  const frames = Math.round(FPS * DURATION);
  for (let i = 0; i < frames; i++) {
    const t = (i / FPS) * 1000;
    await page.evaluate((t) => document.getAnimations().forEach(a => { a.currentTime = t; }), t);
    await page.screenshot({ path: path.join(tmp, `f_${String(i).padStart(4, '0')}.png`), omitBackground: !job.bg });
  }
  const input = ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, 'f_%04d.png')];
  for (const fmt of job.out) {
    const file = path.join(OUT, `${job.name}.${fmt}`);
    if (fmt === 'mp4') execFileSync(ffmpeg, [...input, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', '-movflags', '+faststart', file]);
    if (fmt === 'webm') execFileSync(ffmpeg, [...input, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuva420p', '-b:v', '0', '-crf', '28', '-auto-alt-ref', '0', file]);
    if (fmt === 'gif') execFileSync(ffmpeg, [...input, '-vf', 'fps=25,scale=600:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none', path.join(OUT, 'rebrotar-intro-600.gif')]);
    console.log('✓', fmt === 'gif' ? 'rebrotar-intro-600.gif' : path.basename(file));
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
await browser.close();
