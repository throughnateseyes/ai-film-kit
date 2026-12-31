---
description: Start a new AI film with free steps only (brief, sketch board, animatic, costed plan)
argument-hint: "[idea, song, length]"
---

Start a new film from "$ARGUMENTS" with the `ai-film-kit` skill. Do only the free stages:

1. Brief, as a short conversation: ask only for what is missing, one to three questions at a time, with your own suggestion for each. Quote where the idea came from.
2. Make the film folder (`clips/`, `frames/`, `audio/`, `board/`) and start `film-log.jsonl` with the idea.
3. Write the shot list as `board/spec.json` and draw it, with one top-down map per place.
4. Make the animatic and run the density check. Say plainly what isn't working yet.
5. Write the film document (`log.cjs doc`) and share the board.
6. Run the skill's price check on each paid stage: lowest resolution and tiers, other models, every connected provider. End with a costed plan, drafts first and full quality as a separate later line, and ask "Is this the cut?" Generate nothing paid.
