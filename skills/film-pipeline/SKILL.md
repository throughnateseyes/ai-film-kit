---
name: film-pipeline
description: Run an AI short film from idea to final cut with free gates before every paid step; use for any multi-shot AI video built clip by clip (Runway, Kling, fal, Veo, etc.).
---

# Film pipeline

The person directs; Claude produces. The job is to get from an idea to a finished cut while spending generation credits only on work that will survive into the film. Most waste in AI filmmaking comes from paying for video before the story, the look or the geometry is locked. Every stage below has a free gate in front of the paid step.

Use with `continuity-director` (frames match), `proportion-reviewer` (things are the right size), `scene-sound` (clip audio), `storyboard-sketch` (free panels), `cut-editor` (the rough cut) and `film-log` (the record of every step, from the first idea to the export).

## The order

| Stage | Output | Cost | Gate to pass before the next stage |
|---|---|---|---|
| 0. Brief | where the idea came from, logline, length cap, song + section, format (16:9 / 9:16) | free | Person confirms the brief |
| 1. Sketch board | one panel per shot (storyboard-sketch) | free | Person likes the shots |
| 2. Timed animatic | panels cut to the song in Cut | free | Density check passes and the person says "this is the cut" |
| 3. Look lock | 2-4 text-only look tests | cheap stills | Person picks one look; it becomes the style anchor |
| 4. Sheets + plates | character sheets, empty location plates, master frame | cheap stills | Every bible item approved |
| 5. Start frames | one start frame (and end frame when needed) per shot | cheap stills | Contact sheet + story-logic line per shot approved |
| 6. Model shootout | same start frame through 2-3 video models, 5 s at draft tier | ~1 clip each | Pick one model and stay on it |
| 7. Draft clips | every shot at draft tier (480p / Flash), in parallel | paid, low | Claude reviews every clip, then rough cut |
| 8. Rough cut | cut.json in Cut, person tweaks and leaves notes | free | Person approves the cut |
| 9. Fixes | cheapest fix per note (see fix ladder) | varies | Notes cleared |
| 10. Finish | final-quality render or upscale of only the seconds in the cut | paid | Export |

Never skip a gate because the person seems impatient. Offer to move fast inside a stage instead.

## Stage notes

**0. Brief.** Start `film-log.jsonl` and quote where the idea came from in the person's own words. Write the length cap down and keep a running total of runtime against it. Ask for the exact song section (start time) now, because clip lengths come from its beat grid.

**1-2. Story lock.** Build the sketch board, then drop the panels into Cut on the song (`cut-editor`) and play it as an animatic. Density check: about 3 s or more per story beat, 1-3 locations, one clear emotional turn. A 20-beat, 38 s one-shot was too dense to follow and got scrapped after money was spent on it. Ask "is this the cut?" and wait for a yes.

**3. Look lock.** Start the tests from the person's known taste, written in the project notes (for example: soft painted, no ink outlines, natural proportions, nothing that reads as AI). Text-only tests: do not pass an old frame as a reference, the model copies it. Once picked, that frame is the `@look` anchor for every later frame. Never restyle by editing: edits keep the source style.

**5. Start frames.** Every frame generated fresh from the `@look` anchor plus character sheets plus the location plate. Before showing them, write one story-logic line per shot: who is where, what they look at, which way things move, scale against a door or a person. Fix it in the still: a still costs a fraction of a clip.

**6. Shootout.** Do this once per film, only when the film needs something new from video (orbiting camera, fights, a painted style holding up). Same start frame, same prompt, 5 s, draft tier. Pick the winner and stay on it for the whole film.

**7. Draft clips.** Launch every approved shot together. Give each clip about 1 s of handles each side so the cut can breathe. Review every clip yourself before the person sees it (`continuity-director` review gate, `scene-sound` checks). Clip prompts: start frame + end frame when the camera must land somewhere, timestamped beats for anything longer than 5 s ("0-2 s: ..., 2-4 s: ..."), and a list of what must not happen.

**8. Rough cut.** Write `cut.json` from the cut list and the song's beat grid, start Cut, and send the person the link. They trim, reorder and press N to leave notes at exact times. Read the notes back from `cut.json`.

**10. Finish.** The film is not finished until the log is: run the close-out in `film-log`. Upscale or re-render only the segments that are in the cut, plus about 0.5 s handles. Never re-render a whole take to get a higher resolution when an upscale exists.

## Fix ladder (cheapest first)

1. **Trim** the bad moment out in Cut. Free.
2. **Reorder, speed-ramp or reuse** a clip (0.6x slow-down, a held frame). Free.
3. **Bridge clip**: grab the exact frame before and after the bad beat (Cut's Grab frame), render a short start+end-frame clip between them. Costs a few seconds of video instead of a full rerun.
4. **Fix the still, re-render one shot** at draft tier.
5. **Re-render several shots**: only with the person's go and a fresh cost line.

When revisions on a film pass the cost of its first full pass, say so before the next batch.

## Spend ledger

Before every paid batch, show one line per item and a total: what, model, tier, seconds, estimated cost, balance after, and the person's floor if they set one. Nothing is submitted until the person says go. Some APIs cannot cancel a job once it starts, so "wait" must mean nothing was sent. Read the real price from the first call of a batch and recompute the rest.

Prices change monthly. Check the provider's current price before quoting; never quote from memory. Ratios that held when this kit was written: a 1080p clip cost about 3.7x the same clip at 480p; a short bridge clip cost under a tenth of a full long-take rerun; upscaling only the cut segments cost about a tenth of re-rendering at full resolution.

## Tracking

- Keep `film-log.jsonl` in the film folder and follow `film-log`. Every job is written down as it is submitted: shot ID and name, role, exact model, length, quality and settings, references, the prompt word for word and the full task ID. Verdicts, decisions, edits and sound go in as they happen. It replaces the older `tracker.md`.
- Keep a storyboard page current (see `artifact-style`): every shot in order with its current frame and status, so the person can follow along from a phone.
- File names: `NN_<shotID>.mp4` in edit order inside `clips/`; a redo keeps the old file in `clips/old/` with a suffix. Cut reads the folder directly.

## Model notes (verify; these move fast)

- Video models keep the look of the start frame. Style drift between clips is almost always style drift between start frames.
- Edits change content, not camera, layout or style. To move the camera or restyle, generate fresh.
- A moving camera makes the model invent unseen space. Show new space as an approved still and cut to it.
- Long one-takes on models that like to cut (some cut every few seconds despite "no cuts"): either write short shots, or use a model that holds a take, with start + end frame and timestamped beats.
- Models mix wardrobes between two characters and add extras on over-the-shoulder shots: spell out each outfit and say "exactly two people".
- "Keep this framing, no zoom" stops push-ins that turn faces glossy. "Parked cars stay parked", "they stay in place" and a physical barrier (a guardrail) in front of background people stop drift into the road.
