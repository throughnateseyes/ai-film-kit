#!/usr/bin/env node
// film-log: check a film's log for gaps, keep the film document, add up the spend,
// or make a shareable "How it was made" page.
// Usage: node log.cjs check <film folder>
//        node log.cjs doc   <film folder> [out.md]    storyboard + decisions + spend + prompts (private)
//        node log.cjs spend <film folder>
//        node log.cjs page  <film folder> [out.html]  the public version, no costs or task IDs
// Reads film-log.jsonl (one JSON object per line, see references/film-log.md). No dependencies.
'use strict';
const fs = require('fs');
const path = require('path');

const [cmd, folder, outArg] = process.argv.slice(2);
if (!['check', 'page', 'doc', 'spend'].includes(cmd) || !folder) {
  console.error('Usage: node log.cjs check|doc|spend|page <film folder> [out file]');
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
  of('go').forEach(e => need(e, ['what', 'cost', 'words']));
  of('gen').forEach(e => {
    need(e, ['name', 'role', 'tool', 'model', 'prompt', 'task', 'file', 'cost']);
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
      <div class="meta"><span>${esc([e.role, ...meta].filter(Boolean).join(' · '))}</span><span class="tag ${cls}">${word}</span></div>
      ${uses.length ? `<p class="small">Made from ${esc(uses.join(', '))}</p>` : ''}
      ${said ? p(said) : ''}
      ${isBlank(e.prompt) || isUnknown(e.prompt) ? '<p class="small">The prompt was not kept.</p>' : `<div class="prompt"><span>${esc(e.prompt)}</span><button class="btn" type="button">Copy</button></div>`}`;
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
  const css = fs.readFileSync(path.join(__dirname, '..', '..', 'assets', 'style', 'house.css'), 'utf8');
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} · How it was made</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<style>${css}
h2 { margin: 48px 0 20px } article .meta, article .small { margin: 0 0 8px }
article { margin: 0 0 40px; max-width: 760px } article h3 { margin: 0 0 4px } article .prompt span { white-space: pre-wrap; overflow-wrap: anywhere }
</style></head><body><section class="band"><div class="wrap">
<div class="kicker">How it was made</div><h1>${esc(title)}</h1>
${body}
</div></section>
<script>
document.querySelectorAll('.prompt button').forEach(b => b.onclick = async () => {
  try { await navigator.clipboard.writeText(b.previousElementSibling.textContent); b.textContent = 'Copied'; } catch { b.textContent = 'Not copied'; }
  setTimeout(() => b.textContent = 'Copy', 1500);
});
</script></body></html>
`;
  const out = outArg || path.join(folder, 'board', 'making.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`Wrote ${out}. Read it through before sharing it.`);
}

// Costs are written as the provider bills them ("20 credits", "$0.49"); each unit is added up on its own.
const costOf = e => (verdictOf(e.n) || {}).cost ?? e.cost; // a charge read back later sits on the verdict
const money = text => {
  const s = String(text ?? ''), m = /-?\d[\d,]*(?:\.\d+)?/.exec(s);
  if (!m) return null;
  const unit = s.includes('$') ? '$' : (s.slice(m.index + m[0].length).trim().split(/\s+/)[0] || 'units').toLowerCase().replace(/^(cr|credit)$/, 'credits');
  return { unit, n: parseFloat(m[0].replace(/,/g, '')) };
};
const add = list => { const t = {}; list.forEach(x => { const c = money(x); if (c) t[c.unit] = (t[c.unit] || 0) + c.n; }); return t; };
const show = t => Object.entries(t).map(([u, n]) => u === '$' ? '$' + n.toFixed(2) : `${+n.toFixed(2)} ${u}`).join(' + ') || 'nothing yet';

function spendRows() {
  const gens = of('gen'), status = e => (verdictOf(e.n) || {}).status;
  const cut = of('cut').pop(), inCut = new Set(((cut && cut.used) || []).map(u => u.of));
  // Whatever fed a take in the cut (its start frame, the sheet behind that frame) also reached the film.
  const reach = n => { const g = gens.find(e => e.n === n); ((g && g.uses) || []).forEach(u => { if (u.of && !inCut.has(u.of)) { inCut.add(u.of); reach(u.of); } }); };
  [...inCut].forEach(reach);
  const rows = [
    ['Approved by the person', show(add(of('go').map(e => e.cost)))],
    ['Charged so far', show(add(gens.map(costOf)))],
    ['Spent on rejected takes', show(add(gens.filter(e => status(e) === 'rejected').map(costOf)))],
  ];
  if (cut) rows.push(['Reached the current cut', show(add(gens.filter(e => inCut.has(e.n)).map(costOf)))]);
  const missing = gens.filter(e => !money(costOf(e))).length;
  if (missing) rows.push(['Jobs with no cost recorded', String(missing)]);
  return rows;
}

function doc() {
  const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
  const table = (head, rows) => rows.length ? `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map(r => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n` : '_Nothing yet._\n';
  const day = at => String(at || '').slice(0, 10);
  const state = g => { const v = verdictOf(g.n); return v ? v.status : 'waiting for review'; };
  let plan = [];
  const specFile = path.join(folder, 'board', 'spec.json');
  if (fs.existsSync(specFile)) try { plan = JSON.parse(fs.readFileSync(specFile, 'utf8')).shots || []; } catch (e) { console.error(`board/spec.json is not valid JSON (${e.message}); storyboard taken from the log only.`); }
  const ids = [...new Set([...plan.map(s => s.id), ...of('gen').map(e => e.shot)].filter(Boolean))];
  const shots = ids.map(id => {
    const p = plan.find(s => s.id === id) || {}, gens = of('gen').filter(e => e.shot === id);
    const g = gens.filter(e => state(e) === 'approved').pop() || gens[gens.length - 1];
    return [id, p.action || (gens[0] && gens[0].name), p.dur, p.sound, g ? `${g.role}: ${state(g)}` : 'sketch', g ? g.file : ''];
  });
  const title = path.basename(path.resolve(folder));
  const gens = of('gen').map(e => {
    const v = verdictOf(e.n) || {}, fence = '`'.repeat(Math.max(3, ...(String(e.prompt || '').match(/`+/g) || []).map(x => x.length + 1)));
    return `### ${label(e)} (${e.role || 'job'})\n\n${[e.model, e.length, e.quality, costOf(e), state(e)].filter(x => !isBlank(x)).join(' · ')}${v.why ? `\n\n${v.status}: ${v.why}` : ''}\n\n${fence}text\n${e.prompt || 'not recorded'}\n${fence}\n`;
  });
  const md = `# ${title}\n\nMade from film-log.jsonl. Don't edit by hand: add a line to the log and run this again. Private: it shows costs.\n
## The idea\n\n${of('idea').map(e => `> ${String(e.words || '').replace(/\n/g, '\n> ')}\n`).join('\n') || '_Not recorded._\n'}
## Storyboard\n\n${table(['Shot', 'What happens', 'Length', 'Sound', 'Status', 'File'], shots)}
## Decisions\n\n${table(['Date', 'Decision', 'Why', 'By'], of('decision').map(e => [day(e.at), e.what, e.why, e.by]))}
## Spend\n\n${table(['', 'Total'], spendRows())}
### Approvals\n\n${table(['Date', 'What', 'Up to', 'Their words'], of('go').map(e => [day(e.at), e.what, e.cost, e.words]))}
## Sound and edits\n\n${table(['Date', 'What', 'Source or tool'], log.filter(e => e.type === 'sound' || e.type === 'edit').map(e => [day(e.at), [e.shot, e.what].filter(Boolean).join(': '), e.source || e.tool]))}
## Every generation, with its exact prompt\n\n${gens.join('\n') || '_Nothing generated yet._\n'}`;
  const out = outArg || path.join(folder, 'board', 'film.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, md);
  console.log(`Wrote ${out}.`);
}

({ check, page, doc, spend: () => spendRows().forEach(r => console.log(`${r[0]}: ${r[1]}`)) })[cmd]();
