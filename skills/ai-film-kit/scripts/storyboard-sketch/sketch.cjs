// storyboard-sketch v2: free, offline, hand-drawn storyboard panels (+ pro value mode, 3D sets and cameras).
// rough.js (sketchy shapes) + perfect-freehand (tapered pencil limbs) + SVG paper/graphite/watercolor filters.
// Usage: node sketch.cjs <spec.json> <outdir>   -> outdir/panels/*.svg, *.png (if Chrome found), outdir/board.html
// All coordinates are in percent of the 16:9 frame: x 0..100 (left→right), y 0..100 (top→bottom).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const DEPS = process.env.SKETCH_DEPS || path.join(__dirname, 'node_modules');
const rough = require(path.join(DEPS, 'roughjs'));
const { getStroke } = require(path.join(DEPS, 'perfect-freehand'));
const W = 1600, H = 900, G = rough.generator();
const INK = '#2c2c30', BLUE = '#2f6fd6', RED = '#d23b2f';
let seed = 1, SAFE = false, SETS = {}, STYLE = '';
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
    if (!PRO) out += wash(col, e.color, e.washOpacity ?? .6);
  }
  if (!e.noShadow) { const fx = feet.map(p => T(p)[0]), gy = py(e.y); out += rp(G.ellipse((Math.min(...fx) + Math.max(...fx)) / 2, gy + 2, Math.max(...fx) - Math.min(...fx) + U * .18, U * .035, o({ stroke: 'none', fill: '#666', fillStyle: 'hachure', hachureGap: Math.max(3, U / 80), fillWeight: .7, hachureAngle: -30 }))); }
  if (PRO) { // mannequin with volume: tube limbs (ink contour + value fill), far side darker
    const tube = (a, b, c, wd, v) => { const pts = [...seg(T(a), T(b), 4), ...seg(T(b), T(c), 4).slice(1)]; return pen(pts, wd + sw * 2.6, INK) + pen(pts, wd, v); };
    const near = e.color || V[1], far = V[Math.min(5, (V.indexOf(near) >= 0 ? V.indexOf(near) : 2) + 1)];
    out += tube(hip, knees[1], feet[1], lw * 3.4, far) + tube(sho, elb[1], hands[1], lw * 2.6, far);
    out += `<polygon points="${tq.map(p => p.join(',')).join(' ')}" fill="${near}"/>` + curve([...tq, tq[0], tq[1]], { strokeWidth: sw * 2, roughness: .6 });
    out += tube(hip, knees[0], feet[0], lw * 3.4, near) + tube(sho, elb[0], hands[0], lw * 2.6, near);
  } else {
  out += limb(hip, knees[1], feet[1], 1.6) + limb(sho, elb[1], hands[1]);
  out += curve([...tq, tq[0], tq[1]], { strokeWidth: sw * 1.2, roughness: .9 });
  out += limb(hip, knees[0], feet[0], 1.6) + limb(sho, elb[0], hands[0], 1.15);
  }
  feet.forEach(p => { const q = T(p); out += pen([q, [q[0] + f * .05 * U, q[1]]], lw * 1.1); });
  hands.forEach(p => { const q = T(p); out += ell(q[0], q[1], .035 * U, .035 * U, { strokeWidth: sw * .8, roughness: .8 }); });
  // head
  const H0 = T(hc), hr = L.hr * U;
  if (PRO) out += `<ellipse cx="${H0[0]}" cy="${H0[1]}" rx="${hr}" ry="${hr * 1.15}" fill="${e.skin !== undefined ? toneOf(e.skin) : V[1]}"/>`;
  out += ell(H0[0], H0[1], hr * 2, hr * 2.3, { strokeWidth: sw * (PRO ? 2 : 1.1), roughness: .9 });
  if (PRO && e.hair === 'curls') for (let k = 0; k < 9; k++) { const a = R(170 + k * 25 - (f < 0 ? 0 : 10)); out += ell(H0[0] + Math.cos(a) * hr * .95, H0[1] + Math.sin(a) * hr * 1.05, hr * .55, hr * .5, { strokeWidth: sw, fill: V[4], fillStyle: 'solid', roughness: 1.2 }); }
  if (PRO && e.hair === 'wavy') out += rp(G.arc(H0[0] - f * hr * .1, H0[1] - hr * .1, hr * 2.15, hr * 2.2, Math.PI * 1.05, Math.PI * 1.98, true, o({ stroke: INK, strokeWidth: sw, fill: V[4], fillStyle: 'solid' })));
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
  const hh = py(e.h || 40), hw = hh * .78, cx = px(e.x), cy = py(e.y), f = e.facing || 0, sw = Math.max(2, hh / 110) * (PRO ? 1.25 : 1);
  let out = '', ghost = e.ghost ? ` opacity="${e.ghost === true ? .42 : e.ghost}"` : '';
  const back = e.expr === 'back';
  const sh = [[cx - hw * 1.55 + f * hw * .15, H + 10], [cx - hw * 1.3 + f * hw * .2, cy + hh * .88], [cx - hw * .35, cy + hh * .64], [cx + hw * .35, cy + hh * .64], [cx + hw * 1.3 + f * hw * .2, cy + hh * .88], [cx + hw * 1.55 + f * hw * .15, H + 10]];
  // head: egg (wide cranium, tapered jaw), jaw shifts with the turn
  const jx = cx + f * hw * .12, head = [[cx, cy - hh * .5], [cx + hw * .47, cy - hh * .3], [cx + hw * .5, cy + hh * .02], [jx + hw * .4 + Math.max(0, -f) * hw * .07, cy + hh * .26], [jx + hw * .2 + f * hw * .05, cy + hh * .46], [jx + f * hw * .05, cy + hh * .5], [jx - hw * .2 + f * hw * .05, cy + hh * .46], [jx - hw * .4 - Math.max(0, f) * hw * .07, cy + hh * .26], [cx - hw * .5, cy + hh * .02], [cx - hw * .47, cy - hh * .3]];
  const headD = 'M' + head.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
  const shD = sh.map(p => p.join(',')).join(' ');
  const backD = `M${cx - hw * .5} ${cy}a${hw * .5} ${hh * .52} 0 1 0 ${hw} 0a${hw * .5} ${hh * .52} 0 1 0 ${-hw} 0Z`;
  const headUse = back ? Array.from({ length: 24 }, (_, i) => [cx + Math.cos(i / 24 * Math.PI * 2) * hw * .52, cy + Math.sin(i / 24 * Math.PI * 2) * hh * .53]) : head;
  if (PRO) out += `<polygon points="${shD}" fill="#f7f6f2"/><path d="${back ? backD : headD}" fill="#f7f6f2"/>`;
  if (PRO) { // value pass: local tone of clothes + skin, silhouette for foreground OTS shoulders
    const tSkin = e.silhouette ? 4 : (e.skin ?? (e.color ? (typeof e.color === 'string' && e.color.startsWith('#') ? 2 : 2) : 1));
    out += marker(sh, e.silhouette ? 5 : (e.cloth ?? 3), { angle: -60 }) + marker(headUse, back ? 5 : tSkin, { angle: -70, gap: 12 });
    if (e.shade && !back) { const id = `hc${PANEL}_${CLIPN++}`, s = e.shade, xm = cx + f * hw * .12; out += `<clipPath id="${id}"><path d="${headD}"/></clipPath><g clip-path="url(#${id})">` + marker([[xm + s * hw * .08, cy - hh], [xm + s * hw, cy - hh], [xm + s * hw, cy + hh], [xm + s * hw * .02, cy + hh]], 2, { angle: 30, gap: 9, flat: .55 }) + `</g>`; }
  } else if (e.color) out += wash(`<polygon points="${shD}"/><path d="${headD}"/>`, e.color, e.washOpacity ?? .55);
  out += curve(sh, { strokeWidth: sw * 1.3 });
  out += line(cx - hw * .22 + f * hw * .1, cy + hh * .47, cx - hw * .24, cy + hh * .64, { strokeWidth: sw }) + line(cx + hw * .22 + f * hw * .1, cy + hh * (f < 0 ? .4 : .47), cx + hw * .24, cy + hh * .64, { strokeWidth: sw });
  out += back ? ell(cx, cy, hw * 1.04, hh * 1.06, { strokeWidth: sw * 1.4, roughness: .7 }) : rp(G.curve([...head, head[0], head[1]], o({ strokeWidth: sw * 1.4, roughness: .7 })));
  // ear on the far side of the turn
  if (!back && Math.abs(f) > .2) { const ex0 = cx - Math.sign(f) * hw * .48; out += rp(G.arc(ex0, cy + hh * .05, hw * .14, hh * .2, Math.sign(f) > 0 ? Math.PI * .5 : -Math.PI * .5, Math.sign(f) > 0 ? Math.PI * 1.5 : Math.PI * .5, false, o({ strokeWidth: sw }))); }
  const hair = e.hair;
  const curls = (rows, a0, a1, dark) => { let s = ''; for (let r = 0; r < rows; r++) { const n = 9 + r * 2; for (let k = 0; k <= n; k++) { const a = R(a0 + (a1 - a0) * k / n), rr = 1 - r * .16, x = cx + Math.cos(a) * hw * .5 * rr, y = cy - hh * .08 + Math.sin(a) * hh * .52 * rr, s0 = hw * (.13 - r * .015); s += ell(x, y, s0 * 1.2, s0, { strokeWidth: sw * .9, roughness: 1.4, fill: dark, fillStyle: 'solid' }); } } return s; };
  if (back) {
    if (hair === 'curls') out += curls(3, 180, 360, V[4]) + curls(2, 0, 180, V[4]);
    else if (PRO) out += marker(headUse, 5, { gap: 8, angle: 70 }) + curve([[cx - hw * .4, cy - hh * .3], [cx - hw * .1, cy - hh * .45], [cx + hw * .3, cy - hh * .38]], { strokeWidth: sw, stroke: V[3] });
    else out += marker(head.slice(0, 8), 4, { gap: 10 });
    if (e.label) out += callout(e.label, cx + hw * .6, cy - hh * .55);
    return `<g${ghost}>${out}</g>`;
  }
  const fx = cx + f * hw * .2, ey = cy - hh * .02, ex = hw * .19 * (1 - Math.abs(f) * .25);
  const ex1 = fx - ex * (f > 0 ? .8 : 1.1), exR = fx + ex * (f < 0 ? .8 : 1.1), x = e.expr || 'neutral';
  const eyeOpen = { stare: 1.5, shout: 1.3, determined: .7, sad: .9, teary: .9 }[x] || 1;
  const eye = (xx, near) => {
    if (x === 'laugh') return curve([[xx - hw * .08, ey + hh * .02], [xx, ey - hh * .025], [xx + hw * .08, ey + hh * .02]], { strokeWidth: sw * 1.5 });
    if (x === 'closed' || x === 'sleep') return curve([[xx - hw * .07, ey], [xx, ey + hh * .03], [xx + hw * .07, ey]], { strokeWidth: sw * 1.2 });
    const r = hw * .055 * (near ? 1 : .85);
    let s = `<ellipse cx="${xx}" cy="${ey}" rx="${r * 1.15}" ry="${r * 1.25 * eyeOpen}" fill="#fbfaf6" stroke="${INK}" stroke-width="${sw * .8}"/><circle cx="${xx + f * r * .3}" cy="${ey + r * .1}" r="${r * .62}" fill="${INK}"/><circle cx="${xx + f * r * .3 - r * .2}" cy="${ey - r * .15}" r="${r * .18}" fill="#fff"/>`;
    s += curve([[xx - r * 1.4, ey - r * .55 * eyeOpen], [xx, ey - r * 1.45 * eyeOpen], [xx + r * 1.4, ey - r * .55 * eyeOpen]], { strokeWidth: sw * 1.3, roughness: .5 }); // upper lid weight
    if (x === 'teary') s += pen([[xx + r, ey + r * 1.2], [xx + r * 1.3, ey + hh * .16], [xx + r * 1.1, ey + hh * .2]], sw * 2, BLUE);
    return s; };
  out += eye(ex1, f <= 0) + eye(exR, f >= 0);
  const B = { sad: [10, -4], teary: [10, -4], worried: [8, -4], tired: [3, -3], smile: [-3, 2], hopeful: [6, -2], determined: [-10, 6], shout: [-12, 8], stare: [4, 4], sleep: [2, -2] }[x] || [0, 0];
  const arch = { smile: .035, laugh: .045, hopeful: .03, stare: .03, neutral: .015 }[x] || 0; // relaxed brows curve up in the middle
  const by = ey - hh * (.13 + arch), bw = hw * .12, ia = B[0] * hh / 400; // inner-end lift (+ = up = sad), angry pulls inner end down
  const outer = by + ia * .2 - B[1] * hh / 600, mid = by - arch * hh - ia * .4;
  out += pen([[ex1 - bw, outer], [ex1, mid], [ex1 + bw, by - ia]], sw * 2.2) + pen([[exR - bw, by - ia], [exR, mid], [exR + bw, outer]], sw * 2.2);
  out += pen([[fx + f * hw * .02, ey + hh * .04], [fx + f * hw * .1 + hw * .02, ey + hh * .17], [fx - hw * .03, ey + hh * .19]], sw * 1.6);
  const my = cy + hh * .29, mw = hw * .15;
  if (x === 'shout') out += ell(fx, my + hh * .02, mw * 1.6, hh * .13, { strokeWidth: sw * 1.4, fill: V[5], fillStyle: 'solid' });
  else if (x === 'laugh') out += `<path d="M${fx - mw * 1.4} ${my - hh * .03}Q${fx} ${my + hh * .01} ${fx + mw * 1.4} ${my - hh * .03}Q${fx + mw * .9} ${my + hh * .13} ${fx} ${my + hh * .13}Q${fx - mw * .9} ${my + hh * .13} ${fx - mw * 1.4} ${my - hh * .03}Z" fill="${V[5]}" stroke="${INK}" stroke-width="${sw * 1.2}" stroke-linejoin="round"/>`;
  else { // mouth: [half width, lift of the corners, drop of the middle], all relative to the head so it reads at any size
    const [w, up, down] = { smile: [1.35, .04, .03], hopeful: [1.05, .018, .012], sad: [1, -.03, -.02], teary: [1, -.032, -.02], worried: [.9, -.014, -.008], determined: [1, -.008, -.004] }[x] || [1, 0, .004];
    const pts = [-1, -.5, 0, .5, 1].map(t => [fx + t * w * mw, my + hh * (down - (up + down) * t * t)]);
    out += pen(pts, sw * 1.7);
    if (x === 'smile') out += line(fx - w * mw * 1.12, my - hh * .055, fx - w * mw * 1.02, my - hh * .025, { strokeWidth: sw * .9 }) + line(fx + w * mw * 1.12, my - hh * .055, fx + w * mw * 1.02, my - hh * .025, { strokeWidth: sw * .9 }); }
  if (x === 'sleep') out += txt(cx + hw * .7, cy - hh * .5, 'z z', hh * .2, INK);
  if (hair === 'curls') out += curls(2, 195, 345, V[4]) + (PRO ? '' : '');
  if (hair === 'wavy') out += marker([[cx - hw * .52, cy + hh * .05], [cx - hw * .5, cy - hh * .38], [cx, cy - hh * .6], [cx + hw * .5, cy - hh * .38], [cx + hw * .52, cy + hh * .02], [cx + hw * .3, cy - hh * .3], [cx - f * hw * .1, cy - hh * .28], [cx - hw * .3, cy - hh * .3]], 5, { gap: 9 }) + curve([[cx - hw * .52, cy + hh * .05], [cx - hw * .5, cy - hh * .38], [cx, cy - hh * .6], [cx + hw * .5, cy - hh * .38], [cx + hw * .52, cy + hh * .02]], { strokeWidth: sw * 1.4 });
  if (hair === 'short') out += rp(G.arc(cx, cy - hh * .05, hw * 1.04, hh * .98, Math.PI * 1.05, Math.PI * 1.95, false, o({ strokeWidth: sw * 3 })));
  if (hair === 'long') out += curve([[cx - hw * .48, cy + hh * .6], [cx - hw * .55, cy - hh * .2], [cx, cy - hh * .56], [cx + hw * .55, cy - hh * .2], [cx + hw * .5, cy + hh * .6]], { strokeWidth: sw * 3 });
  if (hair === 'bun') out += ell(cx, cy - hh * .58, hw * .45, hh * .22, { strokeWidth: sw, fill: INK, fillStyle: 'hachure', hachureGap: 4 });
  if (hair === 'grey') out += curve([[cx - hw * .5, cy - hh * .05], [cx - hw * .42, cy - hh * .35], [cx - hw * .2, cy - hh * .45]], { strokeWidth: sw * 2.2, stroke: '#888' }) + curve([[cx + hw * .5, cy - hh * .05], [cx + hw * .42, cy - hh * .35], [cx + hw * .2, cy - hh * .45]], { strokeWidth: sw * 2.2, stroke: '#888' });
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


// =====================================================================
// v2 "pro" layer: value pass, line-weight hierarchy, 3D sets + cameras,
// perspective ribbon arrows, camera-move notation, FX. All free, no deps.
// =====================================================================
const V = ['#efeee9', '#cfcdc6', '#a5a39c', '#76746e', '#45433f', '#2a2826']; // marker grays, 0 = paper .. 5 = near black
let PRO = false, PANEL = 0, CLIPN = 0, LIGHT = [0.35, 0.8, -0.5]; // LIGHT: world dir TOWARD the key light
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(a => a / l); };
const sub = (a, b) => a.map((v, i) => v - b[i]), addv = (a, b) => a.map((v, i) => v + b[i]), mul = (a, k) => a.map(v => v * k);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const toneOf = v => typeof v === 'string' ? v : V[Math.max(0, Math.min(5, Math.round(v)))];

// marker tone: flat value + streaky marker strokes clipped to the shape (reads hand-laid, not digital)
function marker(pointsPx, v, opt = {}) {
  if (!pointsPx.length) return '';
  const id = `mk${PANEL}_${CLIPN++}`, col = toneOf(v);
  const xs = pointsPx.map(p => p[0]), ys = pointsPx.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const ang = R(opt.angle ?? -62), gap = opt.gap || 15, dx = Math.cos(ang), dy = Math.sin(ang);
  const diag = Math.hypot(x1 - x0, y1 - y0), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  let streaks = '';
  for (let s = -diag / 2; s <= diag / 2; s += gap) {
    const ox = cx - dy * s, oy = cy + dx * s, j = (Math.sin(s * 12.9898 + PANEL) * 43758.5453) % 1;
    streaks += `<line x1="${(ox - dx * diag).toFixed(1)}" y1="${(oy - dy * diag).toFixed(1)}" x2="${(ox + dx * diag).toFixed(1)}" y2="${(oy + dy * diag).toFixed(1)}" stroke="${col}" stroke-width="${(gap * (1.15 + Math.abs(j) * .4)).toFixed(1)}" opacity="${(.1 + Math.abs(j) * .12).toFixed(2)}"/>`;
  }
  const d = pointsPx.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('') + 'Z';
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" style="mix-blend-mode:multiply"><path d="${d}" fill="${col}" opacity="${opt.flat ?? .85}"/>${streaks}</g>`;
}

// soft light: spot colour glow (the one place colour lives in a pro value board)
function glow(cx, cy, r, color = '#f2b84b', op = .75) {
  const id = `gl${PANEL}_${CLIPN++}`;
  return `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${op}"/><stop offset=".45" stop-color="${color}" stop-opacity="${op * .45}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .8}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
}

// ---------- camera ----------
// cam: { pos:[x,y,z] metres, look:[x,y,z], lens: mm (36 mm film width), roll: degrees (dutch) }
// world: x right, y up, z forward (away from the default camera). Floor is y = 0.
function makeCam(c) {
  const P = c.pos, f = nrm(sub(c.look, P));
  let r = nrm(cross([0, 1, 0], f)), u = cross(f, r);
  if (c.roll) { const a = R(c.roll), cr = Math.cos(a), sr = Math.sin(a); const r2 = addv(mul(r, cr), mul(u, sr)), u2 = addv(mul(u, cr), mul(r, -sr)); r = r2; u = u2; }
  const fpx = (c.lens || 35) / 36 * W;
  const cam = { P, f, r, u, fpx };
  cam.view = X => { const d = sub(X, P); return [dot(d, r), dot(d, u), dot(d, f)]; };
  cam.proj = X => { const [x, y, z] = cam.view(X); const zz = Math.max(z, .05); return [W / 2 + fpx * x / zz, H / 2 - fpx * y / zz, z]; };
  cam.scale = (X, metres) => { const z = Math.max(cam.view(X)[2], .05); return fpx * metres / z; };
  return cam;
}
// line weight hierarchy: near = heavy, far = light and grayer (atmospheric perspective)
const lwAt = z => Math.max(.7, Math.min(4.2, 4.6 / Math.sqrt(Math.max(z, .3))));
const inkAt = z => z < 6 ? INK : z < 14 ? '#55545a' : '#8a898e';

// clip a polygon (view space) against the near plane z = .1
function clipNear(vs) {
  const out = [], N = .1;
  for (let i = 0; i < vs.length; i++) {
    const a = vs[i], b = vs[(i + 1) % vs.length];
    if (a[2] >= N) out.push(a);
    if ((a[2] >= N) !== (b[2] >= N)) { const t = (N - a[2]) / (b[2] - a[2]); out.push(a.map((v, k) => v + (b[k] - v) * t)); }
  }
  return out;
}
const vproj = (cam, v) => [W / 2 + cam.fpx * v[0] / v[2], H / 2 - cam.fpx * v[1] / v[2]];

// ---------- set objects -> drawable "faces" ----------
// prism: footprint [[x,z]...] counter-clockwise seen from above, y0..y1, at pos [x,z], rot (deg about y)
function placeXZ(o, p) { const a = R(o.rot || 0), c = Math.cos(a), s = Math.sin(a), [ox, oz] = o.at || [0, 0]; return [ox + p[0] * c + p[1] * s, oz - p[0] * s + p[1] * c]; }
function prismFaces(o) {
  const fp = o.points.map(p => placeXZ(o, p)), y0 = o.y0 || 0, y1 = o.y1 ?? (y0 + (o.h || 1)), F = [];
  const n = fp.length;
  // signed area (x,z) to know winding
  let A = 0; for (let i = 0; i < n; i++) { const a = fp[i], b = fp[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; }
  const sgn = A > 0 ? 1 : -1;
  for (let i = 0; i < n; i++) {
    const a = fp[i], b = fp[(i + 1) % n], e = [b[0] - a[0], 0, b[1] - a[1]];
    const nn = nrm([-e[2] * sgn * -1, 0, e[0] * sgn * -1]);
    F.push({ pts: [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n: nn, obj: o, side: true });
  }
  F.push({ pts: fp.map(p => [p[0], y1, p[1]]), n: [0, 1, 0], obj: o, top: true });
  if (y0 > .01) F.push({ pts: fp.map(p => [p[0], y0, p[1]]), n: [0, -1, 0], obj: o });
  return F;
}
const boxPts = (w, d) => [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];

// a concert grand: body, raised lid, keyboard, legs, music desk. at = [x,z] of keyboard centre front, rot = deg
function grandPiano(o) {
  const L = o.length || 2.1, s = L / 2.1, F = [], base = { at: o.at, rot: o.rot || 0, tone: o.tone ?? 4, name: 'piano' };
  const body = [[-.75, 0], [.75, 0], [.75, .45], [.66, .8], [.42, 1.08], [.2, 1.38], [.1, 1.7], [-.05, 1.98], [-.35, 2.1], [-.62, 2.08], [-.75, 1.95]].map(([x, z]) => [x * s, z * s]);
  F.push(...prismFaces({ ...base, points: body, y0: .62, y1: 1.0 }));
  F.push(...prismFaces({ ...base, points: boxPts(1.46, .28).map(([x, z]) => [x, z - .12]), y0: .6, y1: .7, tone: 1 }));          // key bed
  F.push(...prismFaces({ ...base, points: [[-.75, -.27], [-.7, -.27], [-.7, .02], [-.75, .02]], y0: .6, y1: .8, tone: 4 }));   // cheek blocks
  F.push(...prismFaces({ ...base, points: [[.7, -.27], [.75, -.27], [.75, .02], [.7, .02]], y0: .6, y1: .8, tone: 4 }));
  F.push(...prismFaces({ ...base, points: boxPts(.66, .03).map(([x, z]) => [x, z + .22]), y0: 1.0, y1: 1.3, tone: 4 }));        // music desk
  for (const [lx, lz] of [[-.65, .1], [.62, .1], [-.5, 1.85]]) F.push(...prismFaces({ ...base, points: boxPts(.09, .09).map(([x, z]) => [x + lx * s, z + lz * s]), y0: 0, y1: .62, tone: 5 }));
  // raised lid: hinged on the straight spine (x = -.75), opened `lidDeg`
  const a = R(o.lid ?? 32), lid = body.map(([x, z]) => { const r = x + .75 * s; return [-.75 * s + r * Math.cos(a), 1.0 + r * Math.sin(a), z]; });
  const lidW = lid.map(([x, y, z]) => { const [wx, wz] = placeXZ(base, [x, z]); return [wx, y, wz]; });
  F.push({ pts: lidW, n: nrm([-Math.sin(a) * Math.cos(R(base.rot)), Math.cos(a), Math.sin(a) * Math.sin(R(base.rot))]), obj: { ...base, tone: 3 }, twoSided: true });
  // keys: white key lines + black keys drawn as detail on the key bed top
  F.push({ keys: true, obj: base, s });
  return F;
}
function bench(o) { const base = { at: o.at, rot: o.rot || 0, tone: o.tone ?? 4 }, w = o.w || .95, F = [];
  F.push(...prismFaces({ ...base, points: boxPts(w, .38), y0: .42, y1: .5 }));
  for (const [lx, lz] of [[-w / 2 + .05, -.14], [w / 2 - .05, -.14], [-w / 2 + .05, .14], [w / 2 - .05, .14]]) F.push(...prismFaces({ ...base, points: boxPts(.05, .05).map(([x, z]) => [x + lx, z + lz]), y0: 0, y1: .42, tone: 5 }));
  return F; }

// world-space person -> 2D figure or bust, facing worked out from the camera
// { type:'person', at:[x,z], seat (true: sitting), yaw (deg: 0 faces +z), headYaw (extra head turn), h (standing m), kid, expr, hair, tone, spot (colour kept), pose }
function personDraw(p, cam) {
  const sit = !!p.seat, Hm = p.h || (p.kid ? 1.45 : 1.75), headR = Hm * .068;
  const feetY = 0, headC = [p.at[0], (sit ? Hm * .78 : Hm * .93) + (p.seatH ? p.seatH - .45 : 0), p.at[1]];
  const yaw = R((p.yaw || 0) + (p.headYaw || 0)), face = [Math.sin(yaw), 0, Math.cos(yaw)];
  const toCam = nrm(sub(cam.P, headC)), fwd = dot(face, toCam);
  const side = dot(face, cam.r); // + = turned to screen right
  const [hx, hy, hz] = cam.proj(headC); if (hz < .15) return { z: hz, svg: '' };
  const headPx = cam.scale(headC, headR * 2 * 1.15);
  const col = p.spot ? p.color : (p.color ? toneOf(p.tone ?? 2) : undefined);
  const base = { color: col, skin: p.skin, cloth: p.cloth, washOpacity: p.spot ? .6 : .55, hair: p.hair, kid: p.kid, ghost: p.ghost, label: p.label, labelDir: p.labelDir };
  let svg;
  if (headPx / H * 100 > 9) { // close: bust
    const facing = fwd < -.35 ? 0 : Math.max(-1, Math.min(1, side * 1.4));
    svg = bust({ ...base, x: hx / W * 100, y: hy / H * 100, h: headPx / H * 100, facing, expr: fwd < -.35 ? 'back' : (p.expr || 'neutral'), shade: p.shade ?? (side > 0 ? -1 : 1), silhouette: p.silhouette, mouth: p.mouth, brow: p.brow });
  } else {
    const [fx, fy] = cam.proj([p.at[0] + (sit ? Math.sin(R(p.yaw || 0)) * .3 : 0), feetY, p.at[1] + (sit ? Math.cos(R(p.yaw || 0)) * .3 : 0)]);
    const scaleH = cam.scale(headC, Hm) / H * 100;
    svg = figure({ ...base, x: fx / W * 100, y: fy / H * 100, h: scaleH, pose: p.pose || (sit ? 'sit' : 'stand'), facing: side >= 0 ? 1 : -1, face: p.face, noShadow: sit, poseOverride: p.poseOverride });
  }
  if (p.ghost) svg = `<g opacity="${p.ghost === true ? .4 : p.ghost}">${svg}</g>`;
  return { z: hz, svg };
}

// draw a set from a camera: faces sorted far -> near, people and world strokes merged in by depth
function setDraw(set, shotCam, extra = []) {
  const cam = makeCam(shotCam); let items = [];
  if (set.light) LIGHT = nrm(set.light);
  for (const o of [...(set.objects || []), ...extra]) {
    if (o.type === 'grand') grandPiano(o).forEach(f => items.push(f));
    else if (o.type === 'bench') bench(o).forEach(f => items.push(f));
    else if (o.type === 'prism') prismFaces(o).forEach(f => items.push(f));
    else if (o.type === 'box') prismFaces({ ...o, points: boxPts(o.w || 1, o.d || 1) }).forEach(f => items.push(f));
    else if (o.type === 'floor') items.push({ floor: o });
    else if (o.type === 'wall') items.push({ pts: o.pts, n: nrm(o.n || [0, 0, -1]), obj: { tone: o.tone ?? 2 }, twoSided: true, wall: o });
    else if (o.type === 'person') items.push({ person: o });
    else if (o.type === 'stroke3d') items.push({ stroke: o });
    else if (o.type === 'ribbon3d') items.push({ ribbon: o });
    else if (o.type === 'glow3d') items.push({ glow: o });
  }
  const out = [];
  if (set.bg !== undefined) out.push({ z: 2e9, svg: marker([[0, 0], [W, 0], [W, H], [0, H]], set.bg, { angle: -75, gap: 26 }) });
  for (const it of items) {
    if (it.floor) { out.push({ z: 1e9, svg: floorDraw(it.floor, cam) }); continue; }
    if (it.person) { out.push(personDraw(it.person, cam)); continue; }
    if (it.stroke) { const s = it.stroke, pts = s.pts.map(cam.proj); if (pts.some(p => p[2] < .1)) continue; const zz = Math.min(...pts.map(p => p[2])); const lerp3 = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a.map((v, k) => v + (b[k] - v) * i / n));
      const sp2 = s.pts.length < 4 ? s.pts.flatMap((p, i) => i ? lerp3(s.pts[i - 1], p, 4).slice(1) : [p]) : s.pts, pp = sp2.map(cam.proj).map(p => [p[0], p[1]]), wpx = cam.scale(s.pts[s.pts.length - 1], s.w || .06);
      const fill = s.spot ? s.color : (s.tone !== undefined ? toneOf(s.tone) : INK);
      out.push({ z: zz - (s.bias || 0), svg: (s.tone !== undefined ? pen(pp, wpx + lwAt(zz) * 2.4, INK) : '') + pen(pp, wpx, fill) }); continue; }
    if (it.ribbon) { out.push({ z: -1, svg: ribbon3d(it.ribbon, cam) }); continue; }
    if (it.glow) { const [gx, gy, gz] = cam.proj(it.glow.at); if (gz > .1) out.push({ z: it.glow.front ? -2 : gz - .01, svg: glow(gx, gy, cam.scale(it.glow.at, it.glow.r || .6), it.glow.color, it.glow.op ?? .7) }); continue; }
    if (it.keys) { out.push(keysDraw(it, cam)); continue; }
    const vs = it.pts.map(cam.view), c = mul(it.pts.reduce((a, b) => addv(a, b), [0, 0, 0]), 1 / it.pts.length);
    let n = it.n; const toC = sub(cam.P, c);
    if (dot(n, toC) <= 0) { if (!it.twoSided) continue; n = mul(n, -1); }
    const cl = clipNear(vs); if (cl.length < 3) continue;
    const sp = cl.map(v => vproj(cam, v)), z = Math.hypot(...toC);
    const lam = dot(n, LIGHT), t0 = it.obj.tone ?? 2; // local value + light: lit faces 1-2 steps lighter, turned-away faces 1 step darker
    const tone = Math.max(0, Math.min(5, t0 - (lam > .3 ? 1 : lam < -.3 ? -1 : 0) * (it.obj.lightK ?? 1)));
    const lw = lwAt(z) * (it.obj.lw || 1), ink = inkAt(z);
    let svg = `<polygon points="${sp.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="#f7f6f2"/>` + (tone > 0 ? marker(sp, tone, { angle: it.top ? -20 : -65 }) : '') + rp(G.polygon(sp, o({ stroke: ink, strokeWidth: lw, roughness: .6, bowing: .5 })));
    out.push({ z, svg });
  }
  out.sort((a, b) => b.z - a.z);
  return out.map(o => o.svg).join('');
}
function keysDraw(it, cam) {
  const base = it.obj, k = [], N = 52; let svg = '', zmin = 1e9;
  const P = (x, y, z) => { const [wx, wz] = placeXZ(base, [x, z]); return cam.proj([wx, y, wz]); };
  for (let i = 0; i <= N; i++) { const x = -.7 + 1.4 * i / N, a = P(x, .701, -.26), b = P(x, .701, -.02); if (a[2] < .1 || b[2] < .1) continue; zmin = Math.min(zmin, a[2]); svg += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${INK}" stroke-width="${Math.max(.5, lwAt(a[2]) * .35).toFixed(2)}" opacity=".6"/>`; }
  const pat = [1, 1, 0, 1, 1, 1, 0];
  for (let i = 0; i < N; i++) if (pat[i % 7]) { const x = -.7 + 1.4 * (i + .7) / N, q = [P(x, .715, -.26), P(x + .014, .715, -.26), P(x + .014, .715, -.12), P(x, .715, -.12)]; if (q.some(p => p[2] < .1)) continue; svg += `<polygon points="${q.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="${V[5]}"/>`; }
  return { z: zmin - .02, svg };
}
// floor: perspective grid (blue construction pencil) + horizon line; tone fill optional
function floorDraw(fl, cam) {
  let svg = '';
  const ext = fl.size || 12, step = fl.step || 1, [cx, cz] = fl.center || [0, 0];
  if (fl.tone) { const q = [[cx - ext, 0, cz - ext], [cx + ext, 0, cz - ext], [cx + ext, 0, cz + ext], [cx - ext, 0, cz + ext]].map(cam.view); const cl = clipNear(q); if (cl.length > 2) svg += marker(cl.map(v => vproj(cam, v)), fl.tone, { angle: -8, gap: 22 }); }
  if (fl.grid !== false) {
    const g = [], col = fl.gridColor || '#7fa3d6';
    for (let a = -ext; a <= ext; a += step) { g.push([[cx + a, 0, cz - ext], [cx + a, 0, cz + ext]]); g.push([[cx - ext, 0, cz + a], [cx + ext, 0, cz + a]]); }
    for (const [A, B] of g) { const seg = clipNear([cam.view(A), cam.view(B)]); if (seg.length < 2) continue; const a = vproj(cam, seg[0]), b = vproj(cam, seg[1]); svg += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="1" opacity="${fl.gridOpacity ?? .16}"/>`; }
  }
  if (fl.horizon !== false && Math.abs(cam.f[1]) < .6 && !cam.f.some(isNaN)) { const far = cam.proj(addv(cam.P, mul([cam.f[0], 0, cam.f[2]], 1e4))); svg += `<line x1="0" y1="${far[1].toFixed(1)}" x2="${W}" y2="${far[1].toFixed(1)}" stroke="#7fa3d6" stroke-width="1.4" opacity=".7"/>` + txt(W - 22, far[1] - 8, 'HL', 20, '#7fa3d6', 'end'); }
  return svg;
}

// ---------- perspective ribbon arrow (flat on a plane in the world: orbit, walk paths, crane) ----------
// { centre:[x,y,z], r (m), from, to (deg, 0 = +z side), width (m), vertical (true: ring stands up) , label }
function ribbon3d(rb, cam) {
  const N = 48, a0 = R(rb.from ?? 200), a1 = R(rb.to ?? 520), w = rb.width || .35, c = rb.centre || [0, .05, 0], pts = [];
  for (let i = 0; i <= N; i++) { const t = i / N, a = a0 + (a1 - a0) * t, ww = w * (t > .86 ? 0 : 1) * (.65 + .35 * t);
    const dir = [Math.sin(a), 0, Math.cos(a)]; pts.push({ inn: addv(c, mul(dir, rb.r - ww / 2)), out: addv(c, mul(dir, rb.r + ww / 2)), mid: addv(c, mul(dir, rb.r)), t, a }); }
  // arrow head: wider triangle at the end
  const last = pts[Math.floor(N * .86)], aH = a1, tip = addv(c, mul([Math.sin(aH), 0, Math.cos(aH)], rb.r));
  const hl = addv(c, mul([Math.sin(last.a), 0, Math.cos(last.a)], rb.r - w * .85)), hr = addv(c, mul([Math.sin(last.a), 0, Math.cos(last.a)], rb.r + w * .85));
  const P = v => cam.proj(v);
  // split the ribbon into front/back halves by depth so the near half overlaps the subject (z sorted by caller: whole ribbon drawn on top, back half lighter)
  let svg = '';
  const strip = (from, to, light) => { const seg = pts.slice(from, to + 1); if (seg.length < 2) return ''; const poly = [...seg.map(p => P(p.out)), ...seg.reverse().map(p => P(p.inn))]; if (poly.some(p => p[2] < .1)) return ''; const sp = poly.map(p => [p[0], p[1]]);
    return `<g opacity="${light ? .55 : 1}"><polygon points="${sp.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="#ffffff" opacity=".88"/>${marker(sp, 1, { angle: 10, gap: 10, flat: .3 })}${rp(G.polygon(sp, o({ stroke: rb.color || BLUE, strokeWidth: 2.6, roughness: .4, bowing: .2 })))}</g>`; };
  const Nh = Math.floor(N * .86), zs = pts.map(p => P(p.mid)[2]), zmed = (Math.max(...zs) + Math.min(...zs)) / 2;
  let i = 0; while (i < Nh) { let j = i; const back = zs[i] > zmed; while (j < Nh && (zs[j] > zmed) === back) j++; svg += strip(i, Math.min(j, Nh), back && rb.split !== false); i = j; }
  const head = [P(hl), P(tip), P(hr)].map(p => [p[0], p[1]]);
  svg += `<polygon points="${head.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="#fff" opacity=".9"/>` + rp(G.polygon(head, o({ stroke: rb.color || BLUE, strokeWidth: 2.8, roughness: .4 })));
  if (rb.label) { const lp = pts.slice(0, Nh).map(p => P(p.out)).reduce((a, b) => b[1] > a[1] ? b : a); svg += `<rect x="${lp[0] - rb.label.length * 10}" y="${Math.min(lp[1] + 10, H - 60)}" width="${rb.label.length * 20}" height="40" rx="4" fill="#fff" opacity=".85"/>` + txt(lp[0], Math.min(lp[1] + 40, H - 30), rb.label, 34, rb.color || BLUE, 'middle'); }
  return svg;
}

// ---------- 2D pro notation ----------
// fat ribbon arrow in screen space (subject movement): pts [[x,y]...] percent, w (px), color
function ribbon2d(e) {
  const pts = (e.pts || [e.from, e.to]).map(p => [px(p[0]), py(p[1])]);
  const sm = []; // Catmull-Rom smooth
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; for (let t = 0; t < 1; t += .1) { const t2 = t * t, t3 = t2 * t; sm.push([0, 1].map(k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3))); } }
  sm.push(pts[pts.length - 1]);
  const w = e.w || 26, n = sm.length, hs = Math.max(2, Math.round(n * .2)), body = sm.slice(0, n - hs + 1), L = [], Rr = [];
  body.forEach((p, i) => { const q = body[Math.min(i + 1, body.length - 1)], pr = body[Math.max(i - 1, 0)], d = nrm([q[0] - pr[0], q[1] - pr[1], 0]), ww = w * (.55 + .45 * i / body.length) / 2; L.push([p[0] - d[1] * ww, p[1] + d[0] * ww]); Rr.push([p[0] + d[1] * ww, p[1] - d[0] * ww]); });
  const b = body[body.length - 1], tip = sm[n - 1], d = nrm([tip[0] - b[0], tip[1] - b[1], 0]), hw = w * 1.05;
  const shape = [...L, [b[0] - d[1] * hw, b[1] + d[0] * hw], tip, [b[0] + d[1] * hw, b[1] - d[0] * hw], ...Rr.reverse()];
  const col = e.color === 'blue' ? BLUE : e.color === 'red' ? RED : e.color || RED;
  const th = w * .35, under = shape.map(p => [p[0], p[1] + th]);
  let svg = `<polygon points="${under.map(p => p.join(',')).join(' ')}" fill="${col}" opacity=".35"/><polygon points="${shape.map(p => p.join(',')).join(' ')}" fill="#fff" opacity=".93"/>` + rp(G.polygon(shape, o({ stroke: col, strokeWidth: 2.6, roughness: .5, bowing: .3 })));
  if (e.label) { const m = sm[0]; svg += tag2(m[0], m[1] - w * .9 - 10, e.label, 30, col, 'middle'); }
  return svg;
}
// camera notation: push (truck in: end frame + corner arrows), pull, pan/tilt (A->B frames), shake, dutch
const tag2 = (x, y, s, size, col, anchor = 'start') => { const w = String(s).length * size * .5 + 16, x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w + 8 : x - 8; return `<rect x="${x0}" y="${y - size * .78}" width="${w}" height="${size * 1.05}" rx="4" fill="#fff" opacity=".82"/>` + txt(x, y, s, size, col, anchor); };
function camMove(e) {
  const col = BLUE; let svg = '';
  const corner = (ax, ay, bx, by) => ribbon2d({ from: [ax, ay], to: [bx, by], w: 30, color: col });
  if (e.kind === 'push' || e.kind === 'pull') {
    const f = e.frame || [25, 22, 50, 56]; // x,y,w,h of the END frame (push) or START frame (pull)
    svg += rect(px(f[0]), py(f[1]), px(f[2]), py(f[3]), { stroke: col, strokeWidth: 3, roughness: .5 });
    const cs = [[3, 4, f[0], f[1]], [97, 4, f[0] + f[2], f[1]], [3, 96, f[0], f[1] + f[3]], [97, 96, f[0] + f[2], f[1] + f[3]]];
    for (const [ax, ay, bx, by] of cs) { const sx = Math.sign(ax - bx), sy = Math.sign(ay - by), m = [bx + sx * 4.2, by + sy * 7.4], n = [bx + sx * .9, by + sy * 1.6]; svg += e.kind === 'push' ? corner(m[0], m[1], n[0], n[1]) : corner(n[0], n[1], m[0], m[1]); }
    svg += tag2(px(f[0]) + 16, py(f[1] + f[3]) - 16, e.label || (e.kind === 'push' ? 'PUSH IN' : 'PULL OUT'), 30, col);
  }
  if (e.kind === 'pan' || e.kind === 'tilt') {
    const a = e.a || [6, 10, 40, 80], b = e.b || [54, 10, 40, 80];
    svg += rect(px(a[0]), py(a[1]), px(a[2]), py(a[3]), { stroke: col, strokeWidth: 2.6, roughness: .5, strokeLineDash: [16, 10] }) + txt(px(a[0]) + 10, py(a[1]) + 36, 'A', 34, col);
    svg += rect(px(b[0]), py(b[1]), px(b[2]), py(b[3]), { stroke: col, strokeWidth: 3, roughness: .5 }) + txt(px(b[0]) + 10, py(b[1]) + 36, 'B', 34, col);
    svg += ribbon2d({ from: [a[0] + a[2] / 2, a[1] + a[3] / 2], to: [b[0] + b[2] / 2, b[1] + b[3] / 2], w: 24, color: col, label: e.label || (e.kind === 'pan' ? 'PAN' : 'TILT') });
  }
  if (e.kind === 'shake') { for (let i = 0; i < 3; i++) svg += curve([[px(88) + i * 9, py(8)], [px(91) + i * 9, py(11)], [px(88) + i * 9, py(14)], [px(91) + i * 9, py(17)]], { stroke: col, strokeWidth: 2.4 }); svg += txt(px(86), py(23), 'SHAKE', 24, col, 'end'); }
  return svg;
}
// speed lines / action lines toward a focus (impact) or parallel (motion)
function speed(e) {
  let svg = ''; const n = e.n || 22, col = e.tone !== undefined ? toneOf(e.tone) : INK;
  for (let i = 0; i < n; i++) {
    const j = (Math.sin((i + 1) * 91.7 + PANEL) * 1e4) % 1, k = (Math.cos((i + 3) * 37.1) * 1e4) % 1;
    if (e.focus) { const a = i / n * Math.PI * 2 + j * .2, r0 = px(e.r0 || 20) * (1 + Math.abs(k) * .2), r1 = Math.max(W, H); const cx = px(e.focus[0]), cy = py(e.focus[1]); svg += pen([[cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], [cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]], 2 + Math.abs(j) * 4, col); }
    else { const a = R(e.angle || 0), y0 = py(e.y || 50) + (i - n / 2) * py(e.spread || 2), x0 = px(e.x || 50) + Math.abs(j) * px(10), len = px(e.len || 18) * (.6 + Math.abs(k) * .6); svg += pen([[x0, y0], [x0 - Math.cos(a) * len, y0 - Math.sin(a) * len]], 1.5 + Math.abs(j) * 2.5, col); }
  }
  return e.opacity ? `<g opacity="${e.opacity}">${svg}</g>` : svg;
}
// light-butterflies / sparkles (spot colour motif)
function sparks(e) {
  let svg = ''; const col = e.color || '#f2b84b', s = e.s || 1;
  for (const [x, y, k] of e.points) { const X = px(x), Y = py(y), r = 10 * s * (k || 1);
    if (e.kind === 'butterfly') svg += glow(X, Y, r * 4, col, .55) + `<g><path d="M${X} ${Y} q${-r * 1.4} ${-r * 1.4} ${-r * 1.6} ${-r * .2} q${r * .3} ${r * .9} ${r * 1.6} ${r * .2}Z M${X} ${Y} q${r * 1.4} ${-r * 1.4} ${r * 1.6} ${-r * .2} q${-r * .3} ${r * .9} ${-r * 1.6} ${r * .2}Z" fill="${col}" stroke="${INK}" stroke-width="1"/></g>`;
    else svg += pen([[X - r, Y], [X + r, Y]], 2, col) + pen([[X, Y - r], [X, Y + r]], 2, col); }
  return glowWrap(svg, e);
}
const glowWrap = (svg, e) => svg;

function element(e) {
  switch (e.type) {
    case 'figure': return figure(e);
    case 'tone': return marker(e.points.map(p => [px(p[0]), py(p[1])]), e.v ?? 2, { angle: e.angle, gap: e.gap, flat: e.flat });
    case 'glow': return glow(px(e.x), py(e.y), px(e.r || 15), e.color, e.opacity ?? .75);
    case 'ribbon': return ribbon2d(e);
    case 'cam': return camMove(e);
    case 'speed': return speed(e);
    case 'sparks': return sparks(e);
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
  seed = (shot.seed || 1000) + i * 97; PANEL = i; CLIPN = 0; PRO = shot.style === 'pro' || STYLE === 'pro';
  const set = shot.cam && SETS[shot.cam.set || Object.keys(SETS)[0]];
  const body = (set ? setDraw(set, shot.cam, shot.world || []) : '') + (shot.elements || []).map(element).join('');
  const r = PRO ? `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${INK}" stroke-width="9"/>` : rect(10, 10, W - 20, H - 20, { strokeWidth: 3, roughness: .9 });
  let safe = '';
  if (SAFE && shot.safeX !== false) { const sw = H * 9 / 16, cx = Math.min(W - sw / 2 - 12, Math.max(sw / 2 + 12, px(shot.safeX ?? 50))); safe = `<rect x="${cx - sw / 2}" y="14" width="${sw}" height="${H - 28}" fill="none" stroke="#8a8478" stroke-width="2" stroke-dasharray="6 9" opacity=".7"/>` + txt(cx - sw / 2 + 8, H - 26, '9:16', 24, '#8a8478'); }
  const tag = PRO ? `<rect x="6" y="6" width="${40 + String(shot.id || i + 1).length * 26}" height="62" fill="${INK}"/>` + txt(24, 52, shot.id || String(i + 1), 44, '#fff') + (shot.shot ? `<rect x="${W - 30 - shot.shot.length * 15.5}" y="20" width="${shot.shot.length * 15.5 + 14}" height="44" rx="4" fill="#fff" opacity=".85"/>` + txt(W - 24, 53, shot.shot.toUpperCase(), 32, RED, 'end') : '')
    : txt(30, 56, shot.id || String(i + 1), 44, INK) + (shot.shot ? txt(W - 30, 56, shot.shot, 34, RED, 'end') : '');
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs(withFont)}
<rect width="${W}" height="${H}" fill="${shot.bg || (PRO ? '#f7f6f2' : '#f6f1e6')}"/><rect width="${W}" height="${H}" filter="url(#F-paper)"/>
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

// ---------- Chrome (only used to turn the SVG panels into PNGs) ----------
function findChrome() {
  const env = process.env, tries = [env.CHROME_PATH, 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ...[env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean).flatMap(d => [path.join(d, 'Google/Chrome/Application/chrome.exe'), path.join(d, 'Microsoft/Edge/Application/msedge.exe')])].filter(Boolean);
  const onPath = c => (env.PATH || '').split(path.delimiter).map(d => path.join(d, c)).find(f => fs.existsSync(f));
  for (const c of tries) { const hit = path.isAbsolute(c) ? (fs.existsSync(c) && c) : onPath(c); if (hit) return hit; }
  return null;
}
function shoot(chrome, size, png, page) {
  const root = process.getuid && process.getuid() === 0 ? ['--no-sandbox'] : [];
  cp.execFileSync(chrome, ['--headless=new', ...root, '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${size}`,
    `--screenshot=${path.resolve(png)}`, require('url').pathToFileURL(path.resolve(page)).href], { stdio: 'ignore' });
}

// ---------- main ----------
if (require.main === module) {
  const [specPath, outDir] = process.argv.slice(2);
  if (!specPath || !outDir) { console.error('usage: node sketch.cjs spec.json outdir [--no-png]'); process.exit(1); }
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8')); SAFE = !!spec.safe916; SETS = spec.sets || {}; STYLE = spec.style || '';
  const pdir = path.join(outDir, 'panels'); fs.mkdirSync(pdir, { recursive: true });
  const inl = [];
  spec.shots.forEach((s, i) => {
    const name = `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}`;
    fs.writeFileSync(path.join(pdir, name + '.svg'), panel(s, i, true));
    inl.push(inlineSvg(s, i));
  });
  fs.writeFileSync(path.join(outDir, 'board.html'), board(spec, inl));
  if (!process.argv.includes('--no-png')) {
    const chrome = findChrome();
    if (chrome) for (const f of fs.readdirSync(pdir).filter(f => f.endsWith('.svg'))) {
      const png = path.join(pdir, f.replace('.svg', '.png'));
      shoot(chrome, `${W},${H}`, png, path.resolve(pdir, f));
    }
    else console.error('No Chrome, Chromium or Edge found: SVGs and board.html written, PNGs skipped. Set CHROME_PATH to its location to get PNGs.');
    // --notan: 2-value check (pro test: does the staging still read as pure black and white silhouettes?)
    if (chrome && process.argv.includes('--notan')) for (const f of fs.readdirSync(pdir).filter(f => /^\d+-[\w-]+\.svg$/.test(f) && !f.includes('-notan'))) {
      const s = fs.readFileSync(path.join(pdir, f), 'utf8'), nf = f.replace('.svg', '-notan.svg');
      const flt = '<filter id="F-notan"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="discrete" tableValues="0 1"/><feFuncG type="discrete" tableValues="0 1"/><feFuncB type="discrete" tableValues="0 1"/></feComponentTransfer></filter>';
      fs.writeFileSync(path.join(pdir, nf), s.replace('</defs>', flt + '</defs><g filter="url(#F-notan)">').replace(/<\/svg>$/, '</g></svg>'));
      shoot(chrome, `${W},${H}`, path.join(pdir, nf.replace('.svg', '.png')), path.resolve(pdir, nf));
    }
    // --thumbs: one contact sheet of every panel, one Chrome launch (fast whole-film read before detailing)
    if (chrome && process.argv.includes('--thumbs')) {
      const files = spec.shots.map((s, i) => `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}.png`), cols = 4, tw = 392, th = 220, rows = Math.ceil(files.length / cols);
      const html = `<html><body style="margin:0;background:#fff;font:600 15px Inter,sans-serif"><div style="display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:8px;padding:8px">${files.map((f, i) => `<div><img src="panels/${f}" style="width:${tw}px;height:${th}px;display:block"><div style="padding:2px 0 4px">${esc(spec.shots[i].id)} · ${esc(spec.shots[i].dur || '')} · ${esc(spec.shots[i].shot || '')}</div></div>`).join('')}</div></body></html>`;
      fs.writeFileSync(path.join(outDir, 'thumbs.html'), html);
      shoot(chrome, `${cols * (tw + 8) + 8},${rows * (th + 30) + 16}`, path.resolve(outDir, 'thumbs.png'), path.resolve(outDir, 'thumbs.html'));
    }
    // Heavy panels (thousands of dots) bloat board.html: embed those as JPEG instead of inline SVG.
    let heavy = 0;
    if (chrome) spec.shots.forEach((s, i) => {
      if (inl[i].length < 400000) return;
      const name = `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}`, jpg = path.join(pdir, name + '.jpg');
      shoot(chrome, `${W},${H}`, jpg, path.resolve(pdir, name + '.svg'));
      inl[i] = `<img alt="Panel ${esc(s.id)}" style="display:block;width:100%;height:auto" src="data:image/jpeg;base64,${fs.readFileSync(jpg).toString('base64')}">`; heavy++;
    });
    // shot.photo: an approved start frame (jpg path) replaces the sketch on the board, so the board shows exactly what will be animated.
    spec.shots.forEach((s, i) => { if (s.photo && fs.existsSync(s.photo)) { inl[i] = `<img alt="Start frame ${esc(s.id)}" style="display:block;width:100%;height:auto" src="data:image/jpeg;base64,${fs.readFileSync(s.photo).toString('base64')}">`; heavy++; } });
    if (heavy) fs.writeFileSync(path.join(outDir, 'board.html'), board(spec, inl));
  }
  console.log(`wrote ${spec.shots.length} panels + board.html to ${outDir}`);
}
module.exports = { panel, board, element, makeCam };
