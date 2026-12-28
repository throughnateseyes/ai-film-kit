---
id: fish-drama-3
name: Fish Audio Drama 3 (also S2.1 Pro)
maker: Fish Audio
type: audio-speech
family: Fish Audio
where: "Runway: fish-drama-3, fish-s2.1-pro (generate_speech) · fal: none"
cost_draft: "4 cr per 1000 chars (Runway, either model; 1 cr per 250 chars)"
cost_final: "4 cr per 1000 chars (Runway)"
best_for: Highly acted single-voice lines where emotion must change mid-sentence; scripted lines rendered once and kept.
avoid_for: A cast of distinct characters (only 7 voices), multi-speaker scenes in one file, anything needing a voice id from a library.
status: current
last_checked: 2026-12-17
---

# Fish Audio Drama 3 (with S2.1 Pro)

Fish Audio's most emotive TTS (released 2026-10-13, open weights). Directed with stage-note brackets that change delivery mid-line. S2.1 Pro is the steadier narration sibling with the same voices, inputs and price.

## At a glance
| | |
|---|---|
| Inputs | `text` and `voice` only: Sarah (default), Adrian, Selene, Ethan, Hannah, Jordan, Laura. No speed, languageCode, voiceId, seed or dialogue on Runway |
| Length | 5000 chars per call |
| Resolution & aspect | MP3 |
| Prompt limit | 5000 chars |
| Audio | Speech only; 83 languages (follows the text's language) |
| Speed | Not measured |

## SOP: how to get a good, consistent result
1. Pick one of the 7 voices per character; with so few, use it for a narrator or one lead, not a whole cast.
2. Direct with brackets written like stage notes: `[barely holding it together]`, `[small laugh]`, `[shaky breath]`. A new cue mid-line changes delivery from that point. Wrap a few words in `<whisper>...</whisper>` (Runway) or `<emphasis>...</emphasis>` (Fish docs).
3. Render 2-3 takes of key lines and keep the best: Fish says "takes vary".
4. Keep text in English for English output; there is no language lock.

## Prompt structure that works
```
[tired, flat] I checked the whole house. [voice cracking] She's not here.
```

## Consistency
Same voice name gives the same timbre; no seed, so delivery varies per take. Not researched in depth across long projects.

## Audio
Speech only.

## Draft to final
Same model and price; S2.1 Pro for calm narration, Drama 3 for acting.

## Cost
Runway: 4 cr per 1000 chars for both (Runway marks Drama 3 price provisional). Not on fal.

**Licensing.**
Open weights under Fish Audio Community License v1.0: commercial use free under US$500k annual revenue, cloning a real voice without consent banned. Via Runway, Runway's terms apply (not checked).

## Known failure modes
- Take-to-take variation. Fix: several takes, keep one.
- Not enabled on every Runway workspace.

## Our notes
None yet.

## Sources
- Runway `get_model` (fish-drama-3, fish-s2.1-pro) and `generate_speech` schema, read 2026-12-17.
- [Fish Audio Drama 3 blog](https://fish.audio/blog/fish-audio-drama-3/), 2026-10-13, read 2026-12-17.

## Changelog
- 2026-12-17: created
