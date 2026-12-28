---
id: mirelo-sfx-2.1
name: Mirelo SFX 2.1 (also SFX 2.0 and ElevenLabs Sound Effects)
maker: Mirelo (ElevenLabs for sound-effects)
type: audio-sfx
family: Mirelo
where: "Runway: mirelo-sfx-2.1, mirelo-sfx-2, sound-effects (generate_sound_effect) · fal: mirelo-ai/sfx2.0/video-to-audio, mirelo-ai/sfx2.0/text-to-audio, elevenlabs/sound-effects/v3 (2.1 is not on fal)"
cost_draft: "1 cr/s text-only SFX (Runway sound-effects) · $0.002/s (fal ElevenLabs SFX v3)"
cost_final: "2 cr/s video-to-SFX (Runway mirelo-sfx-2.1) · $0.015/s per sample (fal Mirelo 2.0)"
best_for: Rebuilding a whole clip's sound (foley + ambience) synced to picture, removing unwanted music while keeping dialogue, stereo movement.
avoid_for: Music; cleaning or separating an existing mix (it regenerates, it does not clean); 5.1 or per-object stems.
status: current
last_checked: 2026-12-17
---

# Mirelo SFX 2.1 (with SFX 2.0 and ElevenLabs Sound Effects)

Video-to-sound model: give it a clip and it writes a full foley and ambience track timed to the action, optionally keeping the clip's dialogue. 2.1 (launched on Runway 2026-12-15) is the first stereo Mirelo model. This is our fix for video models that bake in music, foreign babble or silence.

## At a glance
| | |
|---|---|
| Inputs | Mirelo: text, or video + optional text, `negativePrompt` (1000 chars), `seed`, `format` (mp3/wav), `preserveSpeech` (default true). sound-effects: text, `duration`, `loop` |
| Length | Mirelo text: 0.1-600 s (default 5). Mirelo video: 1 s to video length, max 600 s (default whole video). sound-effects: 0.5-30 s |
| Resolution & aspect | Audio. 2.1 stereo (sounds pan with on-screen movement, dialogue stays centered); 2.0 mono |
| Prompt limit | 2000 chars Mirelo, 450 chars sound-effects |
| Audio | SFX, foley, ambience; keeps original speech if `preserveSpeech: true`; no music unless prompted |
| Speed | Not measured by us |

## SOP: how to get a good, consistent result
1. Generate picture with ambience/foley/scripted speech only. If the clip came back with music, invented speech or silence, rebuild it here.
2. Score only the locked cut segment plus 0.5 s handles (`duration`), not the whole raw take: you pay per second.
3. Call `generate_sound_effect` with `model: mirelo-sfx-2.1`, `video: {taskId}` (or Runway-hosted URL + `durationSeconds`), a short prompt naming the sounds that matter, and `negativePrompt: "music, singing, voices, crowd chatter"` unless wanted.
4. Dialogue decision:
   - Keep dialogue and replace everything else: `preserveSpeech: true`, then `add_audio_to_video` with `replaceOriginalAudio: true`.
   - Mix new effects over the clip's own audio: `preserveSpeech: false` (else speech is heard twice), then `add_audio_to_video` default mix.
5. Fix the `seed` once you like a take, so a re-render after a small prompt change keeps the character of the sound.
6. Single sounds not on screen (a phone buzz off-screen, a door in another room): `sound-effects` at 1 cr/s, then place in the edit.
7. Final mix in the NLE is better than chaining `add_audio_to_video` calls (each call adds one layer and costs 1 cr per 20 s).

## Prompt structure that works
Name the source, then the action, then the space. For video, a short list of the hero sounds plus one room or environment beats a long description; extra layers compete with the voice. Use text for what the picture cannot show (off-screen sounds, ambience bed). For stereo, describe movement ("car passes left to right").
```
Footsteps on wet cobblestones, a wooden door creaks open and thuds shut,
distant traffic and light rain, small stone courtyard with short echo.
```
negativePrompt: `music, singing, voices, crowd chatter, wind noise`

## Consistency
- Same seed + same prompt gives a similar sound across shots of one scene.
- Room tone can shift between separately scored shots of one scene. Fix: score the stitched scene in one call (up to 600 s), not shot by shot; or lay one continuous ambience bed from `sound-effects` (`loop: true`) under all shots.

## Audio
Generates a new track; it does not separate the old mix. With `preserveSpeech: true` it keeps the voices and recreates everything else. English-only control: it does not write words, but crowds and murmur can appear; put "voices, chatter" in `negativePrompt` and keep dialogue from your TTS.

## Draft to final
No draft tier. Draft by scoring a 5-10 s piece of the scene (10-20 cr) to check palette and timing, then render the full locked segment. Ask for `format: wav` for the final mix.

## Cost
- Runway Mirelo 2.1 and 2.0: 2 cr/s of `duration`, rounded up, min 1 (60 s = 120 cr).
- Runway sound-effects: 1 cr/s; 2 cr when duration is left to the model.
- Runway add_audio_to_video: 1 cr per 20 s of the longer input.
- fal Mirelo 2.0: $0.015/s PER SAMPLE and `num_samples` defaults to 2, so set it to 1. fal ElevenLabs SFX v3: $0.002/s.

**fal alternatives for video-to-SFX (checked 2026-12-17).**
- `mirelo-ai/sfx2.0/video-to-audio` ($0.015/s per sample): same family, mono, `return_speech` gives the separated dialogue as its own file.
- `sonilo/v1.1/video-to-sound-effects` ($0.009/s): marketed royalty-free and commercial-use safe.
- `fal-ai/mmaudio-v2` ($0.001/s): very cheap draft for timing tests, lower quality.

**Licensing.**
Mirelo's 2.1 page does not state usage rights; Runway generations fall under Runway's terms (not checked here). Sonilo explicitly markets commercial-use-safe output.

## Known failure modes
- Unrequested background music. Fix: `negativePrompt: "music"`; re-prompting without it burns credits.
- Hits a couple of frames late, close but not exact. Fix: nudge the track in the edit; or cut-in a `sound-effects` hit at the frame.
- Wrong material (plastic sounding like metal). Fix: name the material in the prompt.
- Busy track masking the voice. Fix: fewer named sounds, mix lower.
- Silence where contact sounds should be. Fix: name those contacts in the prompt.
- fal docs: over 10 s it generates in 10 s windows; listen for seams at 10 s marks (unverified on 2.1).
- Max 600 s per track; do not replace audio on longer videos.

## Our notes
None yet with Mirelo. From our films: video models with always-on audio baked in music, invented foreign dialogue, or came back near silent. This model is the repair path: keep speech, regenerate the rest, replace the original audio. Bright flash frames on impacts are a picture issue, but a well-timed impact sound sells the moment if the flash is trimmed.

## Sources
- Runway `get_model` (mirelo-sfx-2.1, mirelo-sfx-2), `list_models`, `generate_sound_effect` and `add_audio_to_video` schemas, read 2026-12-17.
- fal `get_model_schema` and `get_pricing` (Mirelo 2.0, Sonilo, MMAudio, ElevenLabs SFX v3), read 2026-12-17.
- [Mirelo SFX 2.1 on Runway](https://mirelo.ai/blog/mirelo-sfx-2-1-runway), 2026-12-15, read 2026-12-17.
- [Fix product video audio with Mirelo SFX 2.0, NemoVideo](https://www.nemovideo.com/blog/ai-video-models/mirelo-sfx-2-product-video-audio), late 2026, read 2026-12-17 (failure modes).
- [Mirelo SFX 2.0 blog](https://mirelo.ai/blog/mirelo-sfx-2-0) (search result only; 2.0 announced 2026-10-14 per NemoVideo).

## Changelog
- 2026-12-17: created
