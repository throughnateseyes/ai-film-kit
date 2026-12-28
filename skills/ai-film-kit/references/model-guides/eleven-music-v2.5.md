---
id: eleven-music-v2.5
name: Eleven Music v2.5
maker: ElevenLabs
type: audio-music
family: ElevenLabs
where: "Runway: eleven-music-v2.5 (generate_music) · fal: elevenlabs/music/v2.5"
cost_draft: "~0.33 cr/s on Runway (10 cr for 30 s, min 1 cr)"
cost_final: "Same price at any length: ceil(s x 196 / 600) cr on Runway (20 cr/min, 196 cr for 10 min) · $0.60/min (fal)"
best_for: Score or bed cut to an exact length (3-600 s), guaranteed instrumental, stated BPM and key held precisely.
avoid_for: Releases in film/TV/radio without checking the license tier; songs sung from exact long lyrics (use ace-music-v1).
status: current
last_checked: 2026-12-17
---

# Eleven Music v2.5

ElevenLabs' music model and our default for score: it is the only Runway music model with an exact length (`durationSeconds`) and a hard `forceInstrumental` switch, so it is the one to use once a cut is locked.

## At a glance
| | |
|---|---|
| Inputs | text only on Runway (`promptText`, `durationSeconds`, `forceInstrumental`). fal adds `composition_plan` (per-section lengths), `seed` (plan only), output format |
| Length | 3-600 s in whole seconds on Runway (default 30). fal: 3000-600000 ms |
| Resolution & aspect | Audio: MP3 on Runway; fal up to mp3_48000_320 or pcm_48000 |
| Prompt limit | 4100 characters on Runway (longer is rejected, not trimmed) |
| Audio | Music with or without vocals; vocals by default unless told otherwise |
| Speed | Not measured by us; typically under a minute for short cues |

## SOP: how to get a good, consistent result
1. Lock the picture first. Read the exact cut length from the timeline (e.g. 47 s) and set `durationSeconds` to it, or 1-2 s longer and fade the tail in the edit.
2. Set `forceInstrumental: true` for any score under dialogue. Also write "instrumental only, no vocals" in the prompt.
3. Write the prompt like briefing a band, in order: genre and mood, instruments, BPM and key, then the timeline ("start with solo piano, at 0:20 bring in strings, at 0:38 everything drops out, just a held cello note to the end").
4. Draft one 30 s take (10 cr) to test the palette before paying for the full length.
5. Generate the full-length take. If one section is wrong, regenerate the whole cue; Runway has no section editing or seed.
6. For hit points that must land on a frame, use fal `elevenlabs/music/v2.5` with a `composition_plan`: one chunk per section, each `duration_ms` set to the gap between cuts (3-120 s per chunk, up to 30 chunks). Section boundaries then follow your edit.
7. Lay it in with `add_audio_to_video` (`volumePercent` around 30-50 under dialogue) or, better, in the NLE.

## Prompt structure that works
Order: genre/era, mood, instrumentation, tempo and key, structure with times, exclusions. ElevenLabs says the model "holds a stated BPM and key precisely". Use "solo <instrument>" to keep it sparse. Mark silences explicitly ("just a held note", "silence for two bars"): without "just", the model fills the gap. Do not name real artists, songs or labels (forbidden by the terms and rejected).
```
Intimate chamber score, melancholy then hopeful. Solo upright piano, warm felt
tone, later a small string quartet. 72 BPM, D minor. Instrumental only, no vocals.
0:00 solo piano motif, sparse. 0:18 quartet enters softly under the motif.
0:34 swell to a gentle climax. 0:42 just piano again, ending on a held D chord.
No drums, no synths, no choir.
```

## Consistency
- For a recurring theme across a film, keep a "theme block" (instruments, BPM, key, motif description) and paste it verbatim into every cue prompt; change only mood and timeline.
- Same key and BPM across cues makes crossfades in the edit painless.
- No seed on Runway; fal's `seed` only works with a composition plan and is "not guaranteed".

## Audio
Music only. Vocals appear when the prompt implies a song; `forceInstrumental` guarantees none. Language of vocals follows the lyrics or a request ("sung in English"); for score we never want vocals, so the switch also solves foreign-language singing.

## Draft to final
Draft a 30 s sketch for palette, then render the exact final length. There is no upscale; quality is the same at any length, so there is no draft tier. Ask fal for pcm_48000 if you want lossless for the mix.

## Cost
- Runway: ceil(seconds x 196 / 600) cr, min 1. 30 s = 10 cr, 60 s = 20 cr, 3 min = 59 cr, 10 min = 196 cr.
- fal: $0.60 per minute.
- Compare: Lyria 3 Pro is a flat 8 cr per track but with no length control.

**Licensing.**
ElevenLabs' Eleven Music terms (updated 2026-10-09): every plan from Free to Business allows online and offline commercial use EXCEPT film, TV, radio and studio games; only Enterprise has no exclusions. A short film shown at festivals or on TV may fall in the excluded "film" category. How these terms pass through when generated on Runway or fal is not stated anywhere we found: check Runway's and fal's terms before a release, or use a "commercial-use-safe" model (see fal alternatives).

**fal alternatives for music (checked 2026-12-17).**
- `sonilo/v1.1/video-to-music` ($0.009/s): reads the cut's pacing and scores to it; marketed as licensed and commercial-use safe; `start_offset` + `duration` score one segment. Best first try when sync matters more than control.
- `elevenlabs/music/v2.5` with `composition_plan` ($0.60/min): same model as above but with per-section timing.
- `minimax/music-3` ($0.002/s): full songs up to 5 min with vocals, cheapest for song drafts.
- Also listed: `google/lyria-3.5` ($0.10/generation), newer than Runway's Lyria 3.

## Known failure modes
- Fills planned silences. Fix: "just", "silence", "drops out completely" at a timestamp.
- Vocals or hummed "ooh"s sneak in. Fix: `forceInstrumental: true` plus "no choir, no vocals".
- Ending trails or cuts mid-phrase at the exact length. Fix: ask for "a clean final chord at 0:45" one second before the end, or render 2 s long and fade.
- Prompts naming artists are refused. Describe the sound instead.
- Not enabled on every Runway workspace: if `model_unavailable`, fall back to Lyria and trim in the edit.

## Our notes
None yet with this model. Related lessons: video models with built-in audio added music when it was forbidden; our rule is to make video clips with ambience/foley/scripted speech only and add all music afterwards, which is exactly this model's job. Score only the locked cut (as with upscaling) so no credits go to music for trimmed footage.

## Sources
- Runway `get_model` and `generate_music` tool schema, read 2026-12-17 (price, limits, inputs).
- fal `get_model_schema` / `get_pricing` for elevenlabs/music/v2.5 and alternatives, read 2026-12-17.
- [ElevenLabs Music best practices](https://elevenlabs.io/docs/overview/capabilities/music/best-practices.md), read 2026-12-17.
- [ElevenLabs composition plans](https://elevenlabs.io/docs/eleven-api/guides/how-to/music/composition-plans), read 2026-12-17.
- [Eleven Music model-specific terms](https://elevenlabs.io/eleven-music-model-specific-terms), updated 2026-10-09, read 2026-12-17.

## Changelog
- 2026-12-17: created
