---
id: cartesia-sonic-3.6
name: Cartesia Sonic 3.6
maker: Cartesia
type: audio-speech
family: Cartesia Sonic
where: "Runway: cartesia-sonic-3.6 (generate_speech) · fal: none"
cost_draft: "3.7 cr per 1000 chars (Runway)"
cost_final: "3.7 cr per 1000 chars (Runway)"
best_for: Fast, clean single-voice reads with one emotion for the whole line and fine speed control (0.6-1.5); British or American English.
avoid_for: Lines whose emotion changes mid-sentence, multi-speaker scenes, large casts (5 voices).
status: current
last_checked: 2026-12-17
---

# Cartesia Sonic 3.6

Cartesia's low-latency streaming TTS (generally available August 2026), built for voice agents. On Runway it is a simple, cheap voice with an emotion dropdown.

## At a glance
| | |
|---|---|
| Inputs | `text`, `voice` (Skylar default, Daniel, Jacqueline: US; Gemma, Archie: UK), `emotion` (one of ~57, e.g. calm, sad, anxious, sarcastic, determined), `speed` 0.6-1.5, `languageCode` (44 languages, regional like en-GB) |
| Length | 5000 chars per call |
| Resolution & aspect | MP3 |
| Prompt limit | 5000 chars |
| Audio | Speech only |
| Speed | Under 90 ms model latency (Cartesia) |

## SOP: how to get a good, consistent result
1. Choose voice by accent; set `languageCode: "en-US"` or `"en-GB"` to lock English.
2. Set one `emotion` per call; split a line where the feeling changes and join in the edit.
3. Use `speed` to fit a line to a shot (about 2.5 words per second at 1.0).
4. Text is read verbatim; no bracket tags documented on Runway.

## Prompt structure that works
Plain verbatim text; pacing via punctuation. Emotion goes in the `emotion` field, not the text.

## Consistency
Same voice + emotion + speed is stable enough for a minor character. Not researched in depth.

## Audio
Speech only.

## Draft to final
Single tier.

## Cost
Runway 3.7 cr per 1000 chars, min 1. Not on fal.

**Licensing.**
Not researched; Runway terms apply.

## Known failure modes
- One emotion per call only. Fix: split lines.
- Not researched in depth.

## Our notes
None yet.

## Sources
- Runway `get_model` and `generate_speech` schema, read 2026-12-17.
- [Cartesia Sonic 3.6 blog](https://cartesia.ai/blog/sonic-3.6/), 2026-08-27, read 2026-12-17 (language count is inconsistent on the page: 44 vs 49; Runway's list has 44).

## Changelog
- 2026-12-17: created
