---
id: seed-audio-1.5
name: Seed Audio 1.5
maker: ByteDance Seed
type: audio-speech
family: Seed Audio
where: "Runway: seed-audio-1.5 (generate_speech), separate_audio, translate_video_audio · fal: bytedance/seed-audio-1.5/text-to-audio, /video-dubbing, /stem-separation, /video-translation"
cost_draft: "0.25 cr/s of output (5 cr deposit up front) on Runway · $0.15/min (fal text-to-audio)"
cost_final: "Same; translation 1.5 cr/s of source, stems 5 cr/min per stem (Runway) · fal dubbing $0.60/min, translation $0.90/min, stems $0.05/min"
best_for: A full scene soundtrack (dialogue + music + SFX) timed to a reference video; voice matched to a reference clip; stem separation; dubbing.
avoid_for: Precise per-line emotional direction with named presets (use eleven_v4); exact music length (use eleven-music-v2.5).
status: current
last_checked: 2026-12-17
---

# Seed Audio 1.5

ByteDance's all-in-one audio model (announced 2026-11-30): speech, music and SFX from text in one clip, guided by up to six reference voice clips, an image, or a video. On Runway it also powers stem separation (`separate_audio`) and video translation (`translate_video_audio`). Up to six minutes per generation.

## At a glance
| | |
|---|---|
| Inputs | `text` (no cap) + `seedAudio`: `referenceAudio` up to 6 clips (2-30 s each), `referenceImages` 1, `referenceVideo` 1 (4-360 s), `audioConfig` (format wav/mp3/ogg_opus, sampleRate, `speechRate`, `pitchRate` +/-12 st, `loudnessRate`). No preset voices |
| Length | Up to about 6 min per generation (ByteDance) |
| Resolution & aspect | WAV 44.1 kHz default |
| Prompt limit | No character cap on Runway: send the whole script in one call, never split |
| Audio | Speech, music, SFX, ambience in one track; 13 priority languages for generation, 30 targets for translation |
| Speed | Not measured by us |

## SOP: how to get a good, consistent result
1. Choose the job: (a) scene audio from a video, (b) voice-matched dialogue, (c) stems, (d) translation.
2. (a) Scene audio: pass the cut as `referenceVideo` (taskId). In `text` list the lines in quotes with speaker and emotion, then music and ambience, with timestamps on one timeline. Mouth movement cues speech timing; scene changes cue music shifts.
3. (b) Consistent voices: pass a clean 10-30 s line of each character as `referenceAudio`, in a fixed order, and say in `text` which reference each speaker uses ("Speaker A uses reference 1"). A good source: a line you already approved from eleven_v4. Only use voices you have the right to use.
4. State the language and exclusions in `text`: "All speech in English. No music." The model otherwise decides.
5. (c) Stems: `separate_audio` with `sourceAudio` (2-360 s) and a prompt naming the stems ("dialogue, sound effects, background music"). Keep every output URL from `get_task`; pass the chosen stem as `{url, durationSeconds, assetId}` to `add_audio_to_video` (a taskId only picks the first stem).
6. (d) Translation: `translate_video_audio` with `targetLanguage` (zh, en, ja, ko, de, fr, es-ES, es-MX, pt-BR ... 30 codes) and optional `glossaries` for names. Returns audio only, not lip-synced; then `add_audio_to_video` with `replaceOriginalAudio: true`.

## Prompt structure that works
One timeline, speakers labeled, lines in quotes, then music and SFX with times. ByteDance notes complex timestamp instructions are not always followed: keep to a few cues.
```
All speech in English. Speaker A uses reference 1, Speaker B uses reference 2.
[00:00] Quiet kitchen, fridge hum, rain on the window.
[00:02] Speaker A, tired, low: "You're late again."
[00:05] Speaker B, defensive, quick: "The train stopped. I told you."
[00:09] A cup set down hard on the counter. No music.
```

## Consistency
Reference audio is the consistency tool: same clips, same order, same speaker labels for every scene. `pitchRate` and `speechRate` stay fixed per character. No seed parameter on Runway.

## Audio
Mixed scene in one file (speech + music + SFX), which is convenient but hard to remix. For a film, generate dialogue-only ("no music, no ambience") and add music and SFX separately, or run the result through `separate_audio`.

## Draft to final
No tiers. Draft a short scene (10-20 s, about 8-10 cr) to check voices before the long render.

## Cost
- Runway generation: 5 cr up front, settled at 0.25 cr per second of output (60 s = 15 cr). The tool wording ("5 credits upfront, then 0.25 per second") may mean 5 + 0.25/s; unverified.
- Runway translate_video_audio: deposit 1.5 cr per second of source (60 s = 90 cr), settled per output second.
- Runway separate_audio: 5 cr per minute of source per stem; deposit assumes 3 stems (15 cr/min).
- fal: text-to-audio $0.15/min, video-dubbing $0.60/min, stem-separation $0.05/min, video-translation $0.90/min (Chinese or English source only; returns dubbed video and subtitles).

**Licensing.**
Not stated on ByteDance's announcement; Runway and fal terms apply. Not researched in depth.

## Known failure modes
- Misses parts of long, complex instructions. Fix: shorter scenes, fewer cues.
- Stems leak (dialogue bleed in the effects stem). Fix: accept for drafts; for finals, regenerate clean elements instead.
- Picks another language or adds music if not told. Fix: first line "All speech in English. No music."
- Workspace-gated: on an access denial, do not retry another mode.

## Our notes
None yet. Relevant from our films: video models invented foreign-language dialogue. Seed Audio lets us keep the picture and replace the voice track with English lines from a reference voice, aligned to the video.

## Sources
- Runway `get_model` (seed-audio-1.5), `generate_speech`, `separate_audio`, `translate_video_audio` schemas, read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for the four Seed Audio 1.5 endpoints, read 2026-12-17.
- [Introducing Seed Audio 1.5, ByteDance Seed](https://seed.bytedance.com/en/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production), 2026-11-30, read 2026-12-17.
- [TechNode launch report](https://technode.com/2026/12/01/bytedance-launches-seed-audio-1-5-with-video-references-and-separate-audio-tracks/), 2026-12-01 (headline only).

## Changelog
- 2026-12-17: created
