// storyboard-sketch: free, offline, hand-drawn storyboard panels.
// rough.js (sketchy shapes) + perfect-freehand (tapered pencil limbs) + SVG paper/graphite/watercolor filters.
// Usage: node sketch.cjs <spec.json> <outdir>   -> outdir/panels/*.svg, *.png (if Chrome found), outdir/board.html
// All coordinates are in percent of the 16:9 frame: x 0..100 (left→right), y 0..100 (top→bottom).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DEPS = process.env.SKETCH_DEPS || path.join(__dirname, 'node_modules');
const rough = require(path.join(DEPS, 'roughjs'));
const { getStroke } = require(path.join(DEPS, 'perfect-freehand'));
const W = 1600, H = 900, G = rough.generator();
const INK = '#2c2c30', BLUE = '#2f6fd6', RED = '#d23b2f';
let seed = 1, SAFE = false;
const px = x => x * W / 100, py = y => y * H / 100;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R = a => a * Math.PI / 180;

// ---------- primitives ----------
function rp(drawable, extra = '') {
  return G.toPaths(drawable).map(p =>
    `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || 'none'}" stroke-linecap="round" ${extra}/>`).join('');
}
const o = (opt = {}) => ({ roughness: 1.3, bowing: 1.2, stroke: INK, strokeWidth: 1.8, seed: seed++, ...opt });
const line = (x1, y1, x2, y2, opt) => rp(G.line(x1, y1, x2, y2, o(opt)));
const rect = (x, y, w, h, opt) => rp(G.rectangle(x, y, w, h, o(opt)));
const ell = (x, y, w, h, opt) => rp(G.ellipse(x, y, w, h, o(opt)));
const poly = (pts, opt) => rp(G.polygon(pts, o(opt)));
const lin = (pts, opt) => rp(G.linearPath(pts, o(opt)));
const curve = (pts, opt) => rp(G.curve(pts, o(opt)));
function pen(pts, size = 3, color = INK, extra = '') { // tapered freehand stroke
  const s = getStroke(pts, { size, thinning: 0.3, smoothing: 0.6, streamline: 0.4, simulatePressure: true, last: true });
  if (!s.length) return '';
  const d = s.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('') + 'Z';
  return `<path d="${d}" fill="${color}" ${extra}/>`;
}
const seg = (a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
function wash(inner, color, op = 0.55) { return `<g filter="url(#F-wc)" opacity="${op}" fill="${color}" stroke="${color}">${inner}</g>`; }
function txt(x, y, s, size = 30, color = INK, anchor = 'start', extra = '') {
  return String(s).split('\n').map((l, i) =>
    `<text x="${x}" y="${y + i * size * 1.05}" font-family="Inter,system-ui,sans-serif" font-weight="600" font-size="${Math.round(size * .74)}" fill="${color}" text-anchor="${anchor}" ${extra}>${esc(l)}</text>`).join('');
}

// ---------- figures ----------
const POSES = {
  stand:   { lean: 0,  head: 0,   ua: [8, -8],   fa: [5, -5],   th: [3, -3],   sh: [0, 0] },
  walk:    { lean: 6,  head: 0,   ua: [-28, 30], fa: [-12, 55], th: [28, -22], sh: [4, -42] },
  trudge:  { lean: 14, head: 28,  ua: [-12, 14], fa: [-6, 20],  th: [20, -15], sh: [2, -30] },
  sit:     { lean: -4, head: 5,   ua: [20, 14],  fa: [72, 62],  th: [86, 84],  sh: [4, -2] },
  slump:   { lean: -22, head: -18, ua: [10, 5],  fa: [55, 40],  th: [78, 80],  sh: [8, 2] },
  offer:   { lean: 8,  head: 5,   ua: [62, -6],  fa: [78, -2],  th: [3, -3],   sh: [0, 0] },
  hold:    { lean: 2,  head: 8,   ua: [12, -8],  fa: [100, -4], th: [3, -3],   sh: [0, 0] },
  phone:   { lean: 6,  head: 32,  ua: [16, 10],  fa: [128, 120], th: [3, -3],  sh: [0, 0] },
  wipe:    { lean: 12, head: 24,  ua: [34, -6],  fa: [168, -2], th: [3, -3],   sh: [0, 0] },
  sitphone:{ lean: 4,  head: 30,  ua: [18, 12],  fa: [120, 110], th: [86, 84], sh: [4, -2] },
  sitreach:{ lean: 10, head: 0,   ua: [60, 14],  fa: [75, 62],  th: [86, 84],  sh: [4, -2] },
  hunch:   { lean: 22, head: 10,  ua: [30, 20],  fa: [40, 30],  th: [6, -4],   sh: [0, 0] },
};
// h = figure height in % of frame height, (x,y) = feet position (y = ground line under the feet)
function figure(e) {
  const P = { ...POSES[e.pose || 'stand'], ...(e.poseOverride || {}) };
  const f = e.facing === -1 ? -1 : 1, U = py(e.h || 40), kid = e.kid, old = e.old;
  if (old) { P.lean += 12; P.head += 10; }
  const L = kid ? { sh: .24, th: .24, to: .27, ne: .04, hr: .09, ua: .15, fa: .14 } : { sh: .25, th: .25, to: .30, ne: .05, hr: .066, ua: .17, fa: .16 };
  const dir = (a, len) => [Math.sin(R(a)) * f * len * U, Math.cos(R(a)) * len * U];
  const add = (p, d) => [p[0] + d[0], p[1] + d[1]];
  // build from hip at origin, then shift so lowest foot sits on (x,y)
  const hip = [0, 0];
  const knees = P.th.map(a => add(hip, dir(a, L.th)));
  const feet = P.sh.map((a, i) => add(knees[i], dir(a, L.sh)));
  const sho = add(hip, [Math.sin(R(P.lean)) * f * L.to * U, -Math.cos(R(P.lean)) * L.to * U]);
  const neckTop = add(sho, [Math.sin(R(P.lean + P.head)) * f * L.ne * U, -Math.cos(R(P.lean + P.head)) * L.ne * U]);
  const hc = add(neckTop, [Math.sin(R(P.lean + P.head)) * f * L.hr * U * .95, -Math.cos(R(P.lean + P.head)) * L.hr * U * .95]);
  const elb = P.ua.map(a => add(sho, dir(a, L.ua)));
  const hands = P.fa.map((a, i) => add(elb[i], dir(a, L.fa)));
  const low = Math.max(...feet.map(p => p[1])), ox = px(e.x), oy = py(e.y) - low;
  const T = p => [p[0] + ox, p[1] + oy];
  const sw = Math.max(1.4, U / 150), lw = Math.max(2.6, U / 48);
  const ghost = e.ghost ? ` opacity="${e.ghost === true ? .42 : e.ghost}"` : '';
  let out = '', col = '';
  // torso: side-view mannequin bean (chest forward, back curve), coat/dress extend toward the knees
  const up = [Math.sin(R(P.lean)) * f, -Math.cos(R(P.lean))], fw = [Math.cos(R(P.lean)) * f, Math.sin(R(P.lean))];
  const k = kid ? .85 : 1, at = (b, a, c) => [b[0] + fw[0] * a * U * k + up[0] * c * U, b[1] + fw[1] * a * U * k + up[1] * c * U];
  let tp = [at(sho, .02, .015), at(sho, .06, -.07), at(hip, .05, .12), at(hip, .05, 0), at(hip, -.055, -.01), at(hip, -.05, .13), at(sho, -.055, -.06), at(sho, -.025, .015)];
  if (e.coat || e.dress) { const d = e.dress ? .95 : .6, kn = knees.map(p => [p[0] * d, p[1] * d]); tp = [tp[0], tp[1], at(hip, .06, .1), [kn[0][0] + fw[0] * .05 * U, kn[0][1]], [kn[1][0] - fw[0] * .07 * U, kn[1][1]], at(hip, -.06, .1), tp[6], tp[7]]; }
  const tq = tp.map(T);
  // limbs: far side first (index 1), then torso, then near side (index 0)
  const limb = (a, b, c, m = 1) => pen([...seg(T(a), T(b), 4), ...seg(T(b), T(c), 4).slice(1)], lw * m);
  const limbCol = (a, b, c) => pen([...seg(T(a), T(b), 4), ...seg(T(b), T(c), 4).slice(1)], lw * 3.2, e.color);
  if (e.color) {
    col += limbCol(hip, knees[1], feet[1]) + limbCol(sho, elb[1], hands[1]);
    col += `<polygon points="${tq.map(p => p.join(',')).join(' ')}"/>` + limbCol(hip, knees[0], feet[0]) + limbCol(sho, elb[0], hands[0]);
    const H0 = T(hc); col += `<ellipse cx="${H0[0]}" cy="${H0[1]}" rx="${L.hr * U}" ry="${L.hr * U * 1.15}"/>`;
    out += wash(col, e.color, e.washOpacity ?? .6);
  }
  if (!e.noShadow) { const fx = feet.map(p => T(p)[0]), gy = py(e.y); out += rp(G.ellipse((Math.min(...fx) + Math.max(...fx)) / 2, gy + 2, Math.max(...fx) - Math.min(...fx) + U * .18, U * .035, o({ stroke: 'none', fill: '#666', fillStyle: 'hachure', hachureGap: Math.max(3, U / 80), fillWeight: .7, hachureAngle: -30 }))); }
  out += limb(hip, knees[1], feet[1], 1.6) + limb(sho, elb[1], hands[1]);
  out += curve([...tq, tq[0], tq[1]], { strokeWidth: sw * 1.2, roughness: .9 });
  out += limb(hip, knees[0], feet[0], 1.6) + limb(sho, elb[0], hands[0], 1.15);
  feet.forEach(p => { const q = T(p); out += pen([q, [q[0] + f * .05 * U, q[1]]], lw * 1.1); });
  hands.forEach(p => { const q = T(p); out += ell(q[0], q[1], .035 * U, .035 * U, { strokeWidth: sw * .8, roughness: .8 }); });
  // head
  const H0 = T(hc), hr = L.hr * U;
  out += ell(H0[0], H0[1], hr * 2, hr * 2.3, { strokeWidth: sw * 1.1, roughness: .9 });
  out += pen(seg(T(sho), T(neckTop), 3), lw * .9);
  // nose tick + eye shows facing (storyboard convention)
  const tilt = R(P.lean + P.head);
  const nx = H0[0] + f * hr * Math.cos(tilt) * .98 + Math.sin(tilt) * f * hr * .15, ny = H0[1] + hr * .15 + Math.sin(tilt) * hr * .3;
  out += pen([[nx - f * 2, ny - hr * .25], [nx + f * hr * .18, ny], [nx - f * 1, ny + hr * .1]], sw * 1.3);
  if (U > py(18)) out += `<circle cx="${H0[0] + f * hr * .45}" cy="${H0[1] - hr * .12 + Math.sin(tilt) * hr * .35}" r="${sw * 1.1}" fill="${INK}"/>`;
  if (e.face === 'smile' && U > py(25)) out += curve([[H0[0] + f * hr * .25, H0[1] + hr * .45], [H0[0] + f * hr * .5, H0[1] + hr * .6], [H0[0] + f * hr * .75, H0[1] + hr * .42]], { strokeWidth: sw });
  // hair / headwear
  const hair = e.hair;
  if (hair === 'long') out += pen([[H0[0] + f * hr * .2, H0[1] - hr * 1.1], [H0[0] - f * hr * .9, H0[1] - hr * .6], [H0[0] - f * hr * 1.1, H0[1] + hr * .6], [H0[0] - f * hr * .8, H0[1] + hr * 1.6]], lw * 1.5);
  if (hair === 'bun') out += ell(H0[0] - f * hr * .8, H0[1] - hr * .9, hr * .9, hr * .8, { strokeWidth: sw, fill: INK, fillStyle: 'hachure', hachureGap: 3 });
  if (hair === 'short') out += pen([[H0[0] - f * hr * .9, H0[1] - hr * .2], [H0[0] - f * hr * .3, H0[1] - hr * 1.15], [H0[0] + f * hr * .7, H0[1] - hr * .85]], lw * 1.4);
  if (hair === 'cap') { out += pen([[H0[0] - f * hr, H0[1] - hr * .4], [H0[0], H0[1] - hr * 1.2], [H0[0] + f * hr, H0[1] - hr * .5]], lw * 1.3) + line(H0[0] + f * hr * .6, H0[1] - hr * .5, H0[0] + f * hr * 1.6, H0[1] - hr * .4, { strokeWidth: sw * 1.5 }); }
  if (hair === 'hood') out += ell(H0[0] - f * hr * .1, H0[1] + hr * .1, hr * 2.6, hr * 2.8, { strokeWidth: sw });
  if (old && !hair) out += pen([[H0[0] - f * hr, H0[1]], [H0[0] - f * hr * .7, H0[1] - hr * .6]], lw * .9);
  if (e.cane) { const hd = T(hands[0]); out += line(hd[0], hd[1], hd[0] + f * U * .03, py(e.y), { strokeWidth: sw * 1.4 }); }
  if (e.bag) { const s = T(sho), hp = T(hip); out += rect(hp[0] - f * U * .09, hp[1] - U * .06, U * .09, U * .11, { strokeWidth: sw }) + line(s[0], s[1], hp[0] - f * U * .05, hp[1] - U * .06, { strokeWidth: sw * .8 }); }
  if (e.holds) out += prop({ type: e.holds, x: (T(hands[0])[0]) / W * 100, y: T(hands[0])[1] / H * 100, s: U / py(40), color: e.holdsColor, sun: e.sun });
  if (e.label) out += callout(e.label, H0[0], H0[1] - hr * 1.5, e.labelDir);
  return `<g${ghost}>${out}</g>`;
}

// head-and-shoulders close-up. x,y = centre of head; h = head height in % of frame
function bust(e) {
  const hh = py(e.h || 40), hw = hh * .78, cx = px(e.x), cy = py(e.y), f = e.facing || 0, sw = Math.max(2, hh / 110);
  let out = '', ghost = e.ghost ? ` opacity="${e.ghost === true ? .42 : e.ghost}"` : '';
  const sh = [[cx - hw * 1.5, H + 10], [cx - hw * 1.25, cy + hh * .85], [cx - hw * .3, cy + hh * .62], [cx + hw * .3, cy + hh * .62], [cx + hw * 1.25, cy + hh * .85], [cx + hw * 1.5, H + 10]];
  if (e.color) out += wash(`<polygon points="${sh.map(p => p.join(',')).join(' ')}"/><ellipse cx="${cx}" cy="${cy}" rx="${hw / 2 * 1.05}" ry="${hh / 2 * 1.05}"/>`, e.color, e.washOpacity ?? .55);
  out += curve(sh, { strokeWidth: sw * 1.1 });
  out += line(cx - hw * .22, cy + hh * .38, cx - hw * .24, cy + hh * .64, { strokeWidth: sw }) + line(cx + hw * .22, cy + hh * .38, cx + hw * .24, cy + hh * .64, { strokeWidth: sw });
  out += ell(cx, cy, hw, hh, { strokeWidth: sw * 1.2, roughness: 1 });
  if (e.expr === 'back') { out += ell(cx, cy - hh * .05, hw * .98, hh * .9, { strokeWidth: 1, fill: INK, fillStyle: 'hachure', hachureGap: Math.max(4, hh / 60), stroke: 'none' }); if (e.label) out += callout(e.label, cx + hw * .6, cy - hh * .55); return `<g${ghost}>${out}</g>`; }
  {
  const fx = cx + f * hw * .18, ey = cy - hh * .02, ex = hw * .2, ex2 = f ? hw * .14 : ex;
  const ex1 = fx - ex, exR = fx + ex2;
  const x = e.expr || 'neutral';
  const eye = (xx) => x === 'closed' || x === 'sleep' ? curve([[xx - hw * .07, ey], [xx, ey + hh * .03], [xx + hw * .07, ey]], { strokeWidth: sw })
    : `<circle cx="${xx}" cy="${ey}" r="${sw * 1.9}" fill="${INK}"/>` + (x === 'teary' ? pen([[xx + 3, ey + hh * .05], [xx + 4, ey + hh * .14]], sw * 1.6, BLUE) : '');
  out += eye(ex1) + eye(exR);
  const brow = { sad: [6, -6], teary: [6, -6], tired: [3, -3], worried: [6, -6], smile: [-2, 2], neutral: [0, 0], closed: [0, 0], sleep: [2, -2], hopeful: [4, -2] }[x] || [0, 0];
  out += line(ex1 - hw * .09, ey - hh * .1 + brow[1], ex1 + hw * .08, ey - hh * .1 - brow[1] * .2 - (brow[0] > 0 ? 6 : 0), { strokeWidth: sw * 1.3 });
  out += line(exR - hw * .08, ey - hh * .1 - (brow[0] > 0 ? 6 : 0), exR + hw * .09, ey - hh * .1 + brow[1], { strokeWidth: sw * 1.3 });
  out += pen([[fx + f * hw * .04, ey + hh * .04], [fx + f * hw * .1, ey + hh * .17], [fx - hw * .02, ey + hh * .19]], sw * 1.5);
  const my = cy + hh * .28, mw = hw * .16;
  const mouth = { smile: [[fx - mw, my - 4], [fx, my + 8], [fx + mw, my - 4]], hopeful: [[fx - mw, my], [fx, my + 4], [fx + mw, my - 2]], sad: [[fx - mw, my + 6], [fx, my - 3], [fx + mw, my + 6]], teary: [[fx - mw, my + 6], [fx, my - 3], [fx + mw, my + 6]], worried: [[fx - mw, my + 3], [fx, my], [fx + mw, my + 4]] }[x] || [[fx - mw, my], [fx, my + 1], [fx + mw, my]];
  out += curve(mouth, { strokeWidth: sw * 1.3 });
  if (x === 'sleep') out += txt(cx + hw * .7, cy - hh * .5, 'z z', hh * .2, INK);
  }
  const hair = e.hair;
  if (hair === 'short') out += rp(G.arc(cx, cy - hh * .05, hw * 1.04, hh * .98, Math.PI * 1.05, Math.PI * 1.95, false, o({ strokeWidth: sw * 3 })));
  if (hair === 'long') out += curve([[cx - hw * .48, cy + hh * .6], [cx - hw * .55, cy - hh * .2], [cx, cy - hh * .56], [cx + hw * .55, cy - hh * .2], [cx + hw * .5, cy + hh * .6]], { strokeWidth: sw * 3 });
  if (hair === 'bun') out += ell(cx, cy - hh * .58, hw * .45, hh * .22, { strokeWidth: sw, fill: INK, fillStyle: 'hachure', hachureGap: 4 });
  if (hair === 'grey') out += curve([[cx - hw * .5, cy - hh * .05], [cx - hw * .42, cy - hh * .35], [cx - hw * .2, cy - hh * .45]], { strokeWidth: sw * 2.2, stroke: '#888' }) + curve([[cx + hw * .5, cy - hh * .05], [cx + hw * .42, cy - hh * .35], [cx + hw * .2, cy - hh * .45]], { strokeWidth: sw * 2.2, stroke: '#888' }) + line(cx - hw * .2, cy + hh * .05 - hh * .15, cx - hw * .3, cy - hh * .2, { strokeWidth: sw * .6 });
  if (e.hand === 'eyes') out += ell(ex1 - hw * .02, ey + hh * .05, hw * .38, hh * .26, { strokeWidth: sw * 1.4, fill: '#f4efe4', fillStyle: 'solid' }) + line(ex1 - hw * .1, ey + hh * .2, ex1 - hw * .35, H, { strokeWidth: sw * 1.4 });
  if (e.label) out += callout(e.label, cx + hw * .6, cy - hh * .55);
  return `<g${ghost}>${out}</g>`;
}

// ---------- props (x,y = bottom-centre on the ground unless noted; s = scale) ----------
function prop(e) {
  const x = px(e.x), y = py(e.y), s = e.s || 1, c = e.color, sw = 1.8;
  const u = v => v * s;
  let out = '', col = '';
  switch (e.type) {
    case 'cup': { const w = u(22), h = u(30); if (c) col = `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}"/>`; out += poly([[x - w / 2, y - h], [x + w / 2, y - h], [x + w * .38, y], [x - w * .38, y]], { strokeWidth: 1.5 }) + line(x - w * .6, y - h, x + w * .6, y - h, { strokeWidth: 2.4 }); if (e.sun) { const sx = x, sy = y - h * .45, r = w * .17; out += `<circle cx="${sx}" cy="${sy}" r="${r}" fill="#e8913a" opacity=".85"/>`; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; out += line(sx + Math.cos(a) * r * 1.4, sy + Math.sin(a) * r * 1.4, sx + Math.cos(a) * r * 2.1, sy + Math.sin(a) * r * 2.1, { stroke: '#e8913a', strokeWidth: 1.4, roughness: .5 }); } }
      if (e.steam) out += pen([[x - 3, y - h - 6], [x + 4, y - h - 16], [x - 2, y - h - 28]], 2, '#777'); break; }
    case 'tickets': { const w = u(26), h = u(14); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 1.4 }) + rect(x - w / 2 + 5, y - h - 6, w, h, { strokeWidth: 1.4 }); break; }
    case 'phone': { const w = u(e.w ? px(e.w) : 26), h = w * 1.9; out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2.2, fill: '#f4efe4', fillStyle: 'solid' }); if (e.text) out += txt(x, y - h + h * .35, e.text, Math.max(14, w * .16), e.textColor || INK, 'middle'); break; }
    case 'paper': { const w = px(e.w || 10), h = w * 1.3; if (c) col = `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}"/>`; out += poly([[x - w / 2, y - h], [x + w / 2, y - h * 1.02], [x + w / 2 + 3, y], [x - w / 2, y + 2]], { strokeWidth: 1.8, fill: '#fbf8f0', fillStyle: 'solid' }); if (e.text) out += txt(x, y - h * .78, e.text, Math.max(18, w * .13), e.textColor || RED, 'middle'); for (let i = 0; i < 5; i++) out += line(x - w * .38, y - h * .45 + i * h * .09, x + w * (.38 - (i == 4 ? .2 : 0)), y - h * .45 + i * h * .09, { strokeWidth: 1, roughness: 2 }); break; }
    case 'bench': { const w = px(e.w || 14), h = u(70); out += line(x - w / 2, y - h * .55, x + w / 2, y - h * .55, { strokeWidth: 3 }) + line(x - w / 2, y - h, x + w / 2, y - h, { strokeWidth: 2.4 }) + line(x - w * .42, y - h * .55, x - w * .42, y) + line(x + w * .42, y - h * .55, x + w * .42, y) + line(x - w * .45, y - h, x - w * .42, y - h * .55) + line(x + w * .45, y - h, x + w * .42, y - h * .55); break; }
    case 'bus_shelter': { const w = px(e.w || 30), h = py(e.h || 45); out += line(x - w / 2, y, x - w / 2, y - h, { strokeWidth: 2.4 }) + line(x + w / 2, y, x + w / 2, y - h, { strokeWidth: 2.4 }) + poly([[x - w / 2 - 15, y - h], [x + w / 2 + 15, y - h], [x + w / 2 + 5, y - h - 18], [x - w / 2 - 5, y - h - 18]], { strokeWidth: 2 }) + rect(x - w / 2 + 10, y - h * .95, w * .3, h * .55, { strokeWidth: 1.2, roughness: 2 }) + txt(x - w / 2 + 10 + w * .15, y - h * .8, 'BUS', 26, INK, 'middle'); break; }
    case 'car': { const w = px(e.w || 34), h = w * .36, f = e.facing === -1 ? -1 : 1; const b = [[x - w / 2, y - h * .25], [x - w / 2, y - h * .6], [x - f * w * .25, y - h * .62], [x - f * w * .12, y - h], [x + f * w * .2, y - h], [x + f * w * .33, y - h * .62], [x + w / 2, y - h * .55], [x + w / 2, y - h * .25]]; if (c) col = `<polygon points="${b.map(p => p.join(',')).join(' ')}"/>`; out += lin([...b, b[0]], { strokeWidth: 2.2 }); out += lin([[x - f * w * .2, y - h * .62], [x - f * w * .1, y - h * .92], [x + f * w * .18, y - h * .92], [x + f * w * .28, y - h * .62], [x - f * w * .2, y - h * .62]], { strokeWidth: 1.5 }); out += ell(x - w * .3, y - h * .22, h * .45, h * .45, { strokeWidth: 2.4 }) + ell(x + w * .3, y - h * .22, h * .45, h * .45, { strokeWidth: 2.4 }); break; }
    case 'car_window': { const w = px(e.w || 60), h = py(e.h || 60); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 6, roughness: 1.6 }) + line(x - w / 2, y - h * .35, x + w / 2, y - h * .38, { strokeWidth: 3 }); for (let i = 0; i < 6; i++) out += line(x - w / 2 + 20 + i * 40, y - h + 10, x - w / 2 + 50 + i * 40, y - h + 40, { strokeWidth: 1, stroke: '#888', roughness: 2 }); break; }
    case 'table': { const w = px(e.w || 22), h = u(e.h ? py(e.h) : 80); out += line(x - w / 2, y - h, x + w / 2, y - h, { strokeWidth: 4 }) + line(x - w * .42, y - h, x - w * .42, y, { strokeWidth: 2.4 }) + line(x + w * .42, y - h, x + w * .42, y, { strokeWidth: 2.4 }); break; }
    case 'counter': { const w = px(e.w || 50), h = py(e.h || 30); out += `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="#f6f1e6"/>` + rect(x - w / 2, y - h, w, h, { strokeWidth: 2.2, fill: '#999', fillStyle: 'hachure', hachureGap: 14, hachureAngle: -50, fillWeight: .8 }) + line(x - w / 2 - 10, y - h, x + w / 2 + 10, y - h, { strokeWidth: 4 }); break; }
    case 'espresso': { const w = u(90), h = u(110); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2 }) + rect(x - w * .3, y - h * .6, w * .6, h * .25, { strokeWidth: 1.4 }) + line(x - w * .1, y - h * .35, x - w * .1, y - h * .25); break; }
    case 'door': { const w = px(e.w || 10), h = py(e.h || 50); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2.2 }) + ell(x + w * .32, y - h * .48, 8, 8); if (e.text) out += txt(x, y - h * .8, e.text, 24, INK, 'middle'); break; }
    case 'window': { const w = px(e.w || 12), h = py(e.h || 14); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 1.6 }) + line(x, y - h, x, y, { strokeWidth: 1.2 }) + line(x - w / 2, y - h / 2, x + w / 2, y - h / 2, { strokeWidth: 1.2 }); break; }
    case 'building': { const w = px(e.w || 20), h = py(e.h || 60); if (c) col = `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}"/>`; out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2 }); const cols = Math.max(2, Math.round(w / 70)), rows = Math.max(2, Math.round(h / 90)); for (let i = 0; i < cols; i++) for (let j = 0; j < rows - 1; j++) out += rect(x - w / 2 + (i + .25) * w / cols, y - h + (j + .3) * h / rows, w / cols * .5, h / rows * .45, { strokeWidth: 1.1, roughness: 1.6 }); break; }
    case 'tree': { const h = py(e.h || 40); if (c) col = `<ellipse cx="${x}" cy="${y - h * .7}" rx="${h * .3}" ry="${h * .32}"/>`; out += line(x, y, x, y - h * .5, { strokeWidth: 4 }) + ell(x, y - h * .7, h * .6, h * .62, { strokeWidth: 1.6, roughness: 2.6 }); break; }
    case 'lamp': { const h = py(e.h || 60); out += line(x, y, x, y - h, { strokeWidth: 3 }) + line(x, y - h, x + 30, y - h + 6, { strokeWidth: 3 }) + ell(x + 34, y - h + 12, 20, 10); break; }
    case 'cafe_table': { const w = u(80), h = u(70); out += ell(x, y - h, w, w * .22, { strokeWidth: 2 }) + line(x, y - h, x, y, { strokeWidth: 2.4 }) + line(x - w * .25, y, x + w * .25, y); break; }
    case 'tray': { const w = u(80); out += poly([[x - w / 2, y - 10], [x + w / 2, y - 10], [x + w / 2 - 6, y], [x - w / 2 + 6, y]], { strokeWidth: 1.6 }); break; }
    case 'lunch_table': { const w = px(e.w || 40), h = u(60); out += `<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="6" fill="#f6f1e6"/>` + line(x - w / 2, y - h, x + w / 2, y - h, { strokeWidth: 4 }) + line(x - w * .45, y - h, x - w * .45, y, { strokeWidth: 2 }) + line(x + w * .45, y - h, x + w * .45, y, { strokeWidth: 2 }) + line(x - w / 2, y - h * .45, x + w / 2, y - h * .45, { strokeWidth: 2.4 }); break; }
    case 'card_reader': { const w = u(70), h = u(110); out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2.2, fill: '#f6f1e6', fillStyle: 'solid' }) + rect(x - w * .38, y - h * .9, w * .76, h * .32, { strokeWidth: 1.6 }); if (e.text) out += txt(x, y - h * .68, e.text, Math.max(16, w * .2), e.textColor || RED, 'middle'); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out += rect(x - w * .3 + i * w * .22, y - h * .45 + j * h * .13, w * .14, h * .08, { strokeWidth: 1, roughness: 1.5 }); break; }
    case 'hand': { const f = e.facing === -1 ? -1 : 1, r = u(40); if (c) col = `<ellipse cx="${x}" cy="${y - r}" rx="${r}" ry="${r * .8}"/><rect x="${x - f * r * 3 - (f < 0 ? 0 : 0)}" y="${y - r * 1.4}" width="${r * 3}" height="${r * 1.2}" transform="${f < 0 ? '' : `translate(${0},0)`}"/>`; out += ell(x, y - r, r * 2, r * 1.6, { strokeWidth: 2 }); for (let k = 0; k < 4; k++) out += pen([[x + f * r * .7, y - r * 1.5 + k * r * .3], [x + f * r * 1.6, y - r * 1.6 + k * r * .32]], 5); out += pen([[x + f * r * .3, y - r * .3], [x + f * r * 1.1, y - r * .1]], 5) + line(x - f * r * .9, y - r * 1.2, x - f * r * 3.2, y - r * 1.3, { strokeWidth: 2.2 }) + line(x - f * r * .9, y - r * .5, x - f * r * 3.2, y - r * .3, { strokeWidth: 2.2 }); break; }
    case 'photo': { const w = px(e.w || 8), h = w * 1.25; out += rect(x - w / 2, y - h, w, h, { strokeWidth: 2.4 }) + rect(x - w * .38, y - h * .92, w * .76, h * .78, { strokeWidth: 1 }) + ell(x, y - h * .6, w * .3, w * .36, { strokeWidth: 1.2 }) + rp(G.arc(x, y - h * .18, w * .6, w * .4, Math.PI, Math.PI * 2, false, o({ strokeWidth: 1.2 }))); if (c) col = `<rect x="${x - w * .38}" y="${y - h * .92}" width="${w * .76}" height="${h * .78}"/>`; break; }
    case 'crosswalk': { const y0 = py(e.y0 || 60), y1 = py(e.y1 || 100), n = e.n || 7; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + .55) / n; const xa = v => W * (.5 + (v - .5) * 1); out += poly([[W * .05 + i * 0, y0 + (y1 - y0) * t0], [W * .95, y0 + (y1 - y0) * t0], [W * .95, y0 + (y1 - y0) * t1], [W * .05, y0 + (y1 - y0) * t1]].map(([a, b]) => [a, b]), { strokeWidth: 1.2, roughness: 1.6 }); } break; }
    case 'crowd': { // n faint pedestrians along a ground line
      const n = e.n || 6; let r = ''; const poses = ['walk', 'stand', 'walk', 'phone', 'walk', 'trudge'];
      for (let i = 0; i < n; i++) r += figure({ x: e.x + (i - (n - 1) / 2) * (e.spread || 8) + ((i * 37) % 5 - 2), y: e.y + ((i * 13) % 3 - 1) * (e.jitter ?? 1.2), h: (e.h || 22) * (0.88 + ((i * 29) % 7) / 30), pose: poses[(i + (e.offset || 0)) % 6], facing: (i * 7 + (e.offset || 0)) % 3 ? 1 : -1, ghost: e.ghost ?? .35, hair: ['short', 'long', 'cap', 'bun', '', 'hood'][i % 6], color: e.colors ? e.colors[i % e.colors.length] : undefined });
      return r;
    }
    default: return '';
  }
  return (c ? wash(col, c, e.washOpacity ?? .55) : '') + (e.ghost ? `<g opacity="${e.ghost === true ? .42 : e.ghost}">${out}</g>` : out);
}

// ---------- annotations ----------
function callout(s, x, y, dir = 1) { const tx = x + dir * 70, ty = y - 50; return line(x, y, tx, ty + 6, { stroke: RED, strokeWidth: 1.4 }) + txt(tx + dir * 6, ty, s, 28, RED, dir > 0 ? 'start' : 'end'); }
function arrow(e) { // camera / subject movement arrow, blue pencil
  const a = [px(e.from[0]), py(e.from[1])], b = [px(e.to[0]), py(e.to[1])], col = e.color === 'red' ? RED : BLUE;
  const mid = [(a[0] + b[0]) / 2 + (e.bend || 0) * (b[1] - a[1]) * .3, (a[1] + b[1]) / 2 - (e.bend || 0) * (b[0] - a[0]) * .3];
  const ang = Math.atan2(b[1] - mid[1], b[0] - mid[0]), L = 26;
  let out = curve([a, mid, b], { stroke: col, strokeWidth: 3.2, roughness: .9 });
  out += line(b[0], b[1], b[0] - L * Math.cos(ang - .45), b[1] - L * Math.sin(ang - .45), { stroke: col, strokeWidth: 3.2 }) + line(b[0], b[1], b[0] - L * Math.cos(ang + .45), b[1] - L * Math.sin(ang + .45), { stroke: col, strokeWidth: 3.2 });
  if (e.label) out += txt(mid[0], mid[1] - 14, e.label, 30, col, 'middle');
  return out;
}
function frame(e) { // end-frame / push-in box
  const x = px(e.x), y = py(e.y), w = px(e.w), h = py(e.h), col = e.color === 'red' ? RED : BLUE;
  return rect(x, y, w, h, { stroke: col, strokeWidth: 2.4, strokeLineDash: [14, 10], roughness: 1 }) + (e.label ? txt(x + 8, y - 10, e.label, 28, col) : '');
}
function street(e) { // one-point perspective street: vanishing point + kerbs + horizon
  const vp = [px(e.vp[0]), py(e.vp[1])]; let out = '';
  if (e.horizon !== false) out += line(0, vp[1], W, vp[1], { strokeWidth: 1, stroke: '#9a9a9a', roughness: .6 });
  (e.edges || [-40, -10, 110, 140]).forEach(xb => { out += line(vp[0], vp[1], px(xb), H, { strokeWidth: 1.6, roughness: .8 }); });
  return e.ghost ? `<g opacity="${e.ghost}">${out}</g>` : out;
}
function ground(e) { return line(0, py(e.y), W, py(e.y) + (e.tilt || 0), { strokeWidth: e.w || 2, roughness: 1.4 }); }

function element(e) {
  switch (e.type) {
    case 'figure': return figure(e);
    case 'bust': return bust(e);
    case 'arrow': return arrow(e);
    case 'frame': return frame(e);
    case 'street': return street(e);
    case 'ground': return ground(e);
    case 'text': return txt(px(e.x), py(e.y), e.text, e.size || 32, e.color === 'red' ? RED : e.color === 'blue' ? BLUE : e.color || INK, e.anchor || 'start');
    case 'line': return line(px(e.from[0]), py(e.from[1]), px(e.to[0]), py(e.to[1]), { strokeWidth: e.w || 1.8 });
    case 'rect': return (e.color ? wash(`<rect x="${px(e.x)}" y="${py(e.y)}" width="${px(e.w)}" height="${py(e.h)}"/>`, e.color, e.washOpacity ?? .5) : '') + (e.noline ? '' : rect(px(e.x), py(e.y), px(e.w), py(e.h), { strokeWidth: e.sw || 1.8 }));
    case 'wash': return wash(`<polygon points="${e.points.map(p => px(p[0]) + ',' + py(p[1])).join(' ')}"/>`, e.color, e.opacity ?? .45);
    case 'shade': return rp(G.polygon(e.points.map(p => [px(p[0]), py(p[1])]), o({ stroke: 'none', fill: '#555', fillStyle: 'hachure', hachureGap: e.gap || 9, hachureAngle: e.angle ?? -45, fillWeight: .9 })));
    case 'label': return callout(e.text, px(e.x), py(e.y), e.dir || 1);
    case 'dots': { // many small blobs: sheep, lanterns, birds, people seen from above. points [[x,y]...], r (% of width), ar (aspect), fill (hex), ghost
      const r = px(e.r || .6); let out = '';
      for (const [a, b] of e.points) out += ell(px(a), py(b), r * 2 * (e.ar || 1.3), r * 2, { strokeWidth: e.sw || 1.1, roughness: 1.2, fill: e.fill || undefined, fillStyle: e.fill ? 'solid' : undefined });
      return e.ghost ? `<g opacity="${e.ghost === true ? .42 : e.ghost}">${out}</g>` : out; }
    case 'ellipse': return (e.color ? wash(`<ellipse cx="${px(e.x)}" cy="${py(e.y)}" rx="${px(e.w) / 2}" ry="${py(e.h) / 2}"/>`, e.color, e.washOpacity ?? .45) : '') + (e.noline ? '' : ell(px(e.x), py(e.y), px(e.w), py(e.h), { strokeWidth: e.sw || 1.8 }));
    case 'outline': { const pts = e.points.map(p => [px(p[0]), py(p[1])]); const out = lin(e.open ? pts : [...pts, pts[0]], { strokeWidth: e.sw || 1.8, stroke: e.stroke === 'red' ? RED : e.stroke === 'blue' ? BLUE : (e.stroke || INK), strokeLineDash: e.dash ? [12, 9] : undefined }); return e.ghost ? `<g opacity="${e.ghost}">${out}</g>` : out; }
    default: return prop(e);
  }
}

// ---------- panel ----------
const FONT = (() => { try { const f = w => fs.readFileSync(path.join(DEPS, `@fontsource/inter/files/inter-latin-${w}-normal.woff2`)).toString('base64'); return [400, 600, 700].map(w => `@font-face{font-family:Inter;font-weight:${w};src:url(data:font/woff2;base64,${f(w)}) format('woff2')}`).join(''); } catch { return ''; } })();
function defs(withFont) {
  return `<defs>${withFont && FONT ? `<style>${FONT}</style>` : ''}
<filter id="F-paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .32  0 0 0 0 .29  0 0 0 0 .24  0 0 0 .09 0"/></filter>
<filter id="F-graphite" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="7" result="g"/><feDisplacementMap in="SourceGraphic" in2="g" scale="2.2" result="d"/><feComposite in="d" in2="g" operator="in" result="grain"/><feBlend in="d" in2="grain" mode="multiply"/></filter>
<filter id="F-wc" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="11" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="16" result="d"/><feGaussianBlur in="d" stdDeviation="1.6" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="5" result="p"/><feColorMatrix in="p" type="saturate" values="0" result="pg"/><feComposite in="b" in2="pg" operator="arithmetic" k1="0" k2="1" k3="-.18" k4="0"/></filter>
</defs>`;
}
function panel(shot, i, withFont = true) {
  seed = (shot.seed || 1000) + i * 97;
  const body = (shot.elements || []).map(element).join('');
  const r = rect(10, 10, W - 20, H - 20, { strokeWidth: 3, roughness: .9 });
  let safe = '';
  if (SAFE && shot.safeX !== false) { const sw = H * 9 / 16, cx = Math.min(W - sw / 2 - 12, Math.max(sw / 2 + 12, px(shot.safeX ?? 50))); safe = `<rect x="${cx - sw / 2}" y="14" width="${sw}" height="${H - 28}" fill="none" stroke="#8a8478" stroke-width="2" stroke-dasharray="6 9" opacity=".7"/>` + txt(cx - sw / 2 + 8, H - 26, '9:16', 24, '#8a8478'); }
  const tag = txt(30, 56, shot.id || String(i + 1), 44, INK) + (shot.shot ? txt(W - 30, 56, shot.shot, 34, RED, 'end') : '');
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs(withFont)}
<rect width="${W}" height="${H}" fill="${shot.bg || '#f6f1e6'}"/><rect width="${W}" height="${H}" filter="url(#F-paper)"/>
<g filter="url(#F-graphite)">${body}</g>${shot.clean ? '' : safe + r + tag}</svg>`;
  return svg;
}
// inline version for the board: unique filter ids per panel
const inlineSvg = (shot, i) => panel(shot, i, false).replace(/F-(paper|graphite|wc)/g, `F$1${i}`).replace(/ width="1600" height="900"/, '');

// ---------- board ----------
function board(spec, svgs) {
  const shots = spec.shots;
  const beats = [...new Set(shots.map(s => s.beat || ''))];
  const cards = beats.map(b => `<section><h2>${esc(b)}</h2><div class="grid">${shots.map((s, i) => [s, i]).filter(([s]) => (s.beat || '') === b).map(([s, i]) => `
<figure id="p${i}"><div class="pn">${svgs[i]}</div><figcaption><div class="meta"><b>${esc(s.id)}</b>${[s.shot, s.lens, s.camera, s.dur].filter(Boolean).map(m => `<span>${esc(m)}</span>`).join('')}</div>
<p>${esc(s.action || '')}</p>${s.sound ? `<p class="snd">Sound: ${esc(s.sound)}</p>` : ''}${s.notes ? `<p class="nt">${esc(s.notes)}</p>` : ''}</figcaption></figure>`).join('')}</div></section>`).join('');
  const total = shots.reduce((a, s) => a + (parseFloat(s.dur) || 0), 0);
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(spec.title)}</title>
<meta name="claude:search" content="${esc(spec.search || 'A hand-drawn pencil storyboard: rough sketch thumbnails of each shot of a short film with shot size, camera move, timing, action and sound notes under every panel. Looks like a director\'s sketchbook with blue camera arrows and red callouts.')}">
<style>
${FONT}
:root{color-scheme:light dark;--bg:light-dark(#f7f7f8,#141416);--card:light-dark(#ffffff,#1e1e21);--ink:light-dark(#18181b,#ececef);--mute:light-dark(#5f6168,#a1a1aa);--acc:light-dark(#18181b,#ececef);--line:light-dark(#e4e4e7,#2e2e33)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
header{padding:28px 16px 8px;max-width:1240px;margin:auto}
h1{font:700 clamp(30px,4.5vw,44px)/1.1 Inter,sans-serif;letter-spacing:-.02em;margin:0}
h2{font:600 22px/1.25 Inter,sans-serif;letter-spacing:-.01em;margin:32px 0 10px;color:var(--ink)}
header p{max-width:70ch;color:var(--mute);margin:8px 0}
.stats{display:flex;flex-wrap:wrap;gap:8px 20px;margin:10px 0;font-size:15px}.stats b{font:700 20px Inter,sans-serif;color:var(--ink);margin-right:4px}
main{max-width:1240px;margin:auto;padding:0 16px 60px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:18px}
figure{margin:0;background:var(--card);border:1px solid var(--line);border-radius:6px;overflow:hidden}
.pn svg{display:block;width:100%;height:auto}
figcaption{padding:10px 14px 14px}
.meta{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline}.meta b{font:700 17px Inter,sans-serif;margin-right:4px}
.meta span{font-size:13px;border:1px solid var(--line);border-radius:20px;padding:1px 9px;color:var(--mute)}
figcaption p{margin:8px 0 0}.snd{font-size:14px;color:var(--mute)}.nt{font:500 14px/1.45 Inter,sans-serif;color:var(--mute)}
.key{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;color:var(--mute)}.key i{font-style:normal;font-weight:700}
.sec p{max-width:75ch}.sw{display:flex;flex-wrap:wrap;gap:10px 18px;margin:12px 0}.sw span{display:flex;align-items:center;gap:8px;font-size:15px}.sw i{width:34px;height:34px;border-radius:50%;display:inline-block;border:1px solid var(--line)}.sw small{color:var(--mute);margin-left:2px}
.pr{background:var(--card);border:1px solid var(--line);border-radius:6px;margin:12px 0;padding:10px 14px}.prh{display:flex;justify-content:space-between;align-items:center;gap:10px}.pr pre{white-space:pre-wrap;font:14px/1.5 ui-monospace,Menlo,monospace;margin:8px 0 0}
button{font:inherit;font-size:14px;min-height:40px;padding:0 16px;border-radius:20px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}button:focus-visible{outline:2px solid var(--acc)}
footer{max-width:1240px;margin:auto;padding:0 16px 40px;font-size:14px;color:var(--mute)}
</style></head><body><header><h1>${esc(spec.title)}</h1>${spec.logline ? `<p>${esc(spec.logline)}</p>` : ''}
<div class="stats"><span><b>${shots.length}</b>panels</span>${total ? `<span><b>${total.toFixed(0)}s</b>running time</span>` : ''}${spec.format ? `<span><b>${esc(spec.format)}</b></span>` : ''}</div>
<div class="key"><span><i style="color:${BLUE}">Blue</i> camera or subject move</span><span><i style="color:${RED}">Red</i> notes and shot size</span><span><i style="color:${BLUE}">Dashed blue box</i> end frame of a push</span>${spec.safe916 ? '<span><i>Gray dashed box</i> 9:16 crop for TikTok/Reels</span>' : ''}${spec.keyExtra ? `<span>${esc(spec.keyExtra)}</span>` : ''}</div></header>
<main>${(spec.sections || []).map(sec => `<section class="sec"><h2>${esc(sec.title)}</h2>${(sec.body || '').split('\n\n').map(t => `<p>${esc(t)}</p>`).join('')}${sec.swatches ? `<div class="sw">${sec.swatches.map(w => `<span><i style="background:${esc(w.hex)}"></i>${esc(w.name)}<small>${esc(w.hex)}</small></span>`).join('')}</div>` : ''}${sec.images ? `<div class="grid">${sec.images.map(im => { let b = ''; try { b = fs.readFileSync(im.src).toString('base64'); } catch { } return `<figure><img alt="${esc(im.caption)}" style="display:block;width:100%;height:auto" src="data:image/jpeg;base64,${b}"><figcaption><p>${esc(im.caption)}</p></figcaption></figure>`; }).join('')}</div>` : ''}${(sec.prompts || []).map((pr, k) => `<div class="pr"><div class="prh"><b>${esc(pr.label)}</b><button type="button" data-c="${k}">Copy</button></div><pre>${esc(pr.text)}</pre></div>`).join('')}</section>`).join('')}${cards}</main><footer>${esc(spec.footer || 'Rough composition sketches drawn in code, zero generation credits. Approve framing here before any image or video generation.')}</footer><script>{for(const b of document.querySelectorAll('.prh button'))b.addEventListener('click',async()=>{const t=b.closest('.pr').querySelector('pre').textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Select and copy'}setTimeout(()=>b.textContent='Copy',1800)})}</script></body></html>`;
}

// ---------- main ----------
if (require.main === module) {
  const [specPath, outDir] = process.argv.slice(2);
  if (!specPath || !outDir) { console.error('usage: node sketch.cjs spec.json outdir [--no-png]'); process.exit(1); }
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8')); SAFE = !!spec.safe916;
  const pdir = path.join(outDir, 'panels'); fs.mkdirSync(pdir, { recursive: true });
  const inl = [];
  spec.shots.forEach((s, i) => {
    const name = `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}`;
    fs.writeFileSync(path.join(pdir, name + '.svg'), panel(s, i, true));
    inl.push(inlineSvg(s, i));
  });
  fs.writeFileSync(path.join(outDir, 'board.html'), board(spec, inl));
  if (!process.argv.includes('--no-png')) {
    const chrome = ['google-chrome', 'chromium', 'chromium-browser'].find(c => { try { cp.execSync(`which ${c}`, { stdio: 'ignore' }); return true; } catch { return false; } });
    if (chrome) for (const f of fs.readdirSync(pdir).filter(f => f.endsWith('.svg'))) {
      const png = path.join(pdir, f.replace('.svg', '.png'));
      cp.execSync(`${chrome} --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=${W},${H} --screenshot="${png}" "file://${path.resolve(pdir, f)}"`, { stdio: 'ignore' });
    }
    else console.error('No Chrome found: SVGs written, PNGs skipped.');
    // Heavy panels (thousands of dots) bloat board.html: embed those as JPEG instead of inline SVG.
    let heavy = 0;
    if (chrome) spec.shots.forEach((s, i) => {
      if (inl[i].length < 400000) return;
      const name = `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}`, jpg = path.join(pdir, name + '.jpg');
      cp.execSync(`${chrome} --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=${W},${H} --screenshot="${jpg}" "file://${path.resolve(pdir, name + '.svg')}"`, { stdio: 'ignore' });
      inl[i] = `<img alt="Panel ${esc(s.id)}" style="display:block;width:100%;height:auto" src="data:image/jpeg;base64,${fs.readFileSync(jpg).toString('base64')}">`; heavy++;
    });
    // shot.photo: an approved start frame (jpg path) replaces the sketch on the board, so the board shows exactly what will be animated.
    spec.shots.forEach((s, i) => { if (s.photo && fs.existsSync(s.photo)) { inl[i] = `<img alt="Start frame ${esc(s.id)}" style="display:block;width:100%;height:auto" src="data:image/jpeg;base64,${fs.readFileSync(s.photo).toString('base64')}">`; heavy++; } });
    if (heavy) fs.writeFileSync(path.join(outDir, 'board.html'), board(spec, inl));
  }
  console.log(`wrote ${spec.shots.length} panels + board.html to ${outDir}`);
}
module.exports = { panel, board, element };
