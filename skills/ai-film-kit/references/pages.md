# Film pages

Storyboards, comparisons, cost sheets and reviews share one look, so a set of pages reads like one studio's production binder: clean, minimal, lots of white space, the images doing the talking. Each film gets its own colour, set by one hue, so pages for different films are told apart at a glance while the system stays the same. Do not improvise a new look per page. Copy `assets/style/house.css` into the page unchanged, set the film's hue, and start from `assets/style/starter.html`. If the person has their own brand or style, use that instead and keep the structure.

The film's main page carries the film document (`film-log.md`): shots, decisions, spend, prompts, open questions, at one link that stays the same. If you can't publish pages, `board/film.md` is enough.

## Rules

1. **One typeface: Inter** (system sans fallback). No serif, script, handwriting, display or monospace headings. Never orange serif headings, never cream or beige "paper" backgrounds.
2. **One colour per film.** The accent (`--ac`) and the faint background tint (`--bg`, `--sf`, lines, text) all come from one OKLCH hue `--h`, with accent strength `--c`. Set them once per page, right after the stylesheet: `:root{--h:255;--c:.15}`. Never hard-code a colour anywhere else. The accent is for links, the primary button, the picked card and question notes only.
3. **Colour means status only:** green approved (`.tag.ok`), amber needs the person's call (`.tag.wait`), red redo (`.tag.no`), grey not made yet (`.tag.todo`). These stay fixed across films. Images carry all other colour.
4. **Four text sizes:** page title (h1, 34-52 px), section heading (h2, 22-28 px), card heading (h3, 17 px), body (16 px). Small text 14 px, nothing under 13 px. Labels in sentence case: no tracked capitals, no 01/02/03 numbering, no emoji.
5. **White space is the style:** sections are full-width `.band`s with large vertical padding; alternate plain and `.alt` (tinted) bands. Use only the spacing tokens `--s1`..`--s8`. No shadows, gradients, glows, or coloured bars on cards.
6. **Headlines state the point.** "The cut is locked at 52 seconds" not "Status". Section headings too: "Two steps left, about 140 credits" not "Plan".
7. **Images lead.** Thumbnails are ~640 px JPEGs (q≈80) beside the page, never full-size PNGs. Frames are 16:9 (`.frame`) or 9:16 (`.frame.v`) with the shot ID and length on the frame.
8. **Every page has a "Prompts used" section** (see below) once anything has been generated.
9. **Data-driven.** All content lives in one `F` object in the closing script, rendered with `map().join('')` and escaped with `e()`. An update is a data edit plus new images, not a rewrite.
10. **Phone first.** Check at 390 px: no sideways page scroll, tables in `.scroll`, wide tables use `.stack-t` with `data-l` on cells. Light and dark both work from the tokens.
11. **Write like a person:** plain sentences, no hype. A page meant to be shared has no emails, family details, client names, balances, costs or job IDs unless the person asks for them.

## Picking the film's colour

1. If the film has a story colour (named in its look or logline, such as a blue scarf that runs through it), use its hue: blue ~255, teal ~200, green ~150, olive ~110, gold ~85, amber ~65, terracotta ~40, red ~25, rose ~0, violet ~300.
2. Otherwise take the strongest hue from the approved frames with the script below and use the top result.
3. `--c`: .15 default; .08-.11 for muted or nostalgic films; up to .2 for loud ones. Keep the hue the same on every page of that film and write it in the film's notes.
4. Before publishing, check the primary button text is readable on the accent in light and dark; if not, lower `--c`.

Run `python3 scripts/film_hue.py frames/*.jpg`; it prints the top three hues.

## Prompts used (standard section)

This is for revisiting how a piece was built, handing it to another assistant, or sharing the method. Rules:

- One `.gen` entry per generation that is in the current cut or board: start frames, character sheets, style anchors, clips, music, upscales. Superseded takes go in a collapsed `<details>` "Earlier takes" under the list, not in the main list.
- The prompt is the **exact text sent**, word for word, from the film log or the provider's own job record. Never retype or summarise it. If neither has it, say "prompt not recorded".
- Each entry shows: thumbnail, shot ID and kind, model with tier/resolution/length/aspect, the references used (@look, @sheet, start or end frame), and the prompt in `.prompt` with its own Copy button.
- The section head has a "Copy all prompts" button that copies every entry as `ID · kind · model`, `Refs: ...`, prompt, separated by blank lines.
- Put any shared prompt opener or style line once at the top of the section as its own `.prompt` entry, then the per-shot prompts.

## Parts (class names)

| Part | Markup |
|---|---|
| Section | `<section class="band">` or `.band.alt`, then `<div class="wrap">` (1120 px column) |
| Header | `.kicker` (e.g. "Storyboard · v3 · Title"), `h1`, `p.lead`, `.facts` > `div` > `b` + `span` |
| Section links | `<nav class="nav">` after the header; sticky only on wide screens |
| Section head | `.head` > `h2` + right-side `.row`, `p.small` or `.btn` |
| Grid | `.grid` (cards/shots, ~3 across) or `.grid.two` (side-by-side compare, plan + table) |
| Shot | `article.shot` > `.frame` (`img`, `span.id` ID, second `span.id` length) + `.meta` (size + `.tag`) + `p` action + `.sound` |
| Card | `.card` (optional `.frame` as top image, `h3`, `p`); `.card.pick` = chosen option |
| Buttons | `.btn` secondary, `.btn.primary` (one per view), `.btn.quiet` text button; group in `.row` |
| Status | `span.tag.ok / .wait / .no / .todo` |
| Steps | `ol.steps` > `li` > `h3` + `.tag` + `p` |
| Table | `.scroll` > `table` with `th.num`/`td.num` for numbers, total in `tfoot` |
| Callouts | `p.note` (accent tint, for questions) or `.note.wait` (needs the person's call) |
| Prompt entry | `article.gen` > `.frame` + `div` (`h3`, `.meta`, `.prompt` with a Copy `.btn`) |
| Footer | `.foot` "Updated Mon D, YYYY" |

## Page patterns

- **Storyboard:** header (kicker with version, headline, logline, facts: runtime, shots, aspect, song span) > nav > Shots grid with status legend in `.head` > Sound > Decisions > Plan and cost > Prompts used > Open questions.
- **Comparison / pick a take:** `.grid.two` of `.card`s, each with the frame on top, `h3` "A · what it is", one-line tradeoff, a Pick button. Mark the recommendation in `.head` ("Recommended: A") and pre-pick it with `.card.pick`. Each option's prompt goes in Prompts used.
- **Plan / cost sheet:** headline with the total, `p.lead` "Nothing is generated until you say go.", `ol.steps` beside a cost table in `.grid.two`. Planned prompts are shown here as "planned", then replaced by the exact sent text once generated.
- **Decisions:** a table of date, decision, why, who, straight from the log.
- **Report / retro:** headline that states the finding, facts row, then sections whose headings each state a point.
- **Open questions:** one `p.note` per question, each answerable in a word.

## Versioning and publishing

- One page per film or topic; update it rather than making a new one. Put the version in the kicker and the date in the footer.
- A page is one HTML file, or a page plus `img/*.jpg`. Paste the stylesheet into `<style>`, then the film's `:root{--h;--c}` line, then page-only rules using the tokens.
- Look at it once (headless Chrome screenshot at 1280 and 390 wide) before sending.
