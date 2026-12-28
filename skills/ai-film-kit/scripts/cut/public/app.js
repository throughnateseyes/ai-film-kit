'use strict';
// Cut editor UI. Plain JS, no build step.
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const uid = () => Math.random().toString(36).slice(2, 9);
const mediaUrl = src => '/media/' + src.split('/').map(encodeURIComponent).join('/');
const ICON_PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const ICON_NOTE = '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>';
const ICON_PLAY = '<path d="m7 4 13 8-13 8z"/>';
const ICON_PAUSE = '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>';

const S = {
  p: null, mtime: 0, media: [], byName: new Map(),
  sel: null,             // {track:'video'|'music'|'captions'|'notes', id}
  t: 0, playing: false, zoom: 80, snap: true, binKind: 'all', binQuery: '',
};
const undoStack = [], redoStack = [];

// ---------------- time helpers ----------------
function fmt(t) {
  t = Math.max(0, t || 0);
  const m = Math.floor(t / 60), s = Math.floor(t % 60), cs = Math.floor((t % 1) * 100);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}
const fmtShort = t => t >= 60 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : `${Math.floor(t)}s`;
const fps = () => Number(S.p.settings.fps) || 30;
const dur = c => (c.out - c.in) / (c.speed || 1);
function layout() { let t = 0; return S.p.video.map(c => { const r = { c, start: t, end: t + dur(c) }; t = r.end; return r; }); }
const videoEnd = () => S.p.video.reduce((a, c) => a + dur(c), 0);
function contentEnd() {
  let e = videoEnd();
  for (const m of S.p.music) e = Math.max(e, m.start + (m.out - m.in));
  for (const c of S.p.captions) e = Math.max(e, c.start + c.dur);
  return e;
}
const playEnd = () => videoEnd() || contentEnd();
const mediaInfo = src => S.byName.get(src) || {};
// mtime in the URL so a re-rendered clip with the same name gets fresh thumbnails
const thumbUrl = (src, t) => `/api/thumb?src=${encodeURIComponent(src)}&t=${t.toFixed(2)}&v=${Math.round(mediaInfo(src).mtime || 0)}`;

// ---------------- persistence ----------------
let saveTimer = null, saving = false;
function scheduleSave() {
  $('#saveState').textContent = 'Saving…';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 300);
}
async function save() {
  saving = true;
  try {
    const r = await fetch('/api/project', { method: 'PUT', body: JSON.stringify(S.p) });
    const j = await r.json();
    S.mtime = j.mtime;
    $('#saveState').textContent = 'Saved';
  } catch { $('#saveState').textContent = 'Not saved'; }
  saving = false;
}
function snapshot() { undoStack.push(JSON.stringify(S.p)); if (undoStack.length > 300) undoStack.shift(); redoStack.length = 0; updateUndo(); }
function commit(fn) { snapshot(); fn(); scheduleSave(); renderAll(); }
function undo() { if (!undoStack.length) return; redoStack.push(JSON.stringify(S.p)); S.p = JSON.parse(undoStack.pop()); afterHistory(); }
function redo() { if (!redoStack.length) return; undoStack.push(JSON.stringify(S.p)); S.p = JSON.parse(redoStack.pop()); afterHistory(); }
function afterHistory() { if (S.sel && !findSel()) S.sel = null; scheduleSave(); renderAll(); seek(S.t); updateUndo(); }
function updateUndo() { $('#undoBtn').disabled = !undoStack.length; $('#redoBtn').disabled = !redoStack.length; }

async function loadProject() {
  const r = await fetch('/api/project'); const j = await r.json();
  S.p = j.project; S.mtime = j.mtime;
  for (const k of ['video', 'music', 'captions', 'notes']) S.p[k] = S.p[k] || [];
  S.p.video.forEach(c => { c.id = c.id || uid(); c.speed = c.speed || 1; if (c.volume == null) c.volume = 1; });
  S.p.music.forEach(m => { m.id = m.id || uid(); if (m.volume == null) m.volume = 1; m.start = m.start || 0; });
  S.p.captions.forEach(c => c.id = c.id || uid());
  S.p.notes.forEach(n => n.id = n.id || uid());
  if (j.error) toast(j.error, 6000);
}
// Pick up edits that an agent (or anyone) writes straight into cut.json.
setInterval(async () => {
  if (saving || saveTimer && $('#saveState').textContent === 'Saving…') return;
  try {
    const { mtime } = await (await fetch('/api/project/mtime')).json();
    if (mtime && mtime !== S.mtime) {
      snapshot();
      await loadProject();
      await loadMedia();
      renderAll(); seek(Math.min(S.t, playEnd()));
      toast('Timeline updated from cut.json');
    }
  } catch { /* server gone */ }
}, 1500);

// ---------------- media bin ----------------
async function loadMedia() {
  const j = await (await fetch('/api/media')).json();
  S.media = j.items.filter(m => m.kind === 'video' || m.kind === 'audio');
  S.byName = new Map(S.media.map(m => [m.src, m]));
  $('#binFoot').textContent = j.root;
  $('#binFoot').title = j.root;
  renderBin();
}
function renderBin() {
  const list = $('#binList'); list.innerHTML = '';
  const used = new Set([...S.p.video.map(c => c.src), ...S.p.music.map(m => m.src)]);
  const q = S.binQuery.toLowerCase();
  const items = S.media.filter(m => (S.binKind === 'all' || m.kind === S.binKind) && (!q || m.src.toLowerCase().includes(q)));
  if (!items.length) {
    list.append(el('div', 'bin-empty', S.media.length ? 'Nothing matches.' : 'No clips yet.<br>Drop video or audio files here,<br>or put them in this film folder.'));
    return;
  }
  for (const m of items) {
    const it = el('div', 'bin-item ' + m.kind);
    it.draggable = true; it.title = m.src;
    const th = el('div', 'thumb', m.kind === 'audio' ? ICON_NOTE : '');
    if (m.kind === 'video') th.style.backgroundImage = `url("${thumbUrl(m.src, Math.min(1, (m.duration || 0) / 2))}")`;
    it.append(th);
    const meta = el('div', 'meta');
    meta.append(el('div', 'nm', escapeHtml(m.name)));
    const sub = el('div', 'sub');
    const folder = m.src.includes('/') ? m.src.slice(0, m.src.lastIndexOf('/')) : '';
    sub.append(el('span', '', escapeHtml(folder || (m.kind === 'audio' ? 'audio' : `${m.width}×${m.height}`))));
    if (m.kind === 'video' && !m.hasAudio) sub.append(el('span', 'badge', 'no sound'));
    meta.append(sub); it.append(meta);
    it.append(el('span', 'dur', fmtShort(m.duration || 0)));
    if (used.has(m.src)) it.append(el('span', 'used'));
    const add = el('button', 'add', ICON_PLUS); add.title = m.kind === 'audio' ? 'Add to music track' : 'Add to end of timeline';
    add.onclick = e => { e.stopPropagation(); addMedia(m, null); };
    it.append(add);
    it.addEventListener('dragstart', e => { e.dataTransfer.setData('text/x-cut-src', m.src); e.dataTransfer.effectAllowed = 'copy'; });
    it.addEventListener('dblclick', () => addMedia(m, null));
    list.append(it);
  }
}
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function addMedia(m, at) {
  // at: {track, time}
  commit(() => {
    if (m.kind === 'audio' || (at && at.track === 'music')) {
      const start = at && at.track === 'music' ? Math.max(0, at.time) : 0;
      S.p.music.push({ id: uid(), src: m.src, start, in: 0, out: m.duration || 10, volume: 1, fadeIn: 0, fadeOut: 0 });
      S.sel = { track: 'music', id: S.p.music[S.p.music.length - 1].id };
      if (!S.p.beat) setTimeout(() => detectBeatsFor(S.p.music[S.p.music.length - 1], true), 50);
    } else {
      const c = { id: uid(), src: m.src, in: 0, out: m.duration || 5, speed: 1, volume: 1 };
      let idx = S.p.video.length;
      if (at && at.track === 'video') idx = insertIndexAt(at.time);
      S.p.video.splice(idx, 0, c);
      S.sel = { track: 'video', id: c.id };
    }
  });
}
function insertIndexAt(time) {
  const L = layout();
  for (let i = 0; i < L.length; i++) if (time < (L[i].start + L[i].end) / 2) return i;
  return L.length;
}

async function uploadFiles(files) {
  const out = [];
  for (const f of files) {
    if (!/^(video|audio)\//.test(f.type) && !/\.(mp4|mov|webm|m4v|mkv|mp3|wav|m4a|aac|flac|ogg)$/i.test(f.name)) continue;
    toast(`Importing ${f.name}…`, 60000);
    const r = await fetch('/api/upload?name=' + encodeURIComponent(f.name), { method: 'PUT', body: f });
    out.push((await r.json()).src);
  }
  await loadMedia();
  toast(out.length ? `Imported ${out.length} file${out.length > 1 ? 's' : ''} into media/` : 'Only video and audio files can be imported');
  return out;
}

// ---------------- timeline rendering ----------------
const X = t => t * S.zoom;
const T = x => x / S.zoom;
function renderAll() {
  $('#projName').value = S.p.name || '';
  const [aw, ah] = (S.p.settings.aspect || '16:9').split(':').map(Number);
  fitStage();
  renderTimeline(); renderInspector(); renderBin(); updateTime();
  $('#emptyStage').style.display = S.p.video.length ? 'none' : 'grid';
}
function fitStage() {
  const [aw, ah] = (S.p.settings.aspect || '16:9').split(':').map(Number);
  const wrap = $('.stage-wrap'), W = wrap.clientWidth - 32, H = wrap.clientHeight - 32;
  let w = W, h = W * ah / aw;
  if (h > H) { h = H; w = H * aw / ah; }
  $('#stage').style.width = Math.max(0, w) + 'px'; $('#stage').style.height = Math.max(0, h) + 'px';
}
function renderTimeline() {
  const width = Math.max($('#tlScroll').clientWidth, X(contentEnd() + 20));
  $('#tlInner').style.width = width + 'px';
  renderRuler(width);
  const vt = $('#vidTrack'), mt = $('#musTrack'), ct = $('#capTrack');
  vt.innerHTML = ''; mt.innerHTML = ''; ct.innerHTML = '';
  for (const r of layout()) vt.append(videoClipEl(r));
  for (const m of S.p.music) mt.append(musicClipEl(m));
  for (const c of S.p.captions) ct.append(captionClipEl(c));
  placePlayhead();
}
function renderRuler(width) {
  const ru = $('#ruler'); ru.innerHTML = '';
  const steps = [0.5, 1, 2, 5, 10, 15, 30, 60, 120];
  const major = steps.find(s => X(s) >= 70) || 300;
  const minor = major / 5;
  const end = T(width);
  for (let i = 0; i * minor <= end; i++) {
    const t = i * minor, isMajor = i % 5 === 0;
    if (isMajor) { const k = el('div', 'tick', t === 0 ? '0' : (major < 1 ? t.toFixed(1) + 's' : fmtShort(t))); k.style.left = X(t) + 'px'; ru.append(k); }
    else { const k = el('div', 'minor'); k.style.left = X(t) + 'px'; ru.append(k); }
  }
  for (const b of beatTimes(end)) {
    const k = el('div', 'beat' + (b.bar ? ' bar' : '')); k.style.left = X(b.t) + 'px'; ru.append(k);
  }
  for (const n of S.p.notes) {
    const f = el('div', 'flag'); f.style.left = X(n.t) + 'px'; f.title = n.text || 'Note';
    f.addEventListener('pointerdown', e => { e.stopPropagation(); S.sel = { track: 'notes', id: n.id }; seek(n.t); renderInspector(); });
    ru.append(f);
  }
}
function beatTimes(end) {
  const b = S.p.beat; if (!b || !b.bpm) return [];
  const p = 60 / b.bpm; if (X(p) < 4) return [];
  const out = []; let i = Math.ceil((0 - b.offset) / p);
  for (let t = b.offset + i * p; t <= end; t = b.offset + (++i) * p) if (t >= 0) out.push({ t, bar: ((i % 4) + 4) % 4 === 0 });
  return out;
}
function clipShell(cls, left, width, sel) {
  const d = el('div', 'clip ' + cls + (sel ? ' sel' : ''));
  d.style.left = left + 'px'; d.style.width = Math.max(4, width) + 'px';
  d.append(el('div', 'edge l')); d.append(el('div', 'edge r'));
  return d;
}
function videoClipEl(r) {
  const c = r.c, w = X(r.end - r.start);
  const d = clipShell('video', X(r.start), w, S.sel && S.sel.id === c.id);
  d.dataset.track = 'video'; d.dataset.id = c.id;
  const name = c.src.split('/').pop();
  d.append(el('div', 'lbl', escapeHtml(name)));
  if ((c.speed || 1) !== 1) d.append(el('span', 'speed', c.speed + '×'));
  const info = mediaInfo(c.src);
  if (info.hasVideo && !info.hasAudio) d.append(el('span', 'badge noaudio', 'no sound'));
  else if (c.volume === 0) d.append(el('span', 'badge noaudio', 'muted'));
  const strip = el('div', 'strip');
  const [aw, ah] = (S.p.settings.aspect || '16:9').split(':').map(Number);
  const tw = 58 * aw / ah, n = clamp(Math.round(w / tw), 1, 16);
  for (let k = 0; k < n; k++) {
    const t = c.in + (k + 0.5) * (c.out - c.in) / n;
    const i = el('i'); i.style.backgroundImage = `url("${thumbUrl(c.src, Math.round(t * 4) / 4)}")`;
    strip.append(i);
  }
  d.append(strip);
  return d;
}
function musicClipEl(m) {
  const w = X(m.out - m.in);
  const d = clipShell('music', X(m.start), w, S.sel && S.sel.id === m.id);
  d.dataset.track = 'music'; d.dataset.id = m.id;
  d.append(el('div', 'lbl', escapeHtml(m.src.split('/').pop()) + (m.volume !== 1 ? ` · ${Math.round(m.volume * 100)}%` : '')));
  const cv = el('canvas'); d.append(cv);
  drawWave(cv, m, w);
  return d;
}
function captionClipEl(c) {
  const d = clipShell('caption', X(c.start), X(c.dur), S.sel && S.sel.id === c.id);
  d.dataset.track = 'captions'; d.dataset.id = c.id;
  d.append(el('div', 'lbl', escapeHtml(c.text || 'Caption')));
  return d;
}

// ---------------- waveforms + beat detection ----------------
const audioCache = new Map(); // src -> Promise<{peaks, rate, buffer}>
let actx = null;
function decode(src) {
  if (!audioCache.has(src)) {
    audioCache.set(src, (async () => {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const buf = await (await fetch(mediaUrl(src))).arrayBuffer();
      const ab = await actx.decodeAudioData(buf);
      const rate = 100, hop = Math.floor(ab.sampleRate / rate), n = Math.floor(ab.length / hop);
      const peaks = new Float32Array(n);
      const chs = [...Array(ab.numberOfChannels)].map((_, i) => ab.getChannelData(i));
      for (let i = 0; i < n; i++) {
        let mx = 0; const o = i * hop;
        for (let j = 0; j < hop; j += 4) for (const ch of chs) { const v = Math.abs(ch[o + j]); if (v > mx) mx = v; }
        peaks[i] = mx;
      }
      return { peaks, rate, ab };
    })().catch(e => { audioCache.delete(src); throw e; }));
  }
  return audioCache.get(src);
}
function drawWave(cv, m, w) {
  decode(m.src).then(({ peaks, rate }) => {
    const h = 34, dpr = window.devicePixelRatio || 1;
    const W = Math.min(Math.ceil(w), 16000);
    cv.width = W * dpr; cv.height = h * dpr;
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    g.fillStyle = 'rgba(160,230,215,.55)';
    const len = m.out - m.in;
    for (let x = 0; x < W; x += 2) {
      const a = Math.floor((m.in + (x / W) * len) * rate), b = Math.max(a + 1, Math.floor((m.in + ((x + 2) / W) * len) * rate));
      let mx = 0; for (let i = a; i < b && i < peaks.length; i++) if (peaks[i] > mx) mx = peaks[i];
      const bh = Math.max(1, mx * h * 0.95 * Math.min(1.6, m.volume || 0));
      g.fillRect(x, (h - bh) / 2, 1.4, bh);
    }
  }).catch(() => {});
}
// Tempo by autocorrelation of an onset envelope, then best phase. Good enough to cut on.
async function detectBeatsFor(m, quiet) {
  try {
    const { ab } = await decode(m.src);
    const sr = ab.sampleRate, hop = 512;
    const from = Math.floor(m.in * sr), to = Math.min(ab.length, Math.floor(Math.min(m.out, m.in + 120) * sr));
    const chs = [...Array(ab.numberOfChannels)].map((_, i) => ab.getChannelData(i));
    const n = Math.floor((to - from) / hop);
    const env = new Float32Array(n);
    let prev = 0;
    for (let i = 0; i < n; i++) {
      let e = 0; const o = from + i * hop;
      for (let j = 0; j < hop; j++) for (const ch of chs) { const v = ch[o + j] || 0; e += v * v; }
      const le = Math.log1p(e * 10);
      env[i] = Math.max(0, le - prev); prev = le;
    }
    const fr = sr / hop;
    let best = 0, bestLag = 0;
    for (let bpm = 60; bpm <= 200; bpm += 0.25) {
      const lag = 60 / bpm * fr;
      let s = 0;
      for (let i = 0; i + lag * 4 < n; i++) {
        const a = Math.floor(i + lag), b = Math.floor(i + 2 * lag);
        s += env[i] * (env[a] + 0.5 * env[b]);
      }
      s *= 1 - 0.35 * Math.abs(Math.log2(bpm / 120)); // gentle prior toward 120
      if (s > best) { best = s; bestLag = lag; }
    }
    if (!bestLag) throw new Error('no tempo');
    const bpm = Math.round(600 / (bestLag / fr)) / 10;
    let bestPh = 0, bestS = -1;
    for (let ph = 0; ph < bestLag; ph += 0.5) {
      let s = 0; for (let t = ph; t < n; t += bestLag) s += env[Math.floor(t)];
      if (s > bestS) { bestS = s; bestPh = ph; }
    }
    const offsetSrc = bestPh / fr; // seconds after m.in
    const period = 60 / bpm;
    const offset = ((m.start + offsetSrc) % period + period) % period;
    commit(() => { S.p.beat = { bpm, offset: Math.round(offset * 1000) / 1000, from: m.id }; });
    if (!quiet) toast(`Beat grid: ${bpm} BPM`);
  } catch (e) { if (!quiet) toast('Could not detect a beat in this track'); }
}

// ---------------- playhead + preview ----------------
function placePlayhead() { $('#playhead').style.left = X(S.t) + 'px'; }
function updateTime() {
  $('#tNow').textContent = fmt(S.t); $('#tTotal').textContent = fmt(playEnd());
  const b = S.p.beat;
  $('#beatInfo').textContent = b && b.bpm ? `${b.bpm} BPM · beat ${(Math.floor((S.t - b.offset) / (60 / b.bpm)) + 1)}` : '';
}
const vA = $('#vA'), vB = $('#vB');
let active = vA, activeClip = null;
function setSrc(v, src) { const u = mediaUrl(src) + '?v=' + Math.round(mediaInfo(src).mtime || 0); if (v.dataset.url !== u) { v.dataset.url = u; v.dataset.src = src; v.src = u; } }
function syncVideo(force) {
  const L = layout();
  const idx = L.findIndex(r => S.t >= r.start && S.t < r.end);
  const r = L[idx];
  if (!r) { vA.classList.remove('show'); vB.classList.remove('show'); vA.pause(); vB.pause(); activeClip = null; return; }
  const c = r.c, speed = c.speed || 1;
  const expected = c.in + (S.t - r.start) * speed;
  const other = active === vA ? vB : vA;
  if (activeClip !== c.id) {
    const v = other.dataset.clip === c.id ? other : active;
    setSrc(v, c.src); v.dataset.clip = c.id;
    try { v.currentTime = expected; } catch { }
    v.classList.add('show'); (v === vA ? vB : vA).classList.remove('show'); (v === vA ? vB : vA).pause();
    active = v; activeClip = c.id;
  } else if (force || Math.abs(active.currentTime - expected) > (S.playing ? 0.25 : 0.02)) {
    try { active.currentTime = expected; } catch { }
  }
  active.playbackRate = speed;
  active.volume = clamp(c.volume ?? 1, 0, 1); active.muted = (c.volume ?? 1) === 0;
  if (S.playing && active.paused) active.play().catch(() => { });
  if (!S.playing && !active.paused) active.pause();
  const next = L[idx + 1];
  if (S.playing && next && r.end - S.t < 1.5) {
    const o = active === vA ? vB : vA;
    if (o.dataset.clip !== next.c.id) { setSrc(o, next.c.src); o.dataset.clip = next.c.id; try { o.currentTime = next.c.in; } catch { } o.pause(); }
  }
}
const musicEls = new Map();
function syncMusic() {
  const ids = new Set();
  for (const m of S.p.music) {
    ids.add(m.id);
    let a = musicEls.get(m.id);
    if (!a) { a = new Audio(); a.preload = 'auto'; musicEls.set(m.id, a); }
    if (a.dataset.src !== m.src) { a.dataset.src = m.src; a.src = mediaUrl(m.src); }
    const local = S.t - m.start, len = m.out - m.in;
    if (S.playing && local >= 0 && local < len) {
      const exp = m.in + local;
      if (Math.abs(a.currentTime - exp) > 0.25) a.currentTime = exp;
      let g = m.volume ?? 1;
      if (m.fadeIn > 0 && local < m.fadeIn) g *= local / m.fadeIn;
      if (m.fadeOut > 0 && len - local < m.fadeOut) g *= (len - local) / m.fadeOut;
      a.volume = clamp(g, 0, 1);
      if (a.paused) a.play().catch(() => { });
    } else if (!a.paused) a.pause();
  }
  for (const [id, a] of musicEls) if (!ids.has(id)) { a.pause(); musicEls.delete(id); }
}
function syncCaption() {
  const c = S.p.captions.find(c => S.t >= c.start && S.t < c.start + c.dur);
  const o = $('#capOverlay');
  o.textContent = c ? c.text : '';
  o.style.fontSize = ($('#stage').clientHeight * 0.05) + 'px';
}
function seek(t) {
  S.t = clamp(t, 0, Math.max(contentEnd(), 0));
  if (S.playing) { t0 = S.t; w0 = performance.now(); }
  syncVideo(true); syncCaption(); if (S.playing) syncMusic();
  placePlayhead(); updateTime();
}
let t0 = 0, w0 = 0;
function play() {
  if (S.playing) return pause();
  if (S.t >= playEnd() - 0.02) S.t = 0;
  S.playing = true; t0 = S.t; w0 = performance.now();
  $('#playIcon').innerHTML = ICON_PAUSE;
  syncVideo(true); syncMusic();
  requestAnimationFrame(tick);
}
function pause() {
  S.playing = false; $('#playIcon').innerHTML = ICON_PLAY;
  vA.pause(); vB.pause(); syncMusic();
}
function tick() {
  if (!S.playing) return;
  S.t = t0 + (performance.now() - w0) / 1000;
  if (S.t >= playEnd()) { S.t = playEnd(); pause(); }
  syncVideo(false); syncMusic(); syncCaption(); placePlayhead(); updateTime(); followPlayhead();
  requestAnimationFrame(tick);
}
function followPlayhead() {
  const sc = $('#tlScroll'), x = X(S.t);
  if (x > sc.scrollLeft + sc.clientWidth - 40) sc.scrollLeft = x - 80;
}

// ---------------- selection ----------------
function findSel() {
  if (!S.sel) return null;
  const arr = { video: S.p.video, music: S.p.music, captions: S.p.captions, notes: S.p.notes }[S.sel.track] || [];
  return arr.find(x => x.id === S.sel.id) || null;
}
function select(track, id) { S.sel = id ? { track, id } : null; renderTimeline(); renderInspector(); }

// ---------------- pointer: clips, ruler ----------------
let snapLine = null;
function snapTargets(excludeId) {
  const out = [0, S.t];
  for (const r of layout()) if (r.c.id !== excludeId) out.push(r.start, r.end);
  for (const m of S.p.music) if (m.id !== excludeId) out.push(m.start, m.start + m.out - m.in);
  for (const b of beatTimes(contentEnd() + 30)) out.push(b.t);
  return out;
}
function snapTime(t, excludeId) {
  if (!S.snap) return t;
  const th = 8 / S.zoom; let best = t, bd = th;
  for (const s of snapTargets(excludeId)) { const d = Math.abs(s - t); if (d < bd) { bd = d; best = s; } }
  showSnap(best !== t ? best : null);
  return best;
}
function showSnap(t) {
  if (t == null) { if (snapLine) snapLine.style.display = 'none'; return; }
  if (!snapLine) { snapLine = el('div', 'snap-line'); $('#tlInner').append(snapLine); }
  snapLine.style.display = 'block'; snapLine.style.left = X(t) + 'px';
}

$('#tlInner').addEventListener('pointerdown', e => {
  const clipEl = e.target.closest('.clip');
  if (!clipEl) {
    if (e.target.closest('.ruler') || e.target.closest('.track')) {
      const scrub = ev => seek(T(ev.clientX - $('#tlInner').getBoundingClientRect().left));
      if (e.target.closest('.track')) select(null, null);
      scrub(e);
      const mv = ev => scrub(ev), up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    }
    return;
  }
  const track = clipEl.dataset.track, id = clipEl.dataset.id;
  const mode = e.target.classList.contains('l') ? 'l' : e.target.classList.contains('r') ? 'r' : 'move';
  select(track, id);
  const item = findSel(); if (!item) return;
  const orig = JSON.parse(JSON.stringify(item));
  const before = JSON.stringify(S.p);
  const x0 = e.clientX;
  const info = mediaInfo(item.src || '');
  const srcDur = info.duration || Infinity;
  let moved = false;
  const L0 = layout(); const r0 = L0.find(r => r.c.id === id);
  const node = $(`.clip[data-id="${id}"]`);
  const onMove = ev => {
    const dt = T(ev.clientX - x0);
    if (Math.abs(ev.clientX - x0) > 2) moved = true;
    if (!moved) return;
    if (track === 'video') {
      const sp = orig.speed || 1;
      if (mode === 'l') item.in = clamp(orig.in + dt * sp, 0, orig.out - 0.1);
      else if (mode === 'r') {
        const edge = snapTime(r0.start + (orig.out - orig.in) / sp + dt, id);
        item.out = clamp(orig.in + (edge - r0.start) * sp, orig.in + 0.1, srcDur);
      } else {
        node.classList.add('dragging');
        node.style.transform = `translateX(${ev.clientX - x0}px)`;
        const center = r0.start + dt + (r0.end - r0.start) / 2;
        const others = L0.filter(r => r.c.id !== id);
        let idx = others.findIndex(r => center < (r.start + r.end) / 2);
        if (idx < 0) idx = others.length;
        const mk = $('#dropMarker');
        const mx = idx < others.length ? others[idx].start - (others[idx].start > r0.start ? (r0.end - r0.start) : 0) : others.length ? others[others.length - 1].end - (others[others.length - 1].end > r0.start ? (r0.end - r0.start) : 0) : 0;
        mk.style.display = 'block'; mk.style.left = X(Math.max(0, mx)) + 'px'; mk.style.top = '60px'; mk.style.height = '76px';
        node.dataset.dropIdx = idx;
        return;
      }
    } else if (track === 'music') {
      if (mode === 'l') {
        const d = clamp(dt, -orig.in, orig.out - orig.in - 0.1);
        const st = snapTime(orig.start + d, id); const d2 = clamp(st - orig.start, -orig.in, orig.out - orig.in - 0.1);
        item.in = orig.in + d2; item.start = Math.max(0, orig.start + d2);
      } else if (mode === 'r') {
        const edge = snapTime(orig.start + (orig.out - orig.in) + dt, id);
        item.out = clamp(orig.in + edge - orig.start, orig.in + 0.1, srcDur);
      } else {
        let st = Math.max(0, orig.start + dt);
        const s1 = snapTime(st, id);
        if (s1 !== st) st = s1; else { const e2 = snapTime(st + orig.out - orig.in, id); st = e2 - (orig.out - orig.in); }
        item.start = Math.max(0, st);
      }
    } else if (track === 'captions') {
      if (mode === 'l') { const st = snapTime(orig.start + dt, id); const d = clamp(st - orig.start, -orig.start, orig.dur - 0.1); item.start = orig.start + d; item.dur = orig.dur - d; }
      else if (mode === 'r') { const edge = snapTime(orig.start + orig.dur + dt, id); item.dur = Math.max(0.1, edge - orig.start); }
      else item.start = Math.max(0, snapTime(orig.start + dt, id));
    }
    renderTimeline(); updateTime();
  };
  const onUp = () => {
    removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp);
    showSnap(null); $('#dropMarker').style.display = 'none';
    if (track === 'video' && mode === 'move' && moved) {
      const idx = Number(node.dataset.dropIdx);
      if (!Number.isNaN(idx)) { const i0 = S.p.video.findIndex(c => c.id === id); const [c] = S.p.video.splice(i0, 1); S.p.video.splice(idx, 0, c); }
    }
    if (JSON.stringify(S.p) !== before) {
      undoStack.push(before); redoStack.length = 0; updateUndo(); scheduleSave();
    }
    renderAll(); seek(S.t);
  };
  addEventListener('pointermove', onMove); addEventListener('pointerup', onUp);
});

// drag from bin / desktop onto tracks
for (const tr of ['#vidTrack', '#musTrack']) {
  const t = $(tr);
  t.addEventListener('dragover', e => { e.preventDefault(); t.classList.add('drop-ok'); });
  t.addEventListener('dragleave', () => t.classList.remove('drop-ok'));
  t.addEventListener('drop', async e => {
    e.preventDefault(); e.stopPropagation(); t.classList.remove('drop-ok');
    const time = T(e.clientX - $('#tlInner').getBoundingClientRect().left);
    const track = t.dataset.track;
    let srcs = [];
    const s = e.dataTransfer.getData('text/x-cut-src');
    if (s) srcs = [s];
    else if (e.dataTransfer.files.length) srcs = await uploadFiles([...e.dataTransfer.files]);
    for (const src of srcs) { const m = S.byName.get(src); if (m) addMedia(m, { track: m.kind === 'audio' ? 'music' : track, time }); }
  });
}
document.addEventListener('dragover', e => e.preventDefault());
document.addEventListener('drop', async e => { e.preventDefault(); if (e.dataTransfer.files.length) await uploadFiles([...e.dataTransfer.files]); });

// ---------------- edit actions ----------------
function splitAtPlayhead() {
  const t = S.t;
  const sel = findSel();
  if (sel && S.sel.track === 'music' && t > sel.start && t < sel.start + sel.out - sel.in) {
    return commit(() => { const at = sel.in + (t - sel.start); const b = { ...sel, id: uid(), in: at, start: t, fadeIn: 0 }; sel.out = at; sel.fadeOut = 0; S.p.music.push(b); });
  }
  if (sel && S.sel.track === 'captions' && t > sel.start && t < sel.start + sel.dur) {
    return commit(() => { const b = { ...sel, id: uid(), start: t, dur: sel.start + sel.dur - t }; sel.dur = t - sel.start; S.p.captions.push(b); });
  }
  const r = layout().find(r => t > r.start + 0.02 && t < r.end - 0.02);
  if (!r) return toast('Put the playhead over a clip to split it');
  commit(() => {
    const c = r.c, at = c.in + (t - r.start) * (c.speed || 1);
    const b = { ...c, id: uid(), in: at };
    c.out = at;
    S.p.video.splice(S.p.video.indexOf(c) + 1, 0, b);
    S.sel = { track: 'video', id: b.id };
  });
}
function deleteSel() {
  if (!S.sel) return;
  const { track, id } = S.sel;
  commit(() => {
    const arr = { video: S.p.video, music: S.p.music, captions: S.p.captions, notes: S.p.notes }[track];
    const i = arr.findIndex(x => x.id === id); if (i >= 0) arr.splice(i, 1);
    if (track === 'music' && S.p.beat && S.p.beat.from === id) S.p.beat = null;
    S.sel = null;
  });
  seek(Math.min(S.t, contentEnd()));
}
function addCaption() {
  const c = { id: uid(), text: '', start: S.t, dur: 2 };
  commit(() => { S.p.captions.push(c); S.sel = { track: 'captions', id: c.id }; });
  setTimeout(() => { const ta = $('#inspBody textarea'); ta && ta.focus(); }, 30);
}
function addNote() {
  const n = { id: uid(), t: Math.round(S.t * 100) / 100, text: '' };
  commit(() => { S.p.notes.push(n); S.p.notes.sort((a, b) => a.t - b.t); S.sel = { track: 'notes', id: n.id }; });
  setTimeout(() => { const ta = $('#inspBody textarea'); ta && ta.focus(); }, 30);
}
async function grabFrame() {
  const L = layout(); const r = L.find(r => S.t >= r.start && S.t < r.end) || L[L.length - 1];
  if (!r) return toast('Nothing on the video track yet');
  const t = r.c.in + (Math.min(S.t, r.end - 0.001) - r.start) * (r.c.speed || 1);
  const j = await (await fetch('/api/frame', { method: 'POST', body: JSON.stringify({ src: r.c.src, t }) })).json();
  toast(j.file ? `Saved ${j.file}` : (j.error || 'Could not save frame'), 4000);
}
function stepCut(dir) {
  const pts = [0, ...layout().map(r => r.end)];
  const t = dir > 0 ? pts.find(p => p > S.t + 0.01) : [...pts].reverse().find(p => p < S.t - 0.01);
  if (t != null) seek(t);
}

// ---------------- inspector ----------------
function field(label, input) { const f = el('label', 'field'); f.append(el('span', '', label)); f.append(input); return f; }
function numInput(val, step, onChange) {
  const i = el('input'); i.type = 'number'; i.step = step; i.value = (Math.round(val * 100) / 100).toString();
  i.addEventListener('change', () => { const v = parseFloat(i.value); if (!Number.isNaN(v)) onChange(v); });
  return i;
}
function selectInput(opts, val, onChange) {
  const s = el('select');
  for (const [v, l] of opts) { const o = el('option', '', l); o.value = v; if (String(v) === String(val)) o.selected = true; s.append(o); }
  s.addEventListener('change', () => onChange(s.value));
  return s;
}
function sliderInput(val, min, max, step, fmtv, onInput, onCommit) {
  const w = el('div', 'slider');
  const r = el('input'); r.type = 'range'; r.min = min; r.max = max; r.step = step; r.value = val;
  const v = el('span', 'val', fmtv(val));
  let snap = null;
  r.addEventListener('pointerdown', () => { snap = JSON.stringify(S.p); });
  r.addEventListener('input', () => { v.textContent = fmtv(+r.value); onInput(+r.value); });
  r.addEventListener('change', () => { if (snap) { undoStack.push(snap); redoStack.length = 0; updateUndo(); snap = null; } onCommit && onCommit(); scheduleSave(); renderTimeline(); });
  w.append(r, v); return w;
}
function section(title) { const s = el('div', 'insp-section'); if (title) s.append(el('div', 'insp-h', title)); return s; }
function btn(label, fn, cls = 'btn small') { const b = el('button', cls, label); b.onclick = fn; return b; }

function renderInspector() {
  const body = $('#inspBody'); body.innerHTML = '';
  const item = findSel();
  const track = S.sel && S.sel.track;
  if (!item) { $('#inspTitle').textContent = 'Project'; return projectInspector(body); }
  if (track === 'video') {
    $('#inspTitle').textContent = 'Clip';
    const info = mediaInfo(item.src);
    const s1 = section();
    s1.append(el('div', 'nm', `<b>${escapeHtml(item.src.split('/').pop())}</b>`));
    const kv = el('dl', 'kv');
    kv.innerHTML = `<dt>Folder</dt><dd>${escapeHtml(item.src.includes('/') ? item.src.slice(0, item.src.lastIndexOf('/')) : '.')}</dd><dt>Source</dt><dd>${info.width || '?'}×${info.height || '?'} · ${fmtShort(info.duration || 0)}</dd><dt>On timeline</dt><dd>${dur(item).toFixed(2)} s</dd>`;
    s1.append(kv);
    if (info.hasVideo && !info.hasAudio) s1.append(el('div', 'warn-box', 'This clip has no sound. Every clip should carry ambience and foley, so regenerate it with audio on or add sound before export.'));
    body.append(s1);
    const s2 = section('Trim');
    const row = el('div', 'row2');
    row.append(field('In (s)', numInput(item.in, 0.01, v => commit(() => { item.in = clamp(v, 0, item.out - 0.1); }))));
    row.append(field('Out (s)', numInput(item.out, 0.01, v => commit(() => { item.out = clamp(v, item.in + 0.1, info.duration || Infinity); }))));
    s2.append(row);
    s2.append(field('Speed', selectInput([[0.25, '0.25×'], [0.5, '0.5×'], [0.6, '0.6×'], [0.75, '0.75×'], [1, '1×'], [1.25, '1.25×'], [1.5, '1.5×'], [2, '2×']], item.speed || 1, v => commit(() => { item.speed = parseFloat(v); }))));
    body.append(s2);
    const s3 = section('Clip sound');
    s3.append(sliderInput(item.volume ?? 1, 0, 2, 0.01, v => Math.round(v * 100) + '%', v => { item.volume = v; syncVideo(true); }));
    body.append(s3);
    const s4 = section();
    const br = el('div', 'btn-row');
    br.append(btn('Grab frame', grabFrame), btn('Show file', () => fetch('/api/reveal', { method: 'POST', body: JSON.stringify({ src: item.src }) })), btn('Duplicate', () => commit(() => { const i = S.p.video.indexOf(item); S.p.video.splice(i + 1, 0, { ...item, id: uid() }); })));
    s4.append(br); body.append(s4);
  } else if (track === 'music') {
    $('#inspTitle').textContent = 'Music';
    const s1 = section();
    s1.append(el('div', 'nm', `<b>${escapeHtml(item.src.split('/').pop())}</b>`));
    body.append(s1);
    const s2 = section('Placement');
    const r3 = el('div', 'row3');
    r3.append(field('Starts at', numInput(item.start, 0.01, v => commit(() => { item.start = Math.max(0, v); }))));
    r3.append(field('From (s)', numInput(item.in, 0.01, v => commit(() => { item.in = clamp(v, 0, item.out - 0.1); }))));
    r3.append(field('To (s)', numInput(item.out, 0.01, v => commit(() => { item.out = Math.max(item.in + 0.1, v); }))));
    s2.append(r3);
    s2.append(el('div', 'hint', 'Tip: set "From" to where your song section begins, like 2:23 = 143.'));
    body.append(s2);
    const s3 = section('Volume and fades');
    s3.append(sliderInput(item.volume ?? 1, 0, 2, 0.01, v => Math.round(v * 100) + '%', v => { item.volume = v; }));
    const r2 = el('div', 'row2');
    r2.append(field('Fade in (s)', numInput(item.fadeIn || 0, 0.1, v => commit(() => { item.fadeIn = Math.max(0, v); }))));
    r2.append(field('Fade out (s)', numInput(item.fadeOut || 0, 0.1, v => commit(() => { item.fadeOut = Math.max(0, v); }))));
    s3.append(r2); body.append(s3);
    const s4 = section('Beat grid');
    s4.append(el('div', 'hint', 'Detect the tempo to get beat ticks on the ruler. Trims and moves snap to them.'));
    s4.append(btn('Detect beats from this track', () => detectBeatsFor(item)));
    body.append(s4);
  } else if (track === 'captions') {
    $('#inspTitle').textContent = 'Caption';
    const s = section();
    const ta = el('textarea'); ta.value = item.text; ta.placeholder = 'Subtitle text';
    let snapT = null;
    ta.addEventListener('focus', () => { snapT = JSON.stringify(S.p); });
    ta.addEventListener('input', () => { item.text = ta.value; scheduleSave(); syncCaption(); const l = $(`.clip[data-id="${item.id}"] .lbl`); if (l) l.textContent = ta.value || 'Caption'; });
    ta.addEventListener('blur', () => { if (snapT && snapT !== JSON.stringify(S.p)) { undoStack.push(snapT); redoStack.length = 0; updateUndo(); } });
    s.append(field('Text', ta));
    const r2 = el('div', 'row2');
    r2.append(field('Start (s)', numInput(item.start, 0.01, v => commit(() => { item.start = Math.max(0, v); }))));
    r2.append(field('Length (s)', numInput(item.dur, 0.1, v => commit(() => { item.dur = Math.max(0.1, v); }))));
    s.append(r2);
    s.append(el('div', 'hint', 'Captions are burned into the export, white with a dark outline, bottom center.'));
    body.append(s);
  } else if (track === 'notes') {
    $('#inspTitle').textContent = 'Review note';
    const s = section();
    const ta = el('textarea'); ta.value = item.text; ta.placeholder = 'What should change here? Your agent reads these from cut.json.';
    ta.addEventListener('input', () => { item.text = ta.value; scheduleSave(); });
    ta.addEventListener('blur', () => renderTimeline());
    s.append(field('Note at ' + fmt(item.t), ta));
    s.append(btn('Jump to note', () => seek(item.t)));
    body.append(s);
  }
}
function projectInspector(body) {
  const s1 = section('Format');
  const r = el('div', 'row2');
  r.append(field('Aspect', selectInput([['16:9', '16:9 wide'], ['9:16', '9:16 vertical'], ['1:1', '1:1 square'], ['4:5', '4:5 portrait'], ['2.39:1', '2.39:1 scope']], S.p.settings.aspect, v => commit(() => { S.p.settings.aspect = v; }))));
  r.append(field('Frame rate', selectInput([[24, '24'], [25, '25'], [30, '30'], [60, '60']], S.p.settings.fps, v => commit(() => { S.p.settings.fps = Number(v); }))));
  s1.append(r);
  body.append(s1);

  const s2 = section('Beat grid');
  const b = S.p.beat || { bpm: '', offset: 0 };
  const r2 = el('div', 'row2');
  r2.append(field('BPM', numInput(b.bpm || 0, 0.1, v => commit(() => { S.p.beat = { ...(S.p.beat || { offset: 0 }), bpm: v > 0 ? v : 0 }; }))));
  r2.append(field('First beat (s)', numInput(b.offset || 0, 0.01, v => commit(() => { S.p.beat = { ...(S.p.beat || { bpm: 120 }), offset: v }; }))));
  s2.append(r2);
  const br = el('div', 'btn-row');
  br.append(btn('Half', () => S.p.beat && commit(() => { S.p.beat.bpm = Math.round(S.p.beat.bpm * 5) / 10; })));
  br.append(btn('Double', () => S.p.beat && commit(() => { S.p.beat.bpm = Math.round(S.p.beat.bpm * 20) / 10; })));
  br.append(btn('Beat at playhead', () => commit(() => { S.p.beat = { ...(S.p.beat || { bpm: 120 }), offset: Math.round(S.t * 1000) / 1000 }; })));
  br.append(btn('Clear', () => commit(() => { S.p.beat = null; })));
  s2.append(br);
  body.append(s2);

  const s3 = section('Review notes');
  if (!S.p.notes.length) s3.append(el('div', 'hint', 'Press N while watching to drop a note. Your agent reads them and fixes the cut or the clips.'));
  for (const n of S.p.notes) {
    const row = el('div', 'note-row');
    row.append(el('span', 'nt', fmt(n.t)), el('span', '', escapeHtml(n.text || '(empty)')));
    row.onclick = () => { seek(n.t); select('notes', n.id); };
    s3.append(row);
  }
  body.append(s3);

  const silent = S.p.video.filter(c => { const i = mediaInfo(c.src); return i.hasVideo && !i.hasAudio; });
  if (silent.length) {
    const s = section('Checks');
    s.append(el('div', 'warn-box', `${silent.length} clip${silent.length > 1 ? 's have' : ' has'} no sound: ${silent.map(c => escapeHtml(c.src.split('/').pop())).join(', ')}`));
    body.append(s);
  }

  const s4 = section('Shortcuts');
  s4.append(el('div', 'keys', [['Space', 'Play / pause'], ['S', 'Split at playhead'], ['Del', 'Delete selected'], ['← →', 'Step a frame (Shift: 1 s)'], ['↑ ↓', 'Previous / next cut'], ['T', 'Caption at playhead'], ['N', 'Review note'], ['F', 'Grab frame as PNG'], ['+ −', 'Zoom'], ['Ctrl/Cmd Z', 'Undo']].map(([k, d]) => `<span><kbd>${k}</kbd></span><span>${d}</span>`).join('')));
  body.append(s4);
}

// ---------------- export ----------------
let exPoll = null;
function openExport() {
  pause();
  $('#exName').value = S.p.name || 'cut';
  $('#exRes').value = String(S.p.settings.resolution || 1080);
  $('#exFps').value = String(S.p.settings.fps || 30);
  $('#exDone').hidden = true; $('#exProgress').hidden = true; $('#exGo').disabled = false;
  $('#exportDlg').hidden = false;
}
async function startExport() {
  const res = Number($('#exRes').value), f = Number($('#exFps').value);
  commit(() => { S.p.settings.resolution = res; S.p.settings.fps = f; });
  await save();
  $('#exGo').disabled = true; $('#exProgress').hidden = false; $('#exDone').hidden = true;
  const r = await fetch('/api/export', { method: 'POST', body: JSON.stringify({ name: $('#exName').value }) });
  if (!r.ok) { $('#exMsg').textContent = (await r.json()).error; $('#exGo').disabled = false; return; }
  clearInterval(exPoll);
  exPoll = setInterval(async () => {
    const j = await (await fetch('/api/export/status')).json();
    $('#exBar').style.width = (100 * (j.step || 0) / (j.total || 1)) + '%';
    $('#exMsg').textContent = j.message || '';
    if (j.status === 'done' || j.status === 'error') {
      clearInterval(exPoll); $('#exGo').disabled = false; $('#exProgress').hidden = true; $('#exDone').hidden = false;
      if (j.status === 'done') {
        $('#exDone').innerHTML = `Saved <b>${escapeHtml(j.output)}</b><br><a href="${mediaUrl(j.output)}" target="_blank">Watch</a> · <a href="#" id="exReveal">Show in folder</a>`;
        $('#exReveal').onclick = e => { e.preventDefault(); fetch('/api/reveal', { method: 'POST', body: JSON.stringify({ src: j.output }) }); };
      } else $('#exDone').innerHTML = `<span style="color:var(--warn)">Export failed:</span> ${escapeHtml(j.error)}`;
    }
  }, 600);
}

// ---------------- toast ----------------
let toastTimer = null;
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, ms); }

// ---------------- wiring ----------------
$('#playBtn').onclick = play;
$('#prevBtn').onclick = () => stepCut(-1);
$('#nextBtn').onclick = () => stepCut(1);
$('#splitBtn').onclick = splitAtPlayhead;
$('#deleteBtn').onclick = deleteSel;
$('#capBtn').onclick = addCaption;
$('#noteBtn').onclick = addNote;
$('#frameBtn').onclick = grabFrame;
$('#snapBtn').onclick = () => { S.snap = !S.snap; $('#snapBtn').classList.toggle('on', S.snap); };
$('#undoBtn').onclick = undo; $('#redoBtn').onclick = redo;
$('#exportBtn').onclick = openExport;
$('#exCancel').onclick = () => { $('#exportDlg').hidden = true; };
$('#exGo').onclick = startExport;
$('#refreshBtn').onclick = () => loadMedia().then(() => toast('Folder rescanned'));
$('#fileInput').onchange = e => uploadFiles([...e.target.files]).then(() => { e.target.value = ''; });
$('#binSearch').oninput = e => { S.binQuery = e.target.value; renderBin(); };
document.querySelectorAll('.bin-tabs .tab').forEach(b => b.onclick = () => { document.querySelectorAll('.bin-tabs .tab').forEach(x => x.classList.remove('active')); b.classList.add('active'); S.binKind = b.dataset.kind; renderBin(); });
$('#projName').addEventListener('change', e => commit(() => { S.p.name = e.target.value.trim() || 'cut'; }));
function setZoom(z, anchorT) {
  const sc = $('#tlScroll'); const at = anchorT ?? S.t; const off = X(at) - sc.scrollLeft;
  S.zoom = clamp(z, 10, 400); $('#zoom').value = S.zoom; renderTimeline(); sc.scrollLeft = X(at) - off;
}
$('#zoom').oninput = e => setZoom(+e.target.value);
$('#tlScroll').addEventListener('wheel', e => {
  if (e.ctrlKey || e.metaKey) { e.preventDefault(); const sc = $('#tlScroll'); const t = T(e.clientX - sc.getBoundingClientRect().left + sc.scrollLeft); setZoom(S.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), t); }
  else if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { $('#tlScroll').scrollLeft += e.deltaY; e.preventDefault(); }
}, { passive: false });
addEventListener('resize', () => { fitStage(); renderTimeline(); syncCaption(); });
addEventListener('focus', () => loadMedia());
setInterval(() => { if (!S.playing && document.visibilityState === 'visible') loadMedia(); }, 10000);

addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, select')) { if (e.key === 'Escape') e.target.blur(); return; }
  const mod = e.metaKey || e.ctrlKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (mod) return;
  const k = e.key;
  if (k === ' ') { e.preventDefault(); play(); }
  else if (k === 's' || k === 'S') splitAtPlayhead();
  else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); deleteSel(); }
  else if (k === 'ArrowLeft') { e.preventDefault(); seek(S.t - (e.shiftKey ? 1 : 1 / fps())); }
  else if (k === 'ArrowRight') { e.preventDefault(); seek(S.t + (e.shiftKey ? 1 : 1 / fps())); }
  else if (k === 'ArrowUp') { e.preventDefault(); stepCut(-1); }
  else if (k === 'ArrowDown') { e.preventDefault(); stepCut(1); }
  else if (k === 't' || k === 'T') { e.preventDefault(); addCaption(); }
  else if (k === 'n' || k === 'N') { e.preventDefault(); addNote(); }
  else if (k === 'f' || k === 'F') grabFrame();
  else if (k === '+' || k === '=') setZoom(S.zoom * 1.25);
  else if (k === '-' || k === '_') setZoom(S.zoom / 1.25);
  else if (k === 'Escape') select(null, null);
  else if (k === 'Home') seek(0);
  else if (k === 'End') seek(playEnd());
});

(async function init() {
  await loadProject();
  await loadMedia();
  renderAll(); updateUndo(); seek(0);
  // make sure music in the saved project gets a beat grid when none was stored
  if (!S.p.beat && S.p.music[0]) detectBeatsFor(S.p.music[0], true);
})();
