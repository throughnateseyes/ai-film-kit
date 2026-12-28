#!/usr/bin/env node
// Cut: a minimal local video editor for AI-generated clips.
// Zero npm dependencies. Needs ffmpeg + ffprobe on PATH (or FFMPEG_PATH / FFPROBE_PATH).
// Usage: node server.js [film-folder] [--port 4321] [--no-open]
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { spawn, execFile } = require('child_process');

// ---------- args ----------
const argv = process.argv.slice(2);
let folderArg = null, port = 4321, autoOpen = true;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--port') port = parseInt(argv[++i], 10);
  else if (a === '--no-open') autoOpen = false;
  else if (!folderArg) folderArg = a;
}
const ROOT = path.resolve(folderArg || process.cwd());
const PROJECT = path.join(ROOT, 'cut.json');
const CACHE = path.join(ROOT, '.cut');
const PUBLIC = path.join(__dirname, 'public');
const FONT = path.join(__dirname, 'fonts', 'Inter-SemiBold.ttf');
const FFMPEG = process.env.FFMPEG_PATH || 'ffmpeg';
const FFPROBE = process.env.FFPROBE_PATH || 'ffprobe';

const VIDEO_EXT = new Set(['.mp4', '.mov', '.webm', '.m4v', '.mkv']);
const AUDIO_EXT = new Set(['.mp3', '.wav', '.m4a', '.aac', '.flac', '.ogg']);
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);
const SKIP_DIRS = new Set(['node_modules', '.git', '.cut', 'exports']);

fs.mkdirSync(CACHE, { recursive: true });

// ---------- helpers ----------
function inside(rel) {
  const abs = path.resolve(ROOT, rel || '');
  if (abs !== ROOT && !abs.startsWith(ROOT + path.sep)) throw new Error('path outside project');
  return abs;
}
function toRel(abs) { return path.relative(ROOT, abs).split(path.sep).join('/'); }
function send(res, code, body, type = 'application/json') {
  const data = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(data);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function run(cmd, args, onStderr) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { windowsHide: true });
    let err = '';
    p.stderr.on('data', d => { const s = d.toString(); err += s; if (err.length > 20000) err = err.slice(-20000); onStderr && onStderr(s); });
    p.stdout.on('data', () => {});
    p.on('error', reject);
    p.on('close', code => code === 0 ? resolve() : reject(new Error(`${path.basename(cmd)} failed (${code}): ${err.split('\n').slice(-6).join(' ')}`)));
  });
}
function hasBinary(bin) {
  return new Promise(r => execFile(bin, ['-version'], { windowsHide: true }, e => r(!e)));
}

// ---------- probe ----------
const probeCache = new Map();
function probe(abs) {
  const st = fs.statSync(abs);
  const key = abs + ':' + st.mtimeMs;
  if (probeCache.has(key)) return Promise.resolve(probeCache.get(key));
  return new Promise((resolve) => {
    execFile(FFPROBE, ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', abs],
      { windowsHide: true, maxBuffer: 4 << 20 }, (err, out) => {
        let info = { duration: 0, hasVideo: false, hasAudio: false };
        if (!err) {
          try {
            const j = JSON.parse(out);
            const v = (j.streams || []).find(s => s.codec_type === 'video' && !(s.disposition && s.disposition.attached_pic));
            const a = (j.streams || []).find(s => s.codec_type === 'audio');
            info = {
              duration: parseFloat(j.format && j.format.duration) || parseFloat(v && v.duration) || 0,
              hasVideo: !!v, hasAudio: !!a,
              width: v ? v.width : 0, height: v ? v.height : 0,
              fps: v && v.avg_frame_rate ? (() => { const [n, d] = v.avg_frame_rate.split('/').map(Number); return d ? n / d : 0; })() : 0,
            };
          } catch (e) { /* ignore */ }
        }
        probeCache.set(key, info);
        resolve(info);
      });
  });
}

// ---------- media listing ----------
function walk(dir, depth, out) {
  let entries = [];
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    if (e.name.startsWith('.') && e.name !== '.') continue;
    const abs = path.join(dir, e.name);
    if (e.isDirectory()) { if (depth < 4 && !SKIP_DIRS.has(e.name)) walk(abs, depth + 1, out); continue; }
    const ext = path.extname(e.name).toLowerCase();
    const kind = VIDEO_EXT.has(ext) ? 'video' : AUDIO_EXT.has(ext) ? 'audio' : IMAGE_EXT.has(ext) ? 'image' : null;
    if (kind) out.push({ abs, kind });
  }
}
async function listMedia() {
  const found = [];
  walk(ROOT, 0, found);
  found.sort((a, b) => a.abs.localeCompare(b.abs, undefined, { numeric: true }));
  const items = [];
  for (const f of found.slice(0, 600)) {
    const st = fs.statSync(f.abs);
    const info = f.kind === 'image' ? { duration: 0 } : await probe(f.abs);
    if (f.kind === 'video' && !info.hasVideo && info.hasAudio) f.kind = 'audio';
    items.push({ src: toRel(f.abs), name: path.basename(f.abs), kind: f.kind, size: st.size, mtime: st.mtimeMs, ...info });
  }
  return items;
}

// ---------- project ----------
function defaultProject() {
  return {
    version: 1,
    name: path.basename(ROOT),
    settings: { aspect: '16:9', resolution: 1080, fps: 30 },
    video: [],     // sequential main track: {id, src, in, out, speed, volume}
    music: [],     // free-placed: {id, src, start, in, out, volume, fadeIn, fadeOut}
    captions: [],  // {id, text, start, dur}
    notes: [],     // review notes at a time: {id, t, text}
    beat: null,    // {bpm, offset} in timeline seconds, from the first music item
  };
}
function readProject() {
  if (!fs.existsSync(PROJECT)) return { project: defaultProject(), mtime: 0 };
  const st = fs.statSync(PROJECT);
  try { return { project: { ...defaultProject(), ...JSON.parse(fs.readFileSync(PROJECT, 'utf8')) }, mtime: st.mtimeMs }; }
  catch (e) { return { project: defaultProject(), mtime: st.mtimeMs, error: 'cut.json is not valid JSON: ' + e.message }; }
}
function writeProject(p) {
  const tmp = PROJECT + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(p, null, 2));
  fs.renameSync(tmp, PROJECT);
  return fs.statSync(PROJECT).mtimeMs;
}

// ---------- thumbnails ----------
const thumbJobs = new Map();
function thumb(rel, t) {
  const abs = inside(rel);
  const st = fs.statSync(abs);
  const key = crypto.createHash('md5').update(abs + st.mtimeMs + ':' + t.toFixed(2)).digest('hex');
  const out = path.join(CACHE, 'thumbs', key + '.jpg');
  if (fs.existsSync(out)) return Promise.resolve(out);
  if (thumbJobs.has(out)) return thumbJobs.get(out);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const job = run(FFMPEG, ['-y', '-v', 'error', '-ss', String(Math.max(0, t)), '-i', abs, '-frames:v', '1', '-vf', 'scale=-2:96', '-q:v', '5', out])
    .then(() => out).finally(() => thumbJobs.delete(out));
  thumbJobs.set(out, job);
  return job;
}

// ---------- export ----------
let job = null; // {id, status, step, total, message, output, error}

function outSize(settings) {
  const r = settings.resolution === 'source' ? 1080 : Number(settings.resolution) || 1080;
  const [aw, ah] = (settings.aspect || '16:9').split(':').map(Number);
  let w, h;
  if (aw >= ah) { h = r; w = Math.round(r * aw / ah); } else { w = r; h = Math.round(r * ah / aw); }
  return { w: w + (w % 2), h: h + (h % 2) };
}
function atempoChain(speed) {
  const parts = []; let s = speed;
  while (s > 2) { parts.push('atempo=2'); s /= 2; }
  while (s < 0.5) { parts.push('atempo=0.5'); s /= 0.5; }
  parts.push('atempo=' + s.toFixed(4));
  return parts.join(',');
}
function clipDur(c) { return (c.out - c.in) / (c.speed || 1); }
function fmtTime(t) {
  const m = Math.floor(t / 60), s = (t - m * 60);
  return `${m}:${s.toFixed(2).padStart(5, '0')}`;
}

async function exportCut(opts) {
  const { project } = readProject();
  const s = { ...project.settings, ...(opts.settings || {}) };
  const { w, h } = outSize(s);
  const fps = Number(s.fps) || 30;
  const clips = project.video.filter(c => c.out > c.in);
  if (!clips.length) throw new Error('The video track is empty.');
  const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 19);
  const base = (opts.name || project.name || 'cut').replace(/[^\w\- ]+/g, '').trim() || 'cut';
  const outDir = path.join(ROOT, 'exports');
  fs.mkdirSync(outDir, { recursive: true });
  const work = path.join(CACHE, 'render-' + stamp);
  fs.mkdirSync(work, { recursive: true });
  const total = clips.length + 1;
  job.total = total;

  // 1) normalise every clip to an identical segment (safe for long or 4K cuts: one input at a time)
  const segs = [];
  for (let i = 0; i < clips.length; i++) {
    const c = clips[i];
    job.step = i + 1; job.message = `Rendering clip ${i + 1} of ${clips.length}`;
    const abs = inside(c.src);
    const info = await probe(abs);
    const speed = c.speed || 1;
    const dur = clipDur(c);
    const vol = c.volume == null ? 1 : c.volume;
    const seg = path.join(work, `seg${String(i).padStart(3, '0')}.mp4`);
    const vf = `[0:v]setpts=(PTS-STARTPTS)/${speed},scale=${w}:${h}:force_original_aspect_ratio=decrease,pad=${w}:${h}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,fps=${fps},format=yuv420p[v]`;
    const af = info.hasAudio && vol > 0
      ? `[0:a]aresample=48000,aformat=channel_layouts=stereo,asetpts=PTS-STARTPTS${speed !== 1 ? ',' + atempoChain(speed) : ''},volume=${vol},afade=t=in:d=0.02,apad,atrim=0:${dur.toFixed(4)},afade=t=out:st=${Math.max(0, dur - 0.03).toFixed(4)}:d=0.03[a]`
      : `anullsrc=r=48000:cl=stereo,atrim=0:${dur.toFixed(4)}[a]`;
    await run(FFMPEG, ['-y', '-v', 'error', '-ss', String(c.in), '-t', String((c.out - c.in) + 0.05), '-i', abs,
      '-filter_complex', vf + ';' + af, '-map', '[v]', '-map', '[a]', '-t', dur.toFixed(4),
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-r', String(fps),
      '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', seg]);
    segs.push(seg);
  }

  // 2) join segments, then lay music + captions on top in one pass
  job.step = total; job.message = 'Mixing music and captions';
  const list = path.join(work, 'list.txt');
  fs.writeFileSync(list, segs.map(p => `file '${p.replace(/'/g, "'\\''")}'`).join('\n'));
  const joined = path.join(work, 'joined.mp4');
  await run(FFMPEG, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', joined]);

  const timelineDur = clips.reduce((a, c) => a + clipDur(c), 0);
  const inputs = ['-i', joined];
  const fparts = [];
  const mixIn = ['[0:a]'];
  const music = (project.music || []).filter(m => m.out > m.in && m.start < timelineDur && (m.volume == null || m.volume > 0));
  music.forEach((m, k) => {
    const idx = k + 1;
    inputs.push('-i', inside(m.src));
    const dur = Math.min(m.out - m.in, timelineDur - m.start);
    const fi = m.fadeIn || 0, fo = m.fadeOut || 0;
    const delay = Math.round(m.start * 1000);
    let chain = `[${idx}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=${m.in}:${(m.in + dur).toFixed(4)},asetpts=PTS-STARTPTS,volume=${m.volume == null ? 1 : m.volume}`;
    if (fi > 0) chain += `,afade=t=in:d=${fi}`;
    if (fo > 0) chain += `,afade=t=out:st=${Math.max(0, dur - fo).toFixed(4)}:d=${fo}`;
    chain += `,adelay=${delay}|${delay}[m${k}]`;
    fparts.push(chain);
    mixIn.push(`[m${k}]`);
  });
  const audioOut = mixIn.length > 1
    ? `${mixIn.join('')}amix=inputs=${mixIn.length}:normalize=0:duration=first,alimiter=limit=0.97[aout]`
    : `[0:a]alimiter=limit=0.97[aout]`;
  fparts.push(audioOut);

  // captions: drawtext with textfile= avoids escaping problems
  const caps = (project.captions || []).filter(c => c.text && c.dur > 0);
  let vLabel = '0:v';
  if (caps.length) {
    const fontPath = FONT.replace(/\\/g, '/').replace(/:/g, '\\:');
    const size = Math.round(Math.min(w, h) * 0.05);
    let chain = '[0:v]';
    caps.forEach((c, i) => {
      const tf = path.join(work, `cap${i}.txt`);
      fs.writeFileSync(tf, c.text);
      const tfp = tf.replace(/\\/g, '/').replace(/:/g, '\\:');
      chain += `${i ? ',' : ''}drawtext=fontfile='${fontPath}':textfile='${tfp}':expansion=none:fontcolor=white:fontsize=${size}:borderw=${Math.max(2, Math.round(size / 14))}:bordercolor=black@0.85:x=(w-text_w)/2:y=h-text_h-${Math.round(h * 0.07)}:enable='between(t,${c.start.toFixed(3)},${(c.start + c.dur).toFixed(3)})'`;
    });
    fparts.push(chain + '[vout]');
    vLabel = '[vout]';
  }

  const output = path.join(outDir, `${base} ${stamp}.mp4`);
  const args = ['-y', '-v', 'error', ...inputs, '-filter_complex', fparts.join(';'), '-map', vLabel, '-map', '[aout]'];
  if (caps.length) args.push('-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p');
  else args.push('-c:v', 'copy');
  args.push('-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', timelineDur.toFixed(4), output);
  if (process.env.CUT_DEBUG) console.log(JSON.stringify(args));
  await run(FFMPEG, args);

  // 3) a cut list next to the video, for CapCut handoff or for an agent to read
  let t = 0;
  const lines = [`# Cut list: ${project.name}`, '', `Exported ${new Date().toLocaleString()} · ${w}x${h} · ${fps} fps · ${fmtTime(timelineDur)}`, '',
    '| # | Timeline | Clip | Source in | Source out | Speed |', '|---|---|---|---|---|---|'];
  clips.forEach((c, i) => {
    lines.push(`| ${i + 1} | ${fmtTime(t)} - ${fmtTime(t + clipDur(c))} | ${c.src} | ${c.in.toFixed(2)} | ${c.out.toFixed(2)} | ${c.speed || 1}x |`);
    t += clipDur(c);
  });
  if (music.length) { lines.push('', '## Music'); music.forEach(m => lines.push(`- ${m.src}: source ${m.in.toFixed(2)}-${m.out.toFixed(2)} placed at ${fmtTime(m.start)}, volume ${Math.round((m.volume ?? 1) * 100)}%`)); }
  if ((project.notes || []).length) { lines.push('', '## Review notes'); project.notes.forEach(n => lines.push(`- ${fmtTime(n.t)}: ${n.text}`)); }
  fs.writeFileSync(output.replace(/\.mp4$/, ' cut-list.md'), lines.join('\n') + '\n');
  if (!process.env.CUT_DEBUG) fs.rmSync(work, { recursive: true, force: true });
  return toRel(output);
}

// ---------- frame grab ----------
async function grabFrame(rel, t) {
  const abs = inside(rel);
  const dir = path.join(ROOT, 'frames');
  fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, `${path.parse(abs).name} @${t.toFixed(2)}s.png`);
  await run(FFMPEG, ['-y', '-v', 'error', '-ss', String(t), '-i', abs, '-frames:v', '1', out]);
  return toRel(out);
}

// ---------- static + media serving ----------
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.m4v': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.mkv': 'video/x-matroska',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.flac': 'audio/flac', '.ogg': 'audio/ogg',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.md': 'text/markdown; charset=utf-8' };

function serveFile(req, res, abs) {
  let st;
  try { st = fs.statSync(abs); } catch { return send(res, 404, { error: 'not found' }); }
  const type = MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream';
  const range = req.headers.range;
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    let start = m && m[1] ? parseInt(m[1], 10) : 0;
    let end = m && m[2] ? parseInt(m[2], 10) : st.size - 1;
    if (start >= st.size) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
    end = Math.min(end, st.size - 1);
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    fs.createReadStream(abs, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(abs).pipe(res);
  }
}

// ---------- router ----------
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const p = decodeURIComponent(u.pathname);
  try {
    if (p === '/api/project' && req.method === 'GET') return send(res, 200, readProject());
    if (p === '/api/project/mtime') return send(res, 200, { mtime: fs.existsSync(PROJECT) ? fs.statSync(PROJECT).mtimeMs : 0 });
    if (p === '/api/project' && req.method === 'PUT') {
      const body = JSON.parse((await readBody(req)).toString('utf8'));
      return send(res, 200, { mtime: writeProject(body) });
    }
    if (p === '/api/media') return send(res, 200, { root: ROOT, items: await listMedia() });
    if (p === '/api/thumb') {
      const out = await thumb(u.searchParams.get('src'), parseFloat(u.searchParams.get('t')) || 0);
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=86400' });
      return fs.createReadStream(out).pipe(res);
    }
    if (p === '/api/upload' && req.method === 'PUT') {
      const name = path.basename(u.searchParams.get('name') || 'upload').replace(/[^\w.\- ()]+/g, '_');
      const dir = path.join(ROOT, 'media');
      fs.mkdirSync(dir, { recursive: true });
      let dest = path.join(dir, name);
      for (let n = 2; fs.existsSync(dest); n++) { const pp = path.parse(name); dest = path.join(dir, `${pp.name} (${n})${pp.ext}`); }
      await new Promise((resolve, reject) => { const ws = fs.createWriteStream(dest); req.pipe(ws); ws.on('finish', resolve); ws.on('error', reject); });
      return send(res, 200, { src: toRel(dest) });
    }
    if (p === '/api/frame' && req.method === 'POST') {
      const b = JSON.parse((await readBody(req)).toString('utf8'));
      return send(res, 200, { file: await grabFrame(b.src, Number(b.t) || 0) });
    }
    if (p === '/api/export' && req.method === 'POST') {
      if (job && job.status === 'running') return send(res, 409, { error: 'An export is already running.' });
      const opts = JSON.parse((await readBody(req)).toString('utf8') || '{}');
      job = { id: Date.now(), status: 'running', step: 0, total: 1, message: 'Starting' };
      exportCut(opts).then(out => { job.status = 'done'; job.output = out; job.message = 'Done'; })
        .catch(e => { job.status = 'error'; job.error = e.message; });
      return send(res, 200, job);
    }
    if (p === '/api/export/status') return send(res, 200, job || { status: 'idle' });
    if (p === '/api/reveal' && req.method === 'POST') {
      const b = JSON.parse((await readBody(req)).toString('utf8'));
      const abs = inside(b.src);
      const plat = process.platform;
      if (plat === 'darwin') spawn('open', ['-R', abs], { detached: true });
      else if (plat === 'win32') spawn('explorer', ['/select,', abs], { detached: true });
      else spawn('xdg-open', [path.dirname(abs)], { detached: true });
      return send(res, 200, { ok: true });
    }
    if (p.startsWith('/media/')) return serveFile(req, res, inside(p.slice(7)));
    // static UI
    const file = path.join(PUBLIC, p === '/' ? 'index.html' : p);
    if (!file.startsWith(PUBLIC)) return send(res, 403, { error: 'forbidden' });
    return serveFile(req, res, file);
  } catch (e) {
    return send(res, 500, { error: e.message });
  }
});

(async () => {
  const okF = await hasBinary(FFMPEG), okP = await hasBinary(FFPROBE);
  if (!okF || !okP) {
    console.error('\nCut needs ffmpeg and ffprobe on your PATH.');
    console.error('  Windows: winget install Gyan.FFmpeg   macOS: brew install ffmpeg   Linux: sudo apt install ffmpeg\n');
    process.exit(1);
  }
  const tryListen = (p, left) => {
    server.once('error', e => { if (e.code === 'EADDRINUSE' && left > 0) tryListen(p + 1, left - 1); else { console.error(e.message); process.exit(1); } });
    server.listen(p, '127.0.0.1', () => {
      const url = `http://localhost:${p}`;
      console.log(`Cut is running at ${url}`);
      console.log(`Film folder: ${ROOT}`);
      console.log('Timeline file: ' + PROJECT);
      if (autoOpen) {
        const plat = process.platform;
        const opener = plat === 'darwin' ? ['open', [url]] : plat === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
        try { spawn(opener[0], opener[1], { detached: true, stdio: 'ignore', windowsHide: true }).on('error', () => {}).unref(); } catch { /* no browser */ }
      }
    });
  };
  tryListen(port, 10);
})();
