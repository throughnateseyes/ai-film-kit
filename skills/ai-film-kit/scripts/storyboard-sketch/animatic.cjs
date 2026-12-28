#!/usr/bin/env node
// animatic: play the sketch panels at their real lengths, before anything is generated.
// Usage: node animatic.cjs <spec.json> <outdir from sketch.cjs> [out.mp4] [--song file.mp3] [--song-start 143]
// Needs ffmpeg. Panels whose dur is 0 (maps) are skipped. Also prints a density check.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const args = process.argv.slice(2), opt = {};
for (const k of ['--song', '--song-start']) { const i = args.indexOf(k); if (i >= 0) opt[k] = args.splice(i, 2)[1]; }
const [specPath, dir, out = path.join(dir || '.', 'animatic.mp4')] = args;
if (!specPath || !dir) { console.error('Usage: node animatic.cjs <spec.json> <outdir> [out.mp4] [--song file] [--song-start seconds]'); process.exit(2); }
const shots = JSON.parse(fs.readFileSync(specPath, 'utf8')).shots.map((s, i) => ({ id: s.id, beat: s.beat || s.id, dur: parseFloat(s.dur) || 0,
  png: path.join(dir, 'panels', `${String(i + 1).padStart(2, '0')}-${String(s.id).replace(/[^\w-]/g, '')}.png`) })).filter(s => s.dur > 0);
if (!shots.length) { console.error('No shot has a length. Add "dur": "3s" to each shot.'); process.exit(2); }
const missing = shots.filter(s => !fs.existsSync(s.png));
if (missing.length) { console.error(`No PNG for ${missing.map(s => s.id).join(', ')}. Run sketch.cjs first (PNGs need Chrome).`); process.exit(2); }

const total = shots.reduce((t, s) => t + s.dur, 0), beats = {};
shots.forEach(s => beats[s.beat] = (beats[s.beat] || 0) + s.dur);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'animatic-')), list = path.join(tmp, 'list.txt');
const line = s => `file '${path.resolve(s.png).replace(/\\/g, '/').replace(/'/g, "'\\''")}'\n`;
fs.writeFileSync(list, shots.map(s => line(s) + `duration ${s.dur}\n`).join('') + line(shots[shots.length - 1]));
const song = opt['--song'] ? ['-ss', opt['--song-start'] || '0', '-i', opt['--song']] : [];
try {
  cp.execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, ...song, '-t', String(total),
    '-vf', 'fps=24,scale=1280:-2,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', ...(song.length ? ['-map', '0:v', '-map', '1:a', '-c:a', 'aac'] : []), '-movflags', '+faststart', out], { stdio: ['ignore', 'ignore', 'inherit'] });
} catch (e) { console.error(e.code === 'ENOENT' ? 'ffmpeg is not installed.' : 'ffmpeg failed.'); process.exit(1); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }

const n = Object.keys(beats).length, short = Object.entries(beats).filter(([, d]) => d < 3);
console.log(`Wrote ${out}: ${total.toFixed(1)} s, ${shots.length} shots (${(total / shots.length).toFixed(1)} s each), ${n} story beats.`);
if (short.length) console.log(`Under 3 s, may be too fast to follow: ${short.map(([b, d]) => `${b} (${d.toFixed(1)} s)`).join(', ')}`);
