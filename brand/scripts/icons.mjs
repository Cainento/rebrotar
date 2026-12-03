// Rebrotar icon set — simple silhouettes (0..120 box) filled with print layers, like the logo.
// Used for Instagram highlight covers and on the site.

const quad = (p, q, w) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
  const nx = (-dy / l) * (w / 2), ny = (dx / l) * (w / 2);
  return `M${p[0] + nx} ${p[1] + ny}L${q[0] + nx} ${q[1] + ny}L${q[0] - nx} ${q[1] - ny}L${p[0] - nx} ${p[1] - ny}Z`;
};
const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const rrect = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const poly = (pts) => 'M' + pts.map(p => p.join(' ')).join('L') + 'Z';

function ring(cx, cy, r0, r1, a0, a1, steps = 60) {
  const pts = [];
  for (let i = 0; i <= steps; i++) { const a = a0 + (a1 - a0) * (i / steps); pts.push([cx + r1 * Math.cos(a), cy + r1 * Math.sin(a)]); }
  for (let i = steps; i >= 0; i--) { const a = a0 + (a1 - a0) * (i / steps); pts.push([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a)]); }
  return poly(pts.map(([x, y]) => [x.toFixed(2), y.toFixed(2)]));
}

const D = Math.PI / 180;

export const ICONS = {
  // open cycle with an arrow head
  ciclo: () => {
    const a1 = 250 * D, r = 37, cx = 60, cy = 62;
    const tip = [cx + r * Math.cos(a1 + 0.42), cy + r * Math.sin(a1 + 0.42)];
    const o = [cx + 51 * Math.cos(a1), cy + 51 * Math.sin(a1)];
    const i = [cx + 23 * Math.cos(a1), cy + 23 * Math.sin(a1)];
    return [ring(cx, cy, 30, 44, -60 * D, a1), poly([o, tip, i].map(p => p.map(v => v.toFixed(2))))];
  },
  // hydroponic tower: column with alternating pods
  torre: () => [
    rrect(51, 10, 18, 100, 5),
    rrect(30, 24, 24, 14, 7), rrect(66, 44, 24, 14, 7),
    rrect(30, 64, 24, 14, 7), rrect(66, 84, 24, 14, 7),
    rrect(38, 104, 44, 10, 5),
  ],
  // print head (hot end) laying a line
  oficina: () => [
    rrect(34, 12, 52, 34, 6),
    rrect(44, 46, 32, 18, 3),
    poly([[48, 64], [72, 64], [60, 86]]),
    rrect(18, 98, 84, 10, 5),
  ],
  // three people
  comunidade: () => [
    circle(32, 46, 11), circle(60, 36, 13), circle(88, 46, 11),
    rrect(16, 62, 32, 40, 14), rrect(42, 54, 36, 52, 16), rrect(72, 62, 32, 40, 14),
  ],
  // </>
  aberto: () => [
    quad([42, 32], [16, 60], 12), quad([16, 60], [42, 88], 12), circle(16, 60, 6),
    quad([78, 32], [104, 60], 12), quad([104, 60], [78, 88], 12), circle(104, 60, 6),
    quad([69, 22], [51, 98], 11),
  ],
  // water drop
  agua: () => ['M60 10C60 10 26 52 26 74a34 34 0 0 0 68 0C94 52 60 10 60 10Z'],
};

// a leaf from (x,y), length len, angle deg (0 = right, -90 = up)
function leafAt(x, y, len, deg, w = 0.42) {
  const a = deg * D, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
  const pts = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, h = len * w * 0.5 * Math.sin(Math.PI * Math.pow(t, 0.8)); pts.push([x + dx * len * t + nx * h, y + dy * len * t + ny * h]); }
  for (let i = 24; i >= 0; i--) { const t = i / 24, h = len * w * 0.5 * Math.sin(Math.PI * Math.pow(t, 0.8)); pts.push([x + dx * len * t - nx * h, y + dy * len * t - ny * h]); }
  return poly(pts.map(p => p.map(v => v.toFixed(2))));
}

// Larger scenes for the cycle story (0..120 box)
export const SCENES = {
  coleta: () => [ // a bottle
    rrect(47, 6, 26, 11, 4),
    rrect(51, 16, 18, 12, 3),
    'M38 58Q38 34 52 27L68 27Q82 34 82 58Z',
    rrect(38, 52, 44, 62, 11),
  ],
  preparo: () => { // shredded flakes
    const flakes = [
      [[22, 34], [40, 28], [44, 42], [26, 46]], [[56, 18], [72, 24], [64, 36]], [[80, 36], [98, 30], [100, 46], [84, 50]],
      [[30, 60], [48, 56], [50, 72], [34, 74]], [[60, 50], [78, 56], [70, 70], [56, 66]], [[86, 64], [102, 68], [92, 82]],
      [[18, 86], [34, 82], [30, 98]], [[44, 88], [62, 84], [66, 100], [48, 104]], [[74, 92], [92, 90], [96, 108], [78, 110]],
    ];
    return flakes.map(f => poly(f));
  },
  fabricacao: () => [ // print head laying layers of a part
    rrect(34, 6, 52, 26, 6), rrect(44, 32, 32, 14, 3), poly([[50, 46], [70, 46], [60, 62]]),
    rrect(30, 70, 60, 9, 4.5), rrect(28, 82, 64, 9, 4.5), rrect(26, 94, 68, 9, 4.5), rrect(24, 106, 72, 9, 4.5),
  ],
  cultivo: () => [ // tower with plants growing from its pods
    rrect(53, 40, 14, 72, 5),
    rrect(30, 58, 25, 11, 5.5), rrect(65, 80, 25, 11, 5.5), rrect(40, 108, 40, 9, 4.5),
    leafAt(34, 59, 28, -150, 0.5), leafAt(36, 59, 24, -95, 0.5),
    leafAt(86, 81, 28, -30, 0.5), leafAt(84, 81, 24, -85, 0.5),
    leafAt(58, 41, 36, -140, 0.5), leafAt(62, 41, 36, -40, 0.5),
  ],
  aprendizado: () => [ // people around, connected
    circle(60, 22, 12), rrect(42, 38, 36, 30, 14),
    circle(22, 70, 10), rrect(8, 84, 28, 26, 12),
    circle(98, 70, 10), rrect(84, 84, 28, 26, 12),
    quad([46, 60], [30, 76], 5), quad([74, 60], [90, 76], 5), quad([36, 100], [84, 100], 5),
  ],
};
