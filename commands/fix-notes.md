---
description: Read the review notes left in Cut and propose the cheapest fix for each
argument-hint: "[film folder]"
---

Read `cut.json` in the film folder ("$ARGUMENTS" or the current directory). For each entry in `notes`:

1. Find the clip under that timeline time and the source time inside it.
2. Pull a frame strip around it (`ffmpeg -ss <t-1> -t 2 -i <clip> -vf fps=4,scale=320:-1,tile=8x1`) and look at it.
3. Pick the cheapest fix from the fix ladder in the `ai-film-kit` skill: trim, reorder or speed, bridge clip from the take's own frames, fix the still and re-render one shot, re-render several.
4. Apply every free fix directly in `cut.json` (the open editor reloads by itself) and remove those notes.
5. For paid fixes, show one cost line per note and a total, and wait for the person's go.
6. Write each note and its fix to `film-log.jsonl` (`references/film-log.md`): a verdict for a rejected take, an edit for a free fix, a new generation for a re-render.

Reply with a short list: note, what you did or propose, cost.
