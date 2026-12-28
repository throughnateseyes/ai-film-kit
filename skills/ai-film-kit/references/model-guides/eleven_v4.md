---
id: eleven_v4
name: Eleven v4 (also v4 Turbo, v3, Multilingual v2)
maker: ElevenLabs
type: audio-speech
family: ElevenLabs
where: "Runway: eleven_v4, eleven_v4_turbo, eleven_v3, eleven_multilingual_v2 (generate_speech; voices via search_voices) · fal: elevenlabs/tts/eleven-v4, elevenlabs/tts/eleven-v4-turbo"
cost_draft: "3 cr per 1000 chars (Runway eleven_v4_turbo) · $0.04/1k chars (fal)"
cost_final: "5 cr per 1000 chars (Runway eleven_v4) · $0.08/1k chars (fal)"
best_for: Character dialogue and narration with directed emotion, a fixed voice per character across a whole film, multi-character scenes in one file.
avoid_for: Scripts over 2500 chars in one call (split, or v3); re-voicing an existing video (use seed-audio-1.5); cloning a real person.
status: current
last_checked: 2026-12-17
---

# Eleven v4 (with v4 Turbo, v3, Multilingual v2)

ElevenLabs' newest speech model (released 2026-09-28) and Runway's default for `generate_speech`. Most emotive of the Eleven line, follows inline tags better than v3, and is 4x cheaper on Runway. Our default for all scripted dialogue that we then lip-sync or lay under picture.

## At a glance
| | |
|---|---|
| Inputs | `text` with inline [tags], or `dialogue` lines `[{voice or voiceId, text}]`; `voice` (46 presets) or `voiceId` (library via `search_voices`); `languageCode`, `seed`, `stability`, `similarityBoost`, `previousText`/`nextText` |
| Length | v4 and Turbo: 2500 chars per call; `dialogue` 2000 chars total, up to 10 voices (v4 only). v3 and Multilingual v2: 5000 chars |
| Resolution & aspect | MP3 |
| Prompt limit | As above; about 2.5 spoken words per second of video |
| Audio | Speech only; 90+ languages |
| Speed | Fast; Turbo ~100 ms median latency (ElevenLabs) |

## SOP: how to get a good, consistent result
1. Cast once. For each character pick a preset `voice` or run `search_voices` with `query` alone ("raspy", "warm old man"); filters must match lowercase labels exactly and over-filtered searches return nothing (ours did with age + language). Note the `voiceId`, preview URL and settings in the film's casting sheet.
2. Fix the settings per character and never change them mid-film: `languageCode: "en"`, `stability` (0.5 default; 0 or 1 in dialogue mode), `similarityBoost`, and a `seed`.
3. Write lines verbatim with inline tags: `[whispers]`, `[laughs]`, `[sighs]`, `[pause]`. Do not write stage directions as prose: they are spoken.
4. For a scene with two or more characters, use `dialogue` on eleven_v4: one call, speakers react to each other's lines (ElevenLabs says the model reads the whole scene).
5. Split long scripts at sentence ends and pass `previousText`/`nextText` so joins are smooth (ignored by v3).
6. Draft takes on Turbo (single voice, 3 cr/1k) if many variants are needed; final on v4.
7. Time to picture: about 2.5 words per second. Lay with `add_audio_to_video` (`startSeconds`) or drive a lip-sync/talking model with the audio.

## Prompt structure that works
```
[quietly, tired] I waited all night. [pause] You said you'd call.
[voice breaking] Don't. Just... don't.
```
- Tags are free text in brackets: emotions, actions, even sounds ("[phone buzzing]"). ElevenLabs calls tag adherence "not perfect yet": render 2-3 takes of key lines.
- Punctuation and line breaks drive pacing. Write `[pause]`, not SSML `<break>` (converted to [pause]).
- Numbers and dates: spell them out for control.
- Multilingual v2 ignores tags; use it only for long, neutral narration.

## Consistency
- Same `voiceId` + same settings + `seed` = the most stable identity across clips. ElevenLabs claims v4 keeps speaker identity across generations better than v3.
- In `dialogue`, lines with the same voice are the same speaker.
- Do not mix models for one character: v3 and v4 render the same voice noticeably differently (ElevenLabs says so for clones).
- Keep a 10-20 s reference line per character; if a later line drifts, A/B against it before accepting.

## Audio
Speech only, no music or ambience (tags like "[light rain]" may add small sounds; do not rely on it). English-only control: always set `languageCode: "en"`; v4 has no other language lock. Accent tags may work but vary.

## Draft to final
Turbo or v4 at draft, v4 at final. Lines that carry over: text, tags, voice, seed. A Turbo take is not a guaranteed preview of the v4 read.

## Cost
- Runway: eleven_v4 5 cr/1k chars; eleven_v4_turbo 3 cr/1k; eleven_v3 and eleven_multilingual_v2 1 cr per 50 chars (= 20 cr/1k). Min 1 cr.
- fal: v4 $0.08/1k chars, v4 Turbo $0.04/1k. fal v4 also offers `timestamps` (character timings), useful for lip-sync.

**fal alternatives for speech (checked 2026-12-17).**
- `elevenlabs/tts/eleven-v4` ($0.08/1k): same model plus timestamps and IPA.
- `google/gemini-3.8-flash-tts` ($0.045/1k): cheap two-voice dialogue with style instructions.
- `fal-ai/minimax/speech-2.8-hd` ($0.10/1k) and `fal-ai/minimax/voice-clone`: alternative voices and cloning of a consented voice.

**Licensing.**
Commercial use of TTS output follows the platform's plan terms (Runway or fal); not checked here. The tool does not clone specific people; do not imitate real voices.

## Known failure modes
- Stage directions written as prose get spoken. Fix: brackets only.
- Tag ignored or overplayed. Fix: re-roll, lower `stability` for range, or rephrase the tag ("[barely audible]").
- Over 2500 chars or `previousText` over 2500: Runway silently falls back to v3 if `model` is omitted. Fix: split and set `model: eleven_v4` explicitly.
- `speed` (0.7-1.2) is accepted by Runway's tool, but ElevenLabs' v4 docs say Speed and Style were removed from v4: effect on v4 unverified; change pacing with punctuation.
- Dialogue mode accepts only `stability` 0, 0.5 or 1, plus `languageCode` and `seed`.
- Voice library search is not enabled on every workspace; then use presets.

## Our notes
None yet with this model. From our films: video models with native audio invented dialogue in another language. Rule: scripted English speech in quotes; for important lines, generate them here with `languageCode: "en"` and drive picture or lip-sync from this audio instead.

## Sources
- Runway `get_model` (eleven_v4, eleven_v4_turbo, eleven_v3, eleven_multilingual_v2), `generate_speech` schema and `search_voices` test, read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for elevenlabs/tts/eleven-v4 and others, read 2026-12-17.
- [Eleven v4 docs](https://elevenlabs.io/docs/overview/capabilities/text-to-speech/eleven-v4), read 2026-12-17.
- [Introducing Eleven v4](https://elevenlabs.io/blog/eleven-v4), 2026-09-28 (updated 2026-11-23), read 2026-12-17.
- [TechCrunch on v4](https://techcrunch.com/2026/09/28/elevenlabs-new-v4-speech-model-supports-more-expression-control-and-90-languages/), 2026-09-28 (headline only).

## Changelog
- 2026-12-17: created
