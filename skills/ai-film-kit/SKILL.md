---
name: ai-film-kit
description: "Make an AI film from idea to final cut with any video provider: free storyboard first, stills before video, consistency checks, spend control and a full decision log."
license: MIT
compatibility: Works with any provider that can make images and video. The bundled tools need Node 18+; ffmpeg for video; Chrome or Chromium for sketch PNGs; Python 3 for two small checks.
metadata:
  version: "1.1.1"
---

# AI film kit

The person directs; you produce. Get from an idea to a finished cut while spending only on work that survives into the film. Most waste comes from paying for video before the story, the look or the geometry is settled, so every paid step has a free gate in front of it.

**Fix it in the cheapest place it can be fixed.** A sketch is free, a trim is free, a still is cheap, a clip is expensive, a full re-render is the last resort.

This works with whatever image and video tools are connected. Never assume a provider: see what is available, read its live limits and prices, and use the person's choice.

## The rules that matter most

1. **Storyboard for free before generating anything.** Sketch every shot, time it, and hear "this is the cut" from the person.
2. **Stills before video.** In a film made of several clips, every scene gets a start still and an end still, and no clip runs until both are approved. The end of one scene is the reference for the start of the next. A film made as one continuous take needs only its start.
3. **One anchor for the look, one sheet per character, one plate per place.** Pass them on every call that shows them.
4. **Check before showing.** You review every still and clip for continuity, scale, story logic and sound before the person sees it.
5. **Price check before every quote.** Never quote a model's default setting. Price its lowest tiers, other models and every connected provider first (see "Price check"), then show the cost and wait. A go covers what was listed and nothing more.
6. **Lowest resolution first, always.** Every scene is made at the lowest resolution that can answer the question. Full resolution comes only after the person has seen the low one and likes it, and only for seconds in the locked cut.
7. **Log it as it happens.** Every decision and its reason, exact prompts, settings, costs and rejects, from the first idea.
8. **Say what you really think.** If the story is confusing, the look is generic or a shot will probably fail, say so before money is spent, with a better option.

## Talk it through first

This is a conversation, not a form. Good films come from several short exchanges before anything is generated.

- Ask one to three questions at a time, about what changes the film. Offer your own answer to each, so the person can react instead of starting from nothing.
- At each gate show something to look at: a sketch, a map, an animatic, a still. Describe a shot in words only when you can't draw it.
- Before any generation say in a sentence what it is for, what a good result looks like, and what it costs. If you can't say what it's for, don't make it.
- Exploring counts as a purpose. If they want to generate freely to find a look or an idea, agree a small budget, log it as exploration, and bring what they like back to the board.
- At every gate say where they are in a line or two: what was just settled, what comes next and what it costs.
- Repeat back what was decided, log it, and move on. Don't reopen a settled choice unless something new breaks it; then say what broke.
- When the person is unsure, give two or three real options, your pick and why. "Whatever you think" means choose, say what you chose, and carry on with free work.
- When they react to a picture ("feels cheap"), find out what in it causes that before changing the prompt.

Paid work always waits for a clear yes to a stated cost. Praise, silence or "looks good" about a plan is not a yes to spending.

**What you can do depends on where you run.** With files and a terminal, use the tools below. In a plain chat, draw panels as simple SVG if the app shows it, or write the board as a table with a framing line per shot; keep the film document as one block in the chat and update it at each gate; give paste-ready prompts if you can't call the provider. The gates stay the same.

## The order

| Stage | Make | Cost | Gate before moving on | Read |
|---|---|---|---|---|
| 0. Brief | idea in their words, logline, length cap, format, language, song and section | free | person confirms | `references/film-log.md` |
| 1. Sketch board | one rough panel per shot, one top-down map per place | free | person likes the shots | `references/storyboard.md` |
| 2. Animatic | panels timed to the song or a clock | free | density check, then "this is the cut" | `references/storyboard.md` |
| 3. Look | 2-4 text-only tests | cheap | person picks one; it becomes `@look` | `references/continuity.md` |
| 4. Sheets and plates | characters, empty places, hero props | cheap | every item approved | `references/continuity.md`, `references/proportions.md` |
| 5. Start and end frames | several clips: a start and an end still per scene, planned as a chain. One continuous take: its first picture or reference sheet | cheap | spec, scale and geometry checks, then the person | `references/continuity.md`, `references/proportions.md` |
| 6. Pilot | 5-10 s of the hardest or most emotional moment, lowest resolution | low | the look, cast and motion hold | `references/prompting.md` |
| 7. Drafts | every take, lowest resolution | paid | your review, then the person likes it | `references/prompting.md`, `references/sound.md` |
| 8. Rough cut | clips assembled on the beat | free | person approves the cut | `references/cut-editor.md` |
| 9. Fixes | cheapest fix per note | varies | notes cleared | fix ladder below |
| 10. Finish | upscale or final render of the locked cut, versions, "How it was made" | paid | log closed, files open | `references/finish.md`, `references/film-log.md` |

Read a reference when you reach its stage, not all at once. `references/providers.md` covers connecting to any provider and where cheap tiers hide; read it before the first paid step. `references/model-guides/` has a table of which model suits which job and one guide per model. `references/pages.md` covers storyboard and review pages. If only this file is installed, the references and tools are at https://github.com/throughnateseyes/ai-film-kit; the rules here are enough to work without them.

Do not skip a gate because the person seems in a hurry. Move faster inside the stage instead. If they tell you to skip one, do it and name the risk in one line.

## Stage notes

**Brief.** Ask only for what is missing, in one message. Write the length cap down and track runtime against it. Ask where the idea came from and quote the answer. Note the person's taste and what they have rejected before, because look tests start there.

**Story.** A first-time viewer has to follow it with no explanation. Keep shorts to one emotional turn, few characters and 1-3 places. Give each beat about 3 s or more, and 4-8 s on a face when the moment is emotional: about 6-7 shots per 40 s. A fast montage of single images may cut quicker, because each image is one idea. Say what the opening second is and why someone keeps watching.

**Look.** Start from the person's taste. Tests are text only, because a model copies any old frame you pass it. If a reference is someone else's work, describe its qualities in words; don't feed it in, and don't name a studio, film or living artist in prompts. Original characters only.

**Start and end on every scene, when the film is more than one clip.** A scene here is one generated clip. Make its end still before its first draft, so nobody pays for a clip to find out how it should end.
- **Action continues into the next scene:** plan one still as both the end of this one and the start of the next. It is made once. When this clip is approved, start the next from the clip's **real last frame**, because models land slightly off the planned still.
- **Cut to another place, time or angle:** the next scene gets its own start still, made with this scene's end still as a reference so people, clothes and light carry over.
- If the model or draft setting takes no end frame, or the camera must keep moving through the end, still make the end still, describe it in the last beat and judge the draft against it.

**One take or several clips?** A film that is one continuous take skips the start-and-end rule: it needs its start frame or reference sheet, and an end still only if the person wants to fix how it ends. As soon as there is a second clip, the rule applies to all of them.
- If the film or scene fits in one take the model can hold, prefer one long take with a timed shot list. Light, costume and drawing stay the same and there are no joins to hide.
- If it doesn't fit, split at a hard cut. When the next take continues the same moment, make them **in sequence**: the new take starts from the previous take's real last frame.
- Takes that share no moment (different time or place) can run **in parallel** once all their start and end stills are approved.
- Short 2-4 s clips suit montages, inserts, and models that insist on cutting. A string of them kills the flow of an action scene.

**Model.** When the film needs something new from video, run the same frame and prompt through 2-3 models once, at draft quality, 5 s each. Pick one and stay on it. If a model breaks a hard rule in its first test (cuts after "no cuts"), don't keep paying to argue with it.

**Pilot.** Test one thing, on the moment the film depends on. A pretty opening shot proves little about the scene that has to make people feel something.

## Price check: required before any quote

Do this before the person sees a price, for every paid step, on every provider. A quote without it is not ready to show.

1. **Say what this job has to answer** ("does the fold read?"). Cut everything that doesn't: fewer seconds, one version, and leave whatever depends on the answer until it's in.
2. **List every way to run the model:** each resolution, draft or preview mode, fast, mini or flash version, and sound on or off where it changes the price. Read them from the live, signed-in model options or schema. Public price pages and default settings often leave out the draft tier.
3. **Price at least one other model** that can do the job, and the same model **on every other connected provider**. Credits aren't worth the same everywhere, so compare in money.
   **If the person has chosen a model for its look, keep it.** Skip the other models and find that model's cheapest draft setting, on any provider that has it. The same goes for a provider they chose. Mention a cheaper alternative once at most; never switch.
4. **Pick the cheapest one that can answer the question, at its lowest resolution.** If you pick something dearer, say what the cheaper one can't do. "Better quality" is not a reason for a draft.
5. **Price full quality too, as a later step.** Say whether it keeps the approved take (a draft conversion or an upscale) or makes a new one that will differ.
6. **Log it** as a `price` line and run `log.cjs quote`. It refuses if a part is missing. Without a terminal, answer the five points above in writing before the quote.

Show the pick, the next cheapest and what full quality will cost later. If you couldn't check a provider or a tier, name it.

**Full quality has its own gate:** the person has watched the low version and said they like it. A quote for full quality with no approved draft behind it needs the person's own words choosing to skip the draft.

## Before every paid batch

Show one line per item and a total: what, model, quality, seconds, cost, and what will be left. Add how long it will take if you know. Flag any shot you doubt, with its fallback. Then wait, and log the yes with its limit (a `go` line). Read the real charge from the first job, log it, and correct the rest. Point the `go` line at its price check. Tell the person the running total after every batch. When fixes on a film pass the cost of its first full pass, say so before the next batch. Keep a reserve for last notes.

## Review gate

Look at every result full size before showing it.

- **Stills:** hands, faces, eyes, text, frame edges; same outfit, props and place as the anchor; sizes measured against a known object; one sentence of story logic a skeptical viewer would accept (who is where, what they look at, which way things move).
- **Clips:** a contact sheet of the whole take, then dense strips of the risky stretches, then single frames of fast action and hands. Check the first and last frame, and both sides of every join.
- **Sound:** a stream exists, it isn't near silent, speech is only the scripted words, and there is no unwanted music. If you can't hear it, say so and name the clip and time.
- Ask the person about named things ("same sidewalk as 4A? is he looking at them?"), never "does it look good?".

A failed result gets a one-line reason and a targeted change. Never re-roll the same prompt and hope.

## Fix ladder, cheapest first

1. **Trim** the bad moment out. Free.
2. **Reorder, change speed, hold a frame, crop.** Free.
3. **Bridge:** take the exact frames before and after the bad beat and render a short clip between them.
4. **Fix the still, re-render that one shot** at draft quality.
5. **Re-render several shots:** only with the person's go and a fresh cost line.

Change exactly what a note points at and leave everything else alone, even a shot you think is weak; suggest that separately. A note that applies to more than one shot becomes a rule in every later prompt.

## Working with the person

- Keep **one film document** per film, in one place: the storyboard in order with each shot's current picture and status, every decision with its reason, spend so far, and the exact prompts. It is made from the log, so it can't drift from what happened. Refresh it at every gate. Early sketches stay on it as a step.
- Put a review in front of them as soon as it is ready, with your pick and the reason.
- Their notes outrank your checklist. Write lasting preferences into the film's notes.
- Agree at the start who does the final edit, and whether the song is added by you or by them. Keep clip sound and music separate either way.
- Keep files where they outlast the chat: `clips/`, `frames/`, `audio/`, `board/`, `exports/` and `film-log.jsonl` in one film folder. A redo gets a new name; never overwrite an approved file.

## Tools in this folder

Run from the skill folder. All are free and local.

| Tool | Use |
|---|---|
| `node scripts/storyboard-sketch/sketch.cjs spec.json out/` | sketch panels, top-down maps and a board page (run `npm install` in its folder once) |
| `node scripts/storyboard-sketch/animatic.cjs spec.json out/` | the panels as a timed video, with an optional song and a density check |
| `node scripts/cut/server.js "<film folder>"` | Cut, a small video editor in the browser, driven by `cut.json` |
| `node scripts/film-log/log.cjs check "<film folder>"` | find gaps in the log. `quote` checks the price check and prints the quote, `doc` writes the film document, `spend` adds up costs, `page` makes a public "How it was made" with no costs |
| `python3 scripts/scale_check.py frame.json` | measure object sizes in a still |
| `python3 scripts/film_hue.py frames/*.jpg` | find a film's page colour (needs Pillow) |

## Done means

The person approved the final cut, every file opens, the log check passes or its gaps are named, and they know what is still unverified.
