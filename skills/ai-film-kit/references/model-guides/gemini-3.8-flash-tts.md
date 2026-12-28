---
id: gemini-3.8-flash-tts
name: Gemini 3.8 Flash TTS (also Flash-Lite TTS)
maker: Google
type: audio-speech
family: Gemini TTS
where: "Runway: gemini-3.8-flash-tts, gemini-3.8-flash-lite-tts (generate_speech) · fal: google/gemini-3.8-flash-tts"
cost_draft: "~1 cr per 1000 chars (Runway Flash-Lite)"
cost_final: "~1.5 cr per 1000 chars (Runway Flash) · $0.045/1k chars (fal)"
best_for: Cheapest good dialogue: two characters in one file, each line directed in plain words; temp tracks and scratch reads.
avoid_for: Scenes with three or more speakers; Eleven library voices; MP3 delivery (outputs WAV).
status: current
last_checked: 2026-12-17
---

# Gemini 3.8 Flash TTS (with Flash-Lite TTS)

Google's speech model (update September 2026). Delivery is directed in a separate `speechStyle` field, so the script stays clean. Flash-Lite is the cheaper sibling with the same voices and inputs (101 vs 130 languages per Google).

## At a glance
| | |
|---|---|
| Inputs | `text` or `dialogue` (2 voices max, 100 lines), `voice` (30: e.g. Kore firm, Charon informative, Algenib gravelly, Enceladus breathy, Gacrux mature, Leda youthful), `speechStyle` up to 200 chars (per line in dialogue), `languageCode` (BCP-47, e.g. en-US) |
| Length | 4000 chars per call |
| Resolution & aspect | WAV |
| Prompt limit | 4000 chars; speechStyle 200 |
| Audio | Speech only |
| Speed | Not measured; no `speed` input |

## SOP: how to get a good, consistent result
1. Map each character to one voice and keep it.
2. Put delivery in `speechStyle` ("Weary, low, slow, a long breath before answering"); everything in `text` is spoken, so no directions there.
3. Set `languageCode: "en-US"` to lock English.
4. Use `dialogue` with per-line `speechStyle` for two-hander scenes; for a third speaker, render separately.
5. Draft on Flash-Lite, final on Flash.

## Prompt structure that works
`speechStyle`: emotion + pace + texture in one short sentence. Google documents inline events like `<laugh>`, `<sigh>`, `<breath>`; whether Runway passes them through is unverified.

## Consistency
Prebuilt voices are fixed timbres; style can shift between calls, so keep each character's style string in the casting sheet. Not researched in depth.

## Audio
Speech only, WAV.

## Draft to final
Flash-Lite (~1 cr/1k) for scratch and timing, Flash (~1.5 cr/1k) for finals.

## Cost
Runway Flash 1.5125 cr/1k chars, Flash-Lite 1.0125 cr/1k, min 1. fal Flash $0.045/1k chars.

**Licensing.**
Not researched; Runway or fal terms apply.

## Known failure modes
- Directions written in `text` get read aloud. Fix: `speechStyle`.
- Only 2 speakers per dialogue call.

## Our notes
None yet.

## Sources
- Runway `get_model` (gemini-3.8-flash-tts) and `generate_speech` schema, read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for google/gemini-3.8-flash-tts, read 2026-12-17.
- [Gemini 3.8 Flash TTS model page, Google AI](https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash-tts), updated 2026-10-29, read 2026-12-17.

## Changelog
- 2026-12-17: created
