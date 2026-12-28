# Lessons from six AI short films

The first version of this kit came out of making six short films with Claude as the producer over about two weeks: a montage, a fight, a love story cut to a song, a stop-motion style short, a city story that was scrapped and one that was parked. Three were finished in that time.

**About a third of all generation credits went to work that never reached a final cut.** Almost none of that was bad luck. It came from paying for video before the story, the look or the geometry was locked, and from fixing things with re-renders that a trim or a still would have fixed. Every rule in the skills exists because of something on this page.

| Film | Share of spend that was likely avoidable | Where it went |
|---|---|---|
| The fight | ~40% | Two full 45 s takes at 1080p before any cheap draft; two video models tested at length before the one that worked; three looks before the final one |
| The montage | ~36% | A first 8-shot cut replaced by a montage after it was watched; scenes rendered then cut from the story; prop size retries |
| The love story | ~18% | The ending restaged six times for geography; a whole consistency pass because frames had drifted in style |
| The scrapped story | ~77% | Seven looks, sheets and a rehearsal before anyone timed the board and saw 20 beats in 38 s was too dense |

"Likely avoidable" means what the same result would have cost with the rule applied, not the full cost of replaced work.

## 1. Story: lock it on a free animatic

- The first cut of the montage was rendered in full, watched, and replaced by a different structure. A timed animatic of the same panels would have shown it for free.
- The scrapped story had a 20-panel board. Nobody played it against a clock until after the money was spent.
- **Rule:** before any video, cut the sketch panels to the song as an animatic. About 3 s or more per beat, 1-3 locations, one emotional turn. The person says "this is the cut" before anything is rendered. ([storyboard](../skills/ai-film-kit/references/storyboard.md))

## 2. Re-renders: draft cheap, and climb the fix ladder

- A 1080p clip cost about 3.7x the same clip at 480p. The first 45 s fight ran straight at 1080p; every note on it (scale, a tree vanishing, debris blowing the wrong way, a cheesy ending) needed a full rerun.
- What worked instead, and should have been the first reach:
  - **Trim:** invented speech in one clip and a bad beat in the fight were both fixed with a cut. Free.
  - **Bridge clip:** a 4 s clip made from the exact frame before and after a bad moment fixed the fight for under a tenth of a rerun.
  - **Upscale only the cut:** upscaling just the segments in the edit (plus half-second handles) cost about a tenth of re-rendering the film at full resolution.
  - **Fix the still:** a start frame costs a small fraction of a clip. Every continuity fix done in stills first was cheap.
- **Rule:** draft every new shot at 480p or a fast tier; render final quality only for approved seconds; fix in this order: trim, reorder or speed, bridge, still + one re-render, many re-renders. ([the skill](../skills/ai-film-kit/SKILL.md))

## 3. Look: pick it once, then anchor everything to it

- Looks went through 7 rounds on one film, 4 on another. The same note came back twice: inked, cel-shaded frames read as "a 2010 YouTube cartoon". The person's taste was consistent (soft, painted, no outlines, natural proportions); the tests just didn't start from it.
- Frames repainted by editing old frames kept the old style, and video models keep whatever style the start frame has. Style drift between clips is style drift between start frames.
- **Rule:** 2-4 text-only look tests starting from the person's known taste. The winner becomes the `@look` anchor and every frame is generated fresh from it. Never restyle by editing. ([continuity](../skills/ai-film-kit/references/continuity.md))

## 4. Continuity: sheets on every call, and a map

- A character's skin and hair drifted in two edits where her sheet wasn't passed; fixing the stills and re-rendering both clips was pure waste.
- The love story's ending was restaged six times because the street kept changing: the couple on his sidewalk, then across, then in the road. One top-down street map would have settled it.
- Notes that a checklist could have caught first: a man taller than the door, debris blowing toward a blast, people standing in the road, a walk-and-talk that rendered as walking backwards, two reverse shots with the same background that read as a skipped frame.
- **Rule:** pass the sheet on every call that shows a person; draw a top-down map per location; write one story-logic line per shot before the person sees it. ([continuity](../skills/ai-film-kit/references/continuity.md), [proportions](../skills/ai-film-kit/references/proportions.md))

## 5. Models: one shootout, then stay

- One film kept paying to test a model that kept cutting to new angles despite "no cuts". That showed in the first test; the project kept going on it.
- A three-model test on one still settled another film for the price of a few clips.
- **Rule:** when a film needs something new from video, run the same start frame through 2-3 models at draft tier for 5 s, pick one, and stay on it. ([the skill](../skills/ai-film-kit/SKILL.md))

## 6. Audio: the most redone part

- Video models with always-on audio baked in music, invented dialogue in another language, or came back near silent.
- An automatic mix that ducked the song under every line of dialogue felt broken; the person wanted to balance it themselves.
- A stem-separation pass to remove music also removed the dialogue that was wanted, and the clips had to be redone.
- Claude can't hear. Dialogue timing was guessed from loudness, and when the transcription service ran out of credit, an improvised line went unchecked.
- **Rule:** every clip gets ambience, foley and scripted speech in the film's language, never music and never silence; lines are written in quotes in the prompt; loudness and silence are measured on every clip; speech is transcribed where possible; music lives on its own track and the person mixes. ([sound](../skills/ai-film-kit/references/sound.md))

## 7. The edit itself kept changing hands

- On one film the plan changed three times: the person edits in CapCut, then Claude assembles the final cut, then back to the person editing with raw clips. Each switch meant re-exporting clips, cut lists and timing previews.
- **Fix:** Cut, the local editor in this repo. Claude lays out the cut on the beat by writing `cut.json`; the person trims, reorders, sets the song and volume by hand; review notes go straight back to Claude. Nobody has to hand files over to change who is editing. ([Cut](../skills/ai-film-kit/references/cut-editor.md))

## 8. The record: half of it had to be dug up later

- Writing up how the films were made meant searching the providers' histories for prompts nobody had kept. A few were never found.
- One board showed the planned prompts, and the ones really sent had small changes. The exact words were gone.
- The tracker was only ever asked for task IDs, roles, file names and a status. The model, length, quality and order had to be looked up again, and where an idea came from was rarely written down.
- **Rule:** write each step down as it happens, in order, with the prompt copied from the call. Mark what is unknown instead of guessing. ([film log](../skills/ai-film-kit/references/film-log.md))

## 9. Smaller things that cost time

- Say render times up front. A long take that took 10-30 minutes with no warning read as a stall.
- Some APIs can't cancel a job once it starts. "Wait" has to mean nothing was submitted.
- Decoding many 4K files in one ffmpeg graph crashed. Normalise clips one at a time and join with the concat demuxer (Cut does this).
- Shared folders and upload targets can have file size limits around 500 MB: split long 4K exports.
- Image models ignore size numbers ("150 cm table"). People in the frame are the ruler they respect; a relative edit ("30% narrower") fixed a prop that ten absolute prompts didn't.

## 10. What later films added

- **A pretty pilot proves little.** One film's opening test looked great and the finished cut still had no feeling: six story beats in 39 s, with the emotional ones under 2.5 s each. Pilot the moment the film depends on, and hold faces for 4-8 s.
- **Takes that continue each other are made in order.** Two halves rendered at the same time from one reference sheet didn't match at the join. Starting the second from the first's last frame does.
- **One long take beats many short ones when it fits.** A 41 s take with a timed shot list landed every beat, and one missing moment was added later as a 5 s insert.
- **Models copy what is on the reference sheet.** People lined up on the sheet stood lined up in the film. Fix the sheet first.
- **Hands cut out and laid over a background looked pasted on** after three tries. Dropping the shot and ending a beat earlier was free and better.
- **Several rounds of improvement cost nothing:** holds, a slow push, light blooming at the end, a wider opening built from two stills.

## What already worked (keep doing it)

- Start + end frame + timestamped beats + "the environment stays changed" got every beat of a 45 s fight in order in one take.
- Short 2-4 s clips stop models that like to cut, but too many of them kill the flow of an action scene. Use them for inserts.
- Generating effects in-scene (start from a frame without the effect) looked real; compositing them on looked pasted.
- A physical barrier (a guardrail) in front of background people kept them out of the road.
