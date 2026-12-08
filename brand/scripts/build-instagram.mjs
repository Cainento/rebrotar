// Rebrotar Instagram kit: profile, launch grid (9 posts, carousels), story templates, reel covers, highlights.
// Run: npm run brand:instagram  (or: node brand/scripts/build-instagram.mjs [filter])
// Copy comes from the site (src/i18n/pt.ts) so the feed never says anything the site doesn't.
// Output: brand/instagram/**.png, supersampled 2× (+ HTML sources in brand/instagram/src). Guide: brand/instagram/LEIA-ME.md
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { ROOT, C, layered } from './logo-core.mjs';
import { ICONS, SCENES } from './icons.mjs';
import { sym, lockH, page, render } from './social-core.mjs';

// site copy (pt.ts is plain data: strip the TS export and evaluate it)
const ptSrc = fs.readFileSync(path.join(ROOT, 'src/i18n/pt.ts'), 'utf8');
const pt = new Function(ptSrc.replace(/^\/\/.*$/m, '').replace(/export type.*$/m, '').replace('} as const;', '};').replace('export const pt =', 'return'))();

const HANDLE = '@rebrotar.eco';
const OUT = path.join(ROOT, 'brand', 'instagram');
const W = 1080, H = 1440; // 3:4: shows whole in the feed and in the profile grid
const uid = () => Math.random().toString(36).slice(2, 7);
const scene = (k, dark) => `<svg viewBox="0 0 120 120">${layered(SCENES[k](), { color: dark ? 'ramp-dark' : 'ramp-light', idPrefix: 'sc' + uid(), center: false, bottom: 118 }).markup}</svg>`;
const icon = (k, dark) => `<svg viewBox="0 0 120 120">${layered(ICONS[k](), { color: dark ? 'ramp-dark' : 'ramp-light', idPrefix: 'ic' + uid(), center: false, bottom: 116 }).markup}</svg>`;
const fileURL = (p) => pathToFileURL(path.join(ROOT, p)).href;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------------- feed ----------------
const FEED_CSS = `
.frame{padding:100px 88px 92px}
.top{display:flex;justify-content:space-between;align-items:center;font-size:22px;position:relative;z-index:2}
.dark .top{color:var(--broto)} .light .top{color:#9A3412}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:21px;margin-top:auto;padding-top:48px;position:relative;z-index:2}
.foot svg{height:50px;width:auto}
.foot .mono{opacity:.72}
.main{margin-top:auto;position:relative;z-index:2}
.kick{font-size:24px;display:block;margin-bottom:26px}
.dark .kick{color:var(--sol)} .light .kick{color:#9A3412}
h1{font-size:112px} h2{font-size:84px}
/* print layers: thin, relative to the type size */
.layers{--lp:.05em;--lg:.022em}
h1 .layers{display:block}
.handle{text-transform:none;letter-spacing:.04em}
.lead{font-size:35px;line-height:1.36;margin-top:34px;max-width:880px;opacity:.88}
.swipe{display:inline-flex;align-items:center;gap:14px;margin-top:44px;font-size:22px;padding:18px 28px;border-radius:999px}
.dark .swipe{background:rgba(195,225,75,.12);color:var(--broto)} .light .swipe{background:rgba(15,46,40,.07);color:var(--floresta)}
.wm{flex:1;min-height:0;display:flex;justify-content:flex-end;margin:40px -96px 44px 0;opacity:.075}
.wm svg{height:100%;max-height:540px;width:auto}
.has-wm .main{margin-top:0} .has-wm .foot{margin-top:0;padding-top:64px}
.rows{list-style:none;margin-top:48px}
.rows li{display:grid;grid-template-columns:96px 1fr;gap:10px 18px;padding:28px 0;border-top:3px solid currentColor}
.rows li:last-child{border-bottom:3px solid currentColor}
.rows .n{font-size:24px;padding-top:10px}
.dark .rows .n{color:var(--sol)} .light .rows .n{color:#9A3412}
.rows b{font-family:Bricolage;font-weight:800;font-size:46px;letter-spacing:-.03em;line-height:1}
.rows span.v{grid-column:2;font-size:28px;line-height:1.35;opacity:.82}
.rows .t{font-size:33px;line-height:1.3;font-weight:500}
.rows.compact li{grid-template-columns:1fr auto;align-items:center;padding:26px 0} .rows.compact .n{display:none} .rows.compact .chip{grid-column:auto!important;margin:0}
.chip{justify-self:start;font-size:19px;padding:9px 16px;border-radius:999px;margin-top:6px}
.chip.rec{background:var(--solar);color:var(--floresta)} .chip.cert{background:var(--agua);color:var(--floresta)} .chip.soon{background:rgba(195,225,75,.16);color:var(--broto)}
.light .chip.soon{background:rgba(15,46,40,.08);color:var(--floresta)}`;

const wm = (theme) => `<div class="wm" aria-hidden="true">${sym(theme === 'dark' ? C.papel : C.floresta)}</div>`;
const post = (theme, n, total, tag, inner, { mark = false } = {}) => page(W, H, FEED_CSS,
  `<div class="frame ${theme} grain${mark ? ' has-wm' : ''}">
    <div class="top mono"><span>${tag}</span><span>${total > 1 ? `${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}` : 'Rebrotar'}</span></div>
    ${mark ? wm(theme) : ''}${inner}
    <div class="foot"><span>${lockH(theme === 'dark')}</span><span class="mono handle">${HANDLE}</span></div></div>`);

const swipe = '<span class="swipe mono">Arraste <span aria-hidden="true">→</span></span>';
const titleHTML = (lines, layeredLast = true) => lines.map((l, i) => (layeredLast && i === lines.length - 1 && lines.length > 1 ? `<span class="layers">${l}</span>` : l)).join(' ');

const cover = (theme, tag, total, lines, { sub = '', layeredLast = true, size = 112 } = {}) =>
  post(theme, 1, total, tag, `<div class="main"><h1 class="display" style="font-size:${size}px">${titleHTML(lines, layeredLast)}</h1>${sub ? `<p class="lead">${sub}</p>` : ''}${total > 1 ? swipe : ''}</div>`,
    { mark: true });
const text = (theme, n, total, tag, kick, title, body) =>
  post(theme, n, total, tag, `<div class="main">${kick ? `<span class="kick mono">${kick}</span>` : ''}<h2 class="display">${title}</h2>${body ? `<p class="lead">${body}</p>` : ''}</div>`);
const rows = (theme, n, total, tag, title, items, { note = '', compact = false } = {}) =>
  post(theme, n, total, tag, `<div class="main"><h2 class="display" style="font-size:72px">${title}</h2><ol class="rows${compact ? ' compact' : ''}">${items.map((it) =>
    `<li><span class="n mono">${it.n ?? ''}</span>${it.t ? `<span class="t">${it.t}</span>` : `<b>${it.k}</b>`}${it.v ? `<span class="v">${it.v}</span>` : ''}${it.chip ? `<span class="chip mono ${it.chip[0]}" style="grid-column:2">${it.chip[1]}</span>` : ''}</li>`).join('')}</ol>${note ? `<span class="swipe mono">${note}</span>` : ''}</div>`);

const F = {}; // name → template; name = feed/<nn-slug>/<nn>

// 01 · Manifesto (single)
F['feed/01-manifesto/01'] = post('dark', 1, 1, pt.manifesto.eyebrow,
  `<div class="main"><h1 class="display" style="font-size:124px">${pt.hero.titleA}</h1><h1 class="display layers" style="font-size:124px;margin-top:30px">${pt.hero.titleB}</h1>
   <p class="lead" style="margin-top:44px">${pt.hero.pillars.map((p) => p.k).join(' · ')}</p></div>`,
  { mark: true });

// 02 · O que é o Rebrotar
{
  const k = 'feed/02-o-que-e', N = 5, tag = 'Prazer, Rebrotar';
  F[`${k}/01`] = cover('light', tag, N, ['Plástico que vira torre.', 'Torre que vira comida.', 'Conhecimento que vira rede.'], { size: 100 });
  F[`${k}/02`] = text('light', 2, N, tag, 'O que é', 'Um projeto social de Goianésia–GO.', pt.hero.lead);
  F[`${k}/03`] = rows('light', 3, N, tag, 'Três pilares', pt.hero.pillars.map((p, i) => ({ n: `0${i + 1}`, k: p.k, v: p.v })));
  F[`${k}/04`] = rows('light', 4, N, tag, pt.roadmap.title, pt.roadmap.steps.map((s, i) => ({
    n: `0${i + 1}`, k: s.k, v: s.v, chip: s.state === 'done' ? ['cert', 'Feito'] : s.state === 'now' ? ['rec', 'Agora'] : null,
  })));
  F[`${k}/05`] = text('light', 5, N, tag, 'Participe', 'Com a comunidade, e com o conhecimento aberto.', 'Voluntários, makers, famílias, catadores e parceiros: tem lugar para você. Link na bio.');
}

// 03 · O ciclo (scenes from the site)
{
  const k = 'feed/03-o-ciclo', st = pt.ciclo.steps, N = st.length + 2, tag = pt.ciclo.eyebrow;
  F[`${k}/01`] = cover('dark', tag, N, ['Do lixo à colheita,', 'e de volta para a comunidade.'], { size: 104 });
  st.forEach((s, i) => {
    F[`${k}/${String(i + 2).padStart(2, '0')}`] = post('dark', i + 2, N, tag,
      `<div class="scene" style="width:520px;height:520px;margin:30px auto 0;position:relative;z-index:2">${scene(s.k, true)}</div>
       <div class="main" style="margin-top:auto"><span class="kick mono">Etapa ${s.n}</span><h2 class="display" style="font-size:80px">${s.title}</h2><p class="lead" style="font-size:32px;margin-top:24px">${s.text}</p></div>`);
  });
  F[`${k}/${String(N).padStart(2, '0')}`] = text('dark', N, N, tag, 'O ciclo se replica ↻', 'Não é uma máquina.', pt.ciclo.lead);
}

// 04 · Por que existimos
{
  const k = 'feed/04-por-que', it = pt.problema.items, N = it.length + 1, tag = pt.problema.eyebrow;
  F[`${k}/01`] = cover('light', tag, N, ['Quatro coisas', 'que queremos mudar.']);
  it.forEach((x, i) => { F[`${k}/0${i + 2}`] = text('light', i + 2, N, tag, x.n, x.k, x.v); });
}

// 05 · Quem faz (founders' photos, as on the site). Uses the local originals when present (content/fotos is gitignored:
// never committed); falls back to the site's 960 px WebP, which is visibly softer at 1080.
const ORIGINALS = { '/fundadores/avila': 'content/fotos/avila-original.jpg', '/fundadores/mayra': 'content/fotos/mayra-original.jpeg' };
async function photoURL(photo) {
  const orig = ORIGINALS[photo] && path.join(ROOT, ORIGINALS[photo]);
  if (!orig || !fs.existsSync(orig)) return fileURL(`public${photo}-960.webp`);
  const tmp = path.join(os.tmpdir(), `rebrotar-ig-${path.basename(photo)}.png`);
  await sharp(orig).rotate().resize({ width: W * 2, kernel: 'lanczos3' }).png().toFile(tmp); // 2× for the supersampled render
  return pathToFileURL(tmp).href;
}
{
  const k = 'feed/05-quem-faz', ps = pt.quem.people, N = ps.length + 1, tag = pt.quem.eyebrow;
  F[`${k}/01`] = cover('dark', tag, N, ['Gente daqui,', 'construindo com gente daqui.'], { size: 104 });
  for (const [i, p] of ps.entries()) {
    const ph = await photoURL(p.photo);
    F[`${k}/0${i + 2}`] = page(W, H, FEED_CSS + `
      .ph{height:780px;background:url('${ph}') ${p.photoPos ?? '50% 30%'}/cover}
      .card{flex:1;padding:52px 88px 92px;display:flex;flex-direction:column}
      .card .top{margin-bottom:22px}
      blockquote{font-family:Bricolage;font-weight:700;font-size:44px;line-height:1.14;letter-spacing:-.02em;margin-top:26px;color:var(--broto)}`,
      `<div class="frame dark grain" style="padding:0"><div class="ph"></div><div class="card">
        <div class="top mono"><span>${p.role}</span><span>${String(i + 2).padStart(2, '0')} / ${String(N).padStart(2, '0')}</span></div>
        <h2 class="display" style="font-size:88px">${p.name}</h2><blockquote>“${p.quote}”</blockquote>
        <div class="foot"><span>${lockH(true)}</span><span class="mono handle">${HANDLE}</span></div></div></div>`);
  }
}

// 06 · Compromissos
{
  const k = 'feed/06-compromissos', c = pt.compromissos, N = 4, tag = c.eyebrow;
  F[`${k}/01`] = cover('light', tag, N, ['Confiança também', 'é infraestrutura.'], { sub: c.lead });
  F[`${k}/02`] = rows('light', 2, N, tag, c.a.title, c.a.items.map((t, i) => ({ n: `0${i + 1}`, t })));
  F[`${k}/03`] = rows('light', 3, N, tag, c.b.title, c.b.items.map((t, i) => ({ n: `0${i + 1}`, t })));
  F[`${k}/04`] = text('light', 4, N, tag, 'A regra', 'Segurança vem antes do volume.', c.rule);
}

// 07 · O protótipo (honest status)
{
  const k = 'feed/07-prototipo', p = pt.prototipo, N = 4, tag = p.eyebrow;
  F[`${k}/01`] = cover('dark', tag, N, ['Começar simples.', 'Aprender rápido.']);
  F[`${k}/02`] = text('dark', 2, N, tag, p.honesty.label, 'A Torre Rebrotar está em desenho.', p.honesty.text);
  F[`${k}/03`] = rows('dark', 3, N, tag, p.blueprint.title, p.blueprint.parts.map((x) => ({ k: x.label, chip: x.kind === 'rec' ? ['rec', 'Reciclado'] : ['cert', 'Certificado'] })), { compact: true, note: p.blueprint.note });
  F[`${k}/04`] = rows('dark', 4, N, tag, p.measure.title, p.measure.items.map((x, i) => ({ n: `0${i + 1}`, k: x.k, v: x.v })), { note: `Números reais: ${p.measure.empty}` });
}

// 08 · Código aberto
{
  const k = 'feed/08-codigo-aberto', a = pt.aberto, N = 3, tag = a.eyebrow;
  F[`${k}/01`] = cover('light', tag, N, ['Se funciona,', 'o conhecimento não fica trancado.'], { size: 100 });
  F[`${k}/02`] = rows('light', 2, N, tag, 'O que vamos publicar', a.files.map((f) => ({ n: f.k.split(' ')[0], k: f.title, v: f.v, chip: ['soon', a.soon] })));
  F[`${k}/03`] = text('light', 3, N, tag, 'Uma rede, não uma franquia', 'Qualquer território pode criar seu núcleo.', a.network.text);
}

// 09 · Participe
{
  const k = 'feed/09-participe', p = pt.participe, N = 3, tag = p.eyebrow;
  F[`${k}/01`] = cover('dark', tag, N, ['Escolha', 'por onde entrar.']);
  F[`${k}/02`] = rows('dark', 2, N, tag, 'Três jeitos de participar', p.tabs.map((t, i) => ({ n: `0${i + 1}`, k: t.label, v: t.intro })));
  F[`${k}/03`] = post('dark', 3, N, tag, `<div class="main"><h2 class="display">Responda em <span class="layers">dois minutos.</span></h2>
    <p class="lead">A gente lê tudo e responde pelo contato que você deixar.</p>
    <span class="swipe mono" style="background:var(--broto);color:var(--floresta)">Link na bio · ou chame no WhatsApp</span></div>`);
}

// ---------------- stories (1080×1920; keep text out of the top 250 px and bottom 340 px) ----------------
const STORY_CSS = `
.frame{padding:250px 90px 340px;align-items:center;text-align:center}
.tag{font-size:24px;color:var(--broto)} .light .tag{color:#9A3412}
.lk svg{height:60px;width:auto}
h1{font-size:110px;margin-top:40px} .layers{--lp:.05em;--lg:.022em}
.handle{text-transform:none;letter-spacing:.04em}
.slot{width:100%;border:4px dashed rgba(195,225,75,.45);border-radius:40px;display:grid;place-items:center;font-size:22px;color:rgba(195,225,75,.75)}
.light .slot{border-color:rgba(15,46,40,.28);color:rgba(15,46,40,.55)}
.hint{font-size:20px;opacity:.6;margin-top:24px}`;
const S = {};
const story = (theme, inner) => page(1080, 1920, STORY_CSS, `<div class="frame ${theme} grain">${inner}</div>`);

S['stories/convite-link'] = story('dark', `<div class="lk">${lockH(true)}</div>
  <div style="width:420px;margin-top:70px">${sym('ramp-dark')}</div>
  <h1 class="display">Cultivando novas <span class="layers">possibilidades.</span></h1>
  <div class="slot mono" style="height:190px;margin-top:auto">Sticker de link aqui ↓</div><span class="hint mono">${pt.hero.status}</span>`);
S['stories/pergunta'] = story('dark', `<span class="tag mono">Caixinha</span>
  <h1 class="display">Pergunte ao <span class="layers">Rebrotar.</span></h1>
  <p style="font-size:34px;line-height:1.35;opacity:.85;margin-top:30px">Reciclagem, impressão 3D, hidroponia: o que você quer saber?</p>
  <div class="slot mono" style="height:420px;margin-top:auto">Sticker de pergunta aqui</div>`);
S['stories/quiz'] = story('light', `<span class="tag mono">Você sabia?</span>
  <h1 class="display" style="font-size:96px">Plástico reciclado pode tocar a <span class="layers">água das plantas?</span></h1>
  <div class="slot mono" style="height:460px;margin-top:auto">Sticker de quiz aqui</div>`);
S['stories/diario'] = story('light', `<span class="tag mono">Diário do protótipo</span>
  <h1 class="display" style="font-size:92px">Dia <span style="display:inline-block;width:220px;border-bottom:6px solid currentColor"></span></h1>
  <div style="width:100%;flex:1;margin-top:90px;text-align:left;display:grid;grid-template-rows:repeat(3,1fr);gap:44px">
    ${['Hoje', 'Aprendemos', 'Próximo passo'].map((l) => `<div style="display:flex;flex-direction:column"><span class="tag mono">${l}</span><div style="flex:1;border-bottom:3px solid rgba(15,46,40,.25)"></div></div>`).join('')}
  </div>`);
// transparent overlay for behind-the-scenes photos (add it as a photo sticker, or in any editor)
S['stories/moldura-bastidores'] = page(1080, 1920, `
  body{background:transparent} .frame{background:transparent}
  .t,.b{position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:0 70px}
  .t{top:0;height:330px;padding-top:120px;background:linear-gradient(rgba(15,46,40,.92),rgba(15,46,40,0))}
  .b{bottom:0;height:380px;padding-bottom:150px;align-items:flex-end;background:linear-gradient(rgba(15,46,40,0),rgba(15,46,40,.92))}
  .t svg{height:54px;width:auto} .mono{font-size:22px;color:var(--papel)} .t .mono{color:var(--broto)}`,
  `<div class="frame"><div class="t"><span>${lockH(true)}</span><span class="mono">Bastidores</span></div><div class="b"><span class="mono">${pt.hero.status}</span><span class="mono handle">${HANDLE}</span></div></div>`);

// reel covers: the profile grid shows the middle 1080×1440, so everything sits inside it
const REEL_CSS = `.frame{padding:300px 88px 300px} .tag{font-size:24px;color:var(--broto)} h1{font-size:118px;margin-top:30px} .layers{--lp:.05em;--lg:.022em} .handle{text-transform:none;letter-spacing:.04em}
.art{width:520px;margin:0 auto 50px} .foot{margin-top:auto;font-size:22px;opacity:.7;display:flex;justify-content:space-between}`;
S['reels/capa-diario'] = page(1080, 1920, REEL_CSS, `<div class="frame dark grain"><div class="art">${icon('oficina', true)}</div>
  <span class="tag mono">Diário do protótipo · Ep. 01</span><h1 class="display">Começando <span class="layers">do zero.</span></h1>
  <div class="foot mono"><span>Rebrotar</span><span class="handle">${HANDLE}</span></div></div>`);
S['reels/capa-ciclo'] = page(1080, 1920, REEL_CSS.replace('color:var(--broto)', 'color:#9A3412'), `<div class="frame light grain"><div class="art">${icon('ciclo', false)}</div>
  <span class="tag mono">Em 30 segundos</span><h1 class="display">Como funciona <span class="layers">o ciclo.</span></h1>
  <div class="foot mono"><span>Rebrotar</span><span class="handle">${HANDLE}</span></div></div>`);

// ---------------- highlight stories ----------------
// Stories to fill each highlight (1080×1920). Text stays between 250 px from the top and 340 px from the bottom.
// Copy comes from the site; what doesn't exist yet (workshop runs, harvests) is described as plan, never as result.
const HL_CSS = `
.frame{padding:250px 90px 340px}
.hd{display:flex;align-items:center;gap:20px;font-size:24px;color:var(--broto)}
.hd svg{width:64px;height:64px} .hd .ct{margin-left:auto;opacity:.8}
.body{margin-top:auto;margin-bottom:auto;padding:40px 0}
.kick{display:block;font-size:26px;color:var(--sol);margin-bottom:30px}
h1{font-size:112px} h2{font-size:84px} .layers{--lp:.05em;--lg:.022em}
h1 .layers,h2 .layers{display:block}
.lead{font-size:40px;line-height:1.38;margin-top:40px;opacity:.88}
.art{width:600px;margin:0 auto 60px} .art.sm{width:340px;margin:0 0 56px}
.rows{list-style:none;margin-top:50px}
.rows li{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px 20px;padding:30px 0;border-top:3px solid currentColor}
.rows li:last-child{border-bottom:3px solid currentColor}
.rows b{font-family:Bricolage;font-weight:800;font-size:50px;letter-spacing:-.03em;line-height:1.02}
.rows .v{grid-column:1/-1;font-size:31px;line-height:1.36;opacity:.82}
.rows .t{grid-column:1/-1;font-size:35px;line-height:1.34;font-weight:500}
.chip{font-family:Mono;font-weight:500;text-transform:uppercase;letter-spacing:.12em;font-size:20px;padding:10px 18px;border-radius:999px;white-space:nowrap}
.chip.rec{background:var(--solar);color:var(--floresta)} .chip.cert{background:var(--agua);color:var(--floresta)} .chip.soon{background:rgba(195,225,75,.16);color:var(--broto)}
.slot{margin-top:60px;height:200px;border:4px dashed rgba(195,225,75,.45);border-radius:40px;display:grid;place-items:center;font-size:22px;color:rgba(195,225,75,.75)}
.note{display:inline-block;margin-top:44px;font-size:22px;padding:16px 26px;border-radius:999px;background:rgba(195,225,75,.12);color:var(--broto)}`;
const HLS = {};
const hl = (key, iconKey, label, slides) => slides.forEach((inner, i) => {
  HLS[`destaques-stories/${key}/${String(i + 1).padStart(2, '0')}`] = page(1080, 1920, HL_CSS + (inner.css ?? ''),
    `<div class="frame dark grain"${inner.pad === false ? ' style="padding:0"' : ''}>${inner.pre ?? ''}<div class="${inner.pad === false ? 'inset' : 'wrap'}" style="display:flex;flex-direction:column;flex:1">
      <div class="hd mono">${icon(iconKey, true)}<span>${label}</span><span class="ct">${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span></div>
      <div class="body">${inner.html}</div></div></div>`);
});
const T2 = (a, b) => `${a}${b ? ` <span class="layers">${b}</span>` : ''}`;
const sTitle = (kick, title, lead = '', { art = '', size = 'h1', sm = false } = {}) => ({ html: `${art ? `<div class="art${sm ? ' sm' : ''}">${art}</div>` : ''}${kick ? `<span class="kick mono">${kick}</span>` : ''}<${size} class="display">${title}</${size}>${lead ? `<p class="lead">${lead}</p>` : ''}` });
const sRows = (kick, title, items, note = '') => ({ html: `${kick ? `<span class="kick mono">${kick}</span>` : ''}<h2 class="display" style="font-size:76px">${title}</h2><ol class="rows">${items.map((it) =>
  `<li>${it.t ? `<span class="t">${it.t}</span>` : `<b>${it.k}</b>${it.chip ? `<span class="chip ${it.chip[0]}">${it.chip[1]}</span>` : ''}${it.v ? `<span class="v">${it.v}</span>` : ''}`}</li>`).join('')}</ol>${note ? `<span class="note mono">${note}</span>` : ''}` });
const sCta = (title, lead, slot) => ({ html: `<h2 class="display">${title}</h2><p class="lead">${lead}</p><div class="slot mono">${slot}</div>` });

// 1 · Ciclo
hl('1-ciclo', 'ciclo', 'Ciclo', [
  sTitle(pt.ciclo.eyebrow, T2('Do lixo à colheita,', 'e de volta para a comunidade.'), '', { art: icon('ciclo', true) , sm: true }),
  ...pt.ciclo.steps.map((st) => sTitle(`Etapa ${st.n}`, st.title, st.text, { art: scene(st.k, true), size: 'h2' })),
  sTitle('O ciclo se replica ↻', T2('Não é', 'uma máquina.'), pt.ciclo.lead),
]);
// 2 · Protótipo
{
  const p = pt.prototipo;
  hl('2-prototipo', 'torre', 'Protótipo', [
    sTitle(p.eyebrow, T2('Começar simples.', 'Aprender rápido.'), p.lead, { art: icon('torre', true) , sm: true }),
    sTitle(p.honesty.label, T2('A Torre Rebrotar', 'está em desenho.'), p.honesty.text, { size: 'h2' }),
    sRows('', p.blueprint.title, p.blueprint.parts.map((x) => ({ k: x.label, chip: x.kind === 'rec' ? ['rec', 'Reciclado'] : ['cert', 'Certificado'] })), p.blueprint.note),
    sRows('', p.measure.title, p.measure.items.map((x) => ({ k: x.k, v: x.v })), `Números reais: ${p.measure.empty}`),
    sRows(pt.roadmap.eyebrow, pt.roadmap.title, pt.roadmap.steps.map((x) => ({ k: x.k, v: x.v, chip: x.state === 'done' ? ['cert', 'Feito'] : x.state === 'now' ? ['rec', 'Agora'] : null }))),
  ]);
}
// 3 · Oficina
{
  const fab = pt.ciclo.steps.find((x) => x.k === 'fabricacao'), prep = pt.ciclo.steps.find((x) => x.k === 'preparo');
  hl('3-oficina', 'oficina', 'Oficina', [
    sTitle(pt.visite.eyebrow, T2('A oficina fica', 'em Goianésia.'), pt.visite.text, { art: icon('oficina', true) , sm: true }),
    sTitle(`Etapa ${prep.n}`, prep.title, prep.text, { art: scene('preparo', true), size: 'h2' }),
    sTitle(`Etapa ${fab.n}`, T2('Camada', 'por camada.'), fab.text, { art: scene('fabricacao', true), size: 'h2' }),
    sRows('', pt.compromissos.b.title, pt.compromissos.b.items.map((t) => ({ t }))),
    sCta(T2('Venha', 'conhecer.'), 'Conhecer o protótipo, trazer plástico separado ou conversar sobre uma parceria: combine pelo WhatsApp.', 'Sticker de link aqui ↓'),
  ]);
}
// 4 · Cultivo
{
  const cul = pt.ciclo.steps.find((x) => x.k === 'cultivo'), fam = pt.participe.tabs.find((x) => x.id === 'familias');
  hl('4-cultivo', 'agua', 'Cultivo', [
    sTitle('Hidroponia', T2('Cultivar', 'autonomia.'), pt.problema.items[2].v, { art: icon('agua', true) , sm: true }),
    sTitle(`Etapa ${cul.n}`, cul.title, cul.text, { art: scene('cultivo', true), size: 'h2' }),
    sTitle(pt.compromissos.b.title, T2('O que toca a água', 'é seguro.'), pt.prototipo.blueprint.text, { size: 'h2' }),
    sCta(T2('Quer um sistema', 'de cultivo?'), fam.intro, 'Sticker de link aqui ↓'),
  ]);
}
// 5 · Comunidade (founders: original photos, as in feed post 05)
{
  const slides = [sTitle(pt.quem.eyebrow, T2('Gente daqui,', 'construindo com gente daqui.'), '', { art: icon('comunidade', true) , sm: true })];
  for (const person of pt.quem.people) {
    const ph = await photoURL(person.photo);
    slides.push({ pad: false, css: `.inset{padding:0 90px 340px} .inset .hd{margin-top:-1px;padding-top:44px} .ph{height:1000px;background:url('${ph}') ${person.photoPos ?? '50% 30%'}/cover}
      .body{margin-top:0;padding-top:30px} blockquote{font-family:Bricolage;font-weight:700;font-size:46px;line-height:1.16;letter-spacing:-.02em;margin-top:28px;color:var(--broto)}`,
      pre: '<div class="ph"></div>', html: `<span class="kick mono">${person.role}</span><h2 class="display">${person.name}</h2><blockquote>“${person.quote}”</blockquote>` });
  }
  slides.push(sRows('', pt.compromissos.a.title, pt.compromissos.a.items.map((t) => ({ t }))));
  slides.push(sRows(pt.quem.you.title, 'Três jeitos de participar', pt.participe.tabs.map((x) => ({ k: x.label, v: x.intro }))));
  slides.push(sCta(T2('Escolha por onde', 'entrar.'), pt.participe.lead, 'Sticker de link aqui ↓'));
  hl('5-comunidade', 'comunidade', 'Comunidade', slides);
}
// 6 · Código aberto
{
  const a = pt.aberto;
  hl('6-codigo-aberto', 'aberto', 'Código aberto', [
    sTitle(a.eyebrow, T2('Se funciona,', 'o conhecimento não fica trancado.'), a.lead, { art: icon('aberto', true), size: 'h2' , sm: true }),
    sRows('', 'O que vamos publicar', a.files.map((f) => ({ k: f.title, v: `${f.k} · ${f.v}`, chip: ['soon', a.soon] }))),
    sTitle('Uma rede', T2('Uma rede,', 'não uma franquia.'), a.network.text, { size: 'h2' }),
    sTitle('Licenças', T2('Aberto também', 'no papel.'), a.license, { size: 'h2' }),
  ]);
}

// ---------------- pinned triptych ----------------
// One 3240×1440 canvas cut into three 3:4 posts. Pinned side by side at the top of the profile they read as one image.
// Text keeps the feed margins inside each third (never crosses a seam); only the printed terrain runs across all three.
// Nothing in the top-right corners: Instagram draws its pin icon there.
const PW = W * 3;
const terrain = (() => {
  // ground line (y inside a 3240×560 box): a hill under the sprout, a dip in the middle, a rise on the right
  const d = 'M0 330 C 260 330, 330 200, 540 200 C 760 200, 840 300, 1100 330 C 1420 368, 1760 380, 2080 352 C 2380 326, 2560 250, 2760 250 C 2960 250, 3080 300, 3240 312 L 3240 560 L 0 560 Z';
  return `<svg class="terrain" viewBox="0 0 ${PW} 560" preserveAspectRatio="none">
    <defs>
      <linearGradient id="tg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${C.solar}"/><stop offset=".45" stop-color="${C.sol}"/><stop offset="1" stop-color="${C.broto}"/></linearGradient>
      <pattern id="tl" width="8" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="6.5" fill="#fff"/></pattern>
      <mask id="tm"><rect width="${PW}" height="560" fill="url(#tl)"/></mask>
    </defs>
    <path d="${d}" fill="${C.floresta}"/>
    <path d="${d}" fill="url(#tg)" mask="url(#tm)"/></svg>`;
})();
const PIN = { 'fixados/painel': page(PW, H, `
  .pane{position:absolute;top:0;width:${W}px;height:${H}px;padding:100px 88px 0}
  .p1{left:0} .p2{left:${W}px} .p3{left:${W * 2}px}
  .top{display:flex;justify-content:space-between;align-items:center;font-size:22px;color:var(--broto)}
  .top svg{height:54px;width:auto}
  .terrain{position:absolute;left:0;bottom:0;width:${PW}px;height:560px;z-index:2}
  .sprout{position:absolute;left:${540 - 330}px;top:${H - 560 + 200 - 640 + 95}px;width:660px;z-index:1}
  h1{font-size:132px;margin-top:290px} .layers{--lp:.05em;--lg:.022em;display:block}
  .sub{font-size:34px;line-height:1.35;margin-top:40px;opacity:.85;max-width:820px}
  .handle{text-transform:none;letter-spacing:.04em}`,
  `<div class="frame dark grain" style="width:${PW}px;height:${H}px">
    <div class="pane p1"><div class="top"><span>${lockH(true)}</span></div></div>
    <div class="sprout">${sym('ramp-dark')}</div>
    <div class="pane p2"><div class="top mono"><span>Projeto social · Goianésia–GO</span></div>
      <h1 class="display">Plástico que vira torre.</h1>
      <p class="sub">Do lixo à colheita, camada por camada.</p></div>
    <div class="pane p3"><div class="top mono"><span>Reciclagem · 3D · Hidroponia</span></div>
      <h1 class="display"><span class="layers">Torre que vira comida.</span></h1>
      <p class="sub">E conhecimento que vira rede.</p></div>
    ${terrain}</div>`) };

// ---------------- render ----------------
const only = process.argv[2] ?? '';
// JPEG (q92): Instagram re-encodes uploads as JPEG anyway, and PNG bloats on the grain texture
await render({ ...F, ...S, ...HLS, ...PIN }, { out: OUT, src: path.join(OUT, 'src'), only, transparent: ['stories/moldura-bastidores'], scale: 2 });
// cut the triptych into the three posts (left → right)
const PINNED = ['fixados/1-esquerda', 'fixados/2-meio', 'fixados/3-direita'];
if (!only || 'fixados/painel'.includes(only)) {
  for (const [i, n] of PINNED.entries()) await sharp(path.join(OUT, 'fixados/painel.png')).extract({ left: i * W, top: 0, width: W, height: H }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `${n}.png`));
  console.log('✓ fixados: 3 posts');
}

// profile assets: avatar + highlight covers come from the brand kit
fs.mkdirSync(path.join(OUT, 'perfil'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'destaques'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'reels'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'brand/export/avatar-floresta-1080.png'), path.join(OUT, 'perfil/foto-de-perfil.png'));
const HL = { ciclo: '1-ciclo', torre: '2-prototipo', oficina: '3-oficina', agua: '4-cultivo', comunidade: '5-comunidade', aberto: '6-codigo-aberto' };
for (const [k, name] of Object.entries(HL)) fs.copyFileSync(path.join(ROOT, `brand/social/ig-highlight-${k}.png`), path.join(OUT, `destaques/${name}.png`));
fs.copyFileSync(path.join(ROOT, 'brand/motion/rebrotar-intro-1080x1920.mp4'), path.join(OUT, 'reels/reel-01-abertura.mp4'));

// profile preview: how the grid reads once all 9 posts are up (newest first)
if (!only || 'preview'.includes(only)) {
  const covers = [...PINNED, ...Object.keys(F).filter((n) => n.endsWith('/01')).reverse()].map((n) => pathToFileURL(path.join(OUT, `${n}.png`)).href);
  const hl = Object.entries(HL).map(([k, n]) => [pathToFileURL(path.join(OUT, `destaques/${n}.png`)).href, { ciclo: 'Ciclo', torre: 'Protótipo', oficina: 'Oficina', agua: 'Cultivo', comunidade: 'Comunidade', aberto: 'Código aberto' }[k]]);
  const bio = fs.readFileSync(path.join(OUT, 'perfil/bio.txt'), 'utf8').trim();
  await render({ 'previa-do-perfil': page(1080, 2900, `
    body{background:#fff;color:#111;font-family:Inter} .wrap{padding:60px 40px}
    .hd{display:flex;align-items:center;gap:60px} .av{width:230px;height:230px;border-radius:50%;background:url('${pathToFileURL(path.join(OUT, 'perfil/foto-de-perfil.png')).href}') center/cover}
    .h{font-size:44px;font-weight:600} .st{display:flex;gap:46px;margin-top:20px;font-size:30px;color:#333}
    .nm{font-size:32px;font-weight:600;margin-top:36px} .bio{font-size:31px;line-height:1.4;white-space:pre-line;margin-top:6px} .lnk{font-size:31px;color:#00376b;margin-top:6px}
    .hl{display:flex;gap:30px;margin-top:44px} .hl div{text-align:center;font-size:24px;width:150px} .hl i{display:block;width:140px;height:140px;border-radius:50%;margin:0 auto 12px;border:3px solid #ddd;background-size:cover;background-position:center}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:50px} .grid i{aspect-ratio:3/4;background-size:cover;background-position:center;position:relative} .pin{position:absolute;top:12px;right:14px;font-size:26px;font-style:normal;filter:grayscale(1) brightness(3)}`,
    `<div class="wrap"><div class="hd"><div class="av"></div><div><div class="h">${HANDLE.slice(1)}</div><div class="st"><span><b>${covers.length}</b> posts</span><span><b>—</b> seguidores</span></div></div></div>
     <div class="nm">Rebrotar · Hidroponia e 3D</div><div class="bio">${esc(bio)}</div><div class="lnk">rebrotar-mauve.vercel.app</div>
     <div class="hl">${hl.map(([u, l]) => `<div><i style="background-image:url('${u}')"></i>${l}</div>`).join('')}</div></div>
     <div class="grid">${covers.map((u, i) => `<i style="background-image:url('${u}')">${i < 3 ? '<b class="pin">📌</b>' : ''}</i>`).join('')}</div>`) }, { out: OUT, src: path.join(OUT, 'src'), scale: 2 });
}
