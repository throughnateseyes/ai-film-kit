---
description: Start a new AI short film with the film-kit gates (brief, sketch board, timed animatic, look lock, costed plan)
argument-hint: "[idea, song, length]"
---

Start a new film from "$ARGUMENTS" using the `film-pipeline` skill. Do only the free stages in this pass:

1. Brief: where the idea came from (one question, quote the answer), logline, length cap, song and the exact section (start and end time), format (16:9, 9:16 or both), language of any speech, and the look the person already likes. Ask only for what is missing, in one message.
2. Make the film folder (`<Film name>/` with `clips/`, `frames/`, `audio/`, `board/`) and start `film-log.jsonl` as the `film-log` skill describes, with the idea as its first line. Log every decision from here on.
3. Write the shot list and draw it with the `storyboard-sketch` tool, plus one top-down map per location.
4. Turn the panels into a timed animatic on the song in Cut (`cut-editor`) and run the density check (about 3 s or more per beat, 1-3 locations, one emotional turn).
5. Publish a storyboard page in the `artifact-style` look.
6. End with a costed plan for the paid stages (look tests, sheets, start frames, draft clips, finish), each with model, tier, seconds and estimated cost at today's prices, and ask "Is this the cut?" Do not generate anything paid in this pass.
