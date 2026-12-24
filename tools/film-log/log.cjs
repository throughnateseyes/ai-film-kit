#!/usr/bin/env node
// film-log: check a film's log for gaps, or turn it into a shareable "How it was made" page.
// Usage: node log.cjs check <film folder>
//        node log.cjs page  <film folder> [out.html]
// Reads film-log.jsonl (one JSON object per line, see skills/film-log/SKILL.md). No dependencies.
'use strict';
const fs = require('fs');
const path = require('path');

const [cmd, folder, outArg] = process.argv.slice(2);
if (!['check', 'page'].includes(cmd) || !folder) {
  console.error('Usage: node log.cjs check|page <film folder> [out.html]');
  process.exit(2);
}
const file = path.join(folder, 'film-log.jsonl');
if (!fs.existsSync(file)) { console.error(`No film-log.jsonl in ${folder}`); process.exit(2); }

const log = [];
fs.readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
  if (!line.trim()) return;
  try { log.push(JSON.parse(line)); } catch (e) { console.error(`Line ${i + 1} is not valid JSON: ${e.message}`); process.exit(2); }
});
const of = type => log.filter(e => e.type === type);
const isBlank = v => v == null || String(v).trim() === '';
const isUnknown = v => String(v).trim().toLowerCase() === 'unknown';
const MOVING = new Set(['clip', 'voice', 'music', 'effect']);
const label = e => `#${e.n} ${[e.shot, e.name].filter(Boolean).join(' ') || e.type}`;
const verdictOf = n => of('verdict').filter(v => v.of === n).pop();

function check() {
  const gaps = [], unknown = [];
  const need = (e, fields) => fields.forEach(f => {
    if (isBlank(e[f])) gaps.push(`${label(e)}: no ${f}`);
    else if (isUnknown(e[f])) unknown.push(`${label(e)}: ${f}`);
  });
  const seen = new Set();
  log.forEach((e, i) => {
    if (!Number.isInteger(e.n)) gaps.push(`Entry ${i + 1}: no number`);
    else if (seen.has(e.n)) gaps.push(`#${e.n} is used twice`);
    seen.add(e.n);
    need(e, ['at', 'type']);
  });
  if (!of('idea').length) gaps.push('No idea line: where did the film come from, in the person\'s words?');
  of('idea').forEach(e => need(e, ['words']));
  of('decision').forEach(e => need(e, ['what', 'why']));
  of('gen').forEach(e => {
    need(e, ['name', 'role', 'tool', 'model', 'prompt', 'task', 'file']);
    if (!['voice', 'music', 'effect'].includes(e.role)) need(e, ['quality']);
    if (MOVING.has(e.role)) need(e, ['length']);
    if (!verdictOf(e.n)) gaps.push(`${label(e)}: no verdict`);
  });
  of('verdict').forEach(e => {
    need(e, ['status', 'why']);
    if (!log.some(g => g.type === 'gen' && g.n === e.of)) gaps.push(`${label(e)}: points to #${e.of}, which is not a generation`);
  });
  of('sound').forEach(e => need(e, ['what', 'source', 'licence']));
  const cut = of('cut').pop();
  if (!cut) gaps.push('No cut line: which takes are in the film?');
  else {
    if (!(cut.used || []).length) gaps.push(`${label(cut)}: does not list the takes it uses`);
    (cut.used || []).forEach(u => {
      const g = log.find(e => e.type === 'gen' && e.n === u.of);
      if (!g) gaps.push(`${label(cut)}: uses #${u.of}, which is not a generation`);
      else if ((verdictOf(g.n) || {}).status === 'rejected') gaps.push(`${label(g)}: is in the cut but marked rejected`);
    });
  }
  console.log(`${log.length} entries, ${of('gen').length} generations.`);
  if (gaps.length) console.log(`\nMissing (${gaps.length}):\n` + gaps.map(g => '  ' + g).join('\n'));
  if (unknown.length) console.log(`\nRecorded as unknown (${unknown.length}):\n` + unknown.map(g => '  ' + g).join('\n'));
  if (!gaps.length) console.log('\nNothing missing.');
  process.exit(gaps.length ? 1 : 0);
}

function page() {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Only the fields named here ever reach the page, so task IDs, links and costs cannot leak by accident.
  const cut = of('cut').pop();
  const inCut = new Set(((cut && cut.used) || []).map(u => u.of));
  const shown = log.filter(e => !e.private);
  const isPrivate = n => log.some(e => e.n === n && e.private);
  const day = at => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(at || ''); return m ? new Date(Date.UTC(+m[1], m[2] - 1, +m[3])).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' }) : 'Undated'; };
  const p = s => isBlank(s) ? '' : `<p>${esc(s)}</p>`;
  const why = s => isBlank(s) || /^(not given|unknown)$/i.test(String(s).trim()) ? '' : String(s);
  const item = e => {
    if (e.type === 'idea') return `<h3>The idea</h3><p>“${esc(e.words || '')}”</p>`;
    if (e.type === 'decision') return `<h3>${esc(e.what || '')}</h3>${p(why(e.why))}`;
    if (e.type === 'edit') return `<h3>${esc([e.shot, 'Edit'].filter(Boolean).join(' · '))}</h3>${p([e.what, e.tool && `Made in ${e.tool}.`].filter(Boolean).join(' '))}`;
    if (e.type === 'sound') return `<h3>Sound</h3>${p([e.what, e.source, e.section].filter(Boolean).join(' · '))}`;
    if (e.type === 'cut') return `<h3>Cut${e.length ? ' · ' + esc(e.length) : ''}</h3>`;
    if (e.type !== 'gen') return '';
    const v = verdictOf(e.n);
    const said = v && !v.private ? why(v.why) : '';
    const meta = [e.model, e.length, e.quality, e.size, e.aspect].filter(x => !isBlank(x) && !isUnknown(x));
    const uses = (e.uses || []).filter(u => !isPrivate(u.of)).map(u => {
      const g = log.find(x => x.type === 'gen' && x.n === u.of);
      return g ? `${u.role || 'reference'}: ${g.name || g.shot}` : u.role;
    }).filter(Boolean);
    const [cls, word] = inCut.has(e.n) ? ['ok', 'in the film'] : v && v.status === 'rejected' ? ['no', 'not used'] : v && v.status === 'approved' ? ['ok', 'approved'] : ['todo', 'no verdict'];
    return `<h3>${esc([e.shot, e.name].filter(Boolean).join(' · '))}</h3>
      <div class="fk-meta"><span>${esc([e.role, ...meta].filter(Boolean).join(' · '))}</span><span class="fk-status ${cls}">${word}</span></div>
      ${uses.length ? `<p class="fk-small">Made from ${esc(uses.join(', '))}</p>` : ''}
      ${said ? p(said) : ''}
      ${isBlank(e.prompt) || isUnknown(e.prompt) ? '<p class="fk-small">The prompt was not kept.</p>' : `<div class="fk-prompt"><button type="button">Copy</button><span>${esc(e.prompt)}</span></div>`}`;
  };
  let last = '', body = '';
  shown.forEach(e => {
    const html = item(e);
    if (!html) return;
    const d = day(e.made || e.at);
    if (d !== last) { body += `<h2>${esc(d)}</h2>`; last = d; }
    body += `<article>${html}</article>`;
  });
  const title = path.basename(path.resolve(folder));
  const css = fs.readFileSync(path.join(__dirname, '..', '..', 'style', 'film-kit.css'), 'utf8').replace(/@font-face\s*{[^}]*}/g, '');
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · How it was made</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<style>${css}
h2 { margin: 48px 0 20px } article .fk-meta { display: flex; align-items: center; gap: 4px 12px; flex-wrap: wrap }
article { margin: 0 0 40px; max-width: 760px } article h3 { margin: 0 0 4px } article .fk-prompt span { white-space: pre-wrap; overflow-wrap: anywhere }
</style></head><body><section class="fk-band"><div class="fk-wrap">
<div class="fk-kicker">How it was made</div><h1>${esc(title)}</h1>
${body}
</div></section>
<script>
document.querySelectorAll('.fk-prompt button').forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.nextElementSibling.textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Not copied'; }
  setTimeout(() => b.textContent = 'Copy', 1500);
});
</script></body></html>
`;
  const out = outArg || path.join(folder, 'board', 'making.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`Wrote ${out}. Read it through before sharing it.`);
}

cmd === 'check' ? check() : page();
