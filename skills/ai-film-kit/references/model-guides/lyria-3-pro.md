---
id: lyria-3-pro
name: Lyria 3 Pro (and Lyria 3 Clip)
maker: Google DeepMind
type: audio-music
family: Lyria
where: "Runway: lyria-3-pro, lyria-3-clip (generate_music) · fal: fal-ai/lyria3/pro, fal-ai/lyria3 (clip); newer google/lyria-3.5 on fal only"
cost_draft: "4 cr per clip, ~30 s (Runway lyria-3-clip) · $0.04 (fal)"
cost_final: "8 cr per track, up to ~3 min (Runway lyria-3-pro) · $0.08 (fal)"
best_for: Cheap, rich-sounding full tracks and songs with vocals; mood exploration before scoring; 30 s stings and beds (Clip).
avoid_for: Music that must hit an exact length or frame; anything where a single vocal would ruin it and you cannot afford a re-roll.
status: current
last_checked: 2026-12-17
---

# Lyria 3 Pro (and Lyria 3 Clip)

Google's music model and Runway's default for `generate_music`. Flat price per track, strong arrangement and production, but no length parameter. We use it for exploring the sound of a film and for songs; final score cut to picture goes to eleven-music-v2.5.

## At a glance
| | |
|---|---|
| Inputs | Runway: text only. fal: text + optional `image_url` (mood from an image). No negative prompt (fal says "not supported") |
| Length | Clip: about 30 s fixed. Pro: up to about 3 min; the model decides, steered by timestamps in the prompt |
| Resolution & aspect | Audio, MP3 on Runway |
| Prompt limit | 5000 characters on Runway (longer is trimmed silently) |
| Audio | Music with or without vocals and lyrics; 8 vocal languages (EN, DE, ES, FR, HI, JA, KO, PT) |
| Speed | Not measured by us |

## SOP: how to get a good, consistent result
1. Explore on Clip (4 cr): two or three 30 s sketches of different palettes for the film's sound.
2. Pick one, then write the Pro prompt with Google's framework: genre and style, mood, instruments, tempo and rhythm, vocal style and language, lyrics.
3. For length, write a timeline with `[MM:SS]` stamps and an explicit end ("ending on a sustained chord at [01:30]"). Length still drifts; plan to edit.
4. For score write "Instrumental." (Google's own phrasing) and "no vocals, no choir, no humming". There is no hard switch on Lyria; if a vocal appears, re-roll or move to eleven-music-v2.5 with `forceInstrumental`.
5. Trim and fade to the cut in the NLE; for many cues, consider re-rendering the chosen palette on eleven-music-v2.5 at exact length.

## Prompt structure that works
`[Genre and style] + [Mood] + [Instrumentation] + [Tempo and rhythm] + [Vocal style & language] + [Lyrics]` (Google Cloud guide, 2026-04-07). Tempo works through words ("slow, swaying tempo"); Google documents no BPM or key control, so treat a BPM number as a hint. Lyrics go after `Lyrics:` or in quotes; otherwise give a theme and let it write.
```
Warm 1970s soul ballad, tender and bittersweet. Rhodes piano, brushed drums,
upright bass, soft horn pads. Slow, swaying tempo. Instrumental.
[00:00] Rhodes alone, intimate.
[00:25] Drums and bass enter, gentle groove.
[01:10] Horns swell for the emotional peak.
[01:40] Strip back to Rhodes, ending on a sustained chord at [02:00].
No vocals, no choir, no humming.
```

## Consistency
- No seed. Keep a fixed "sound block" (genre, instruments, tempo words) and reuse it verbatim for every cue so cues feel like one score.
- Lyria 3 Clip and Pro sound related but not identical; finalize on one model.

## Audio
Music only. Vocals come when the prompt suggests a song. To force English singing: put the lyrics in English and say "sung in English, male baritone". All output carries Google's SynthID watermark (inaudible) and supports C2PA credentials.

## Draft to final
Clip (4 cr) for palette, Pro (8 cr) for the track. No upscale. If you need exact length or a hit point, the "final" is usually a re-render on eleven-music-v2.5 with the same descriptive block.

## Cost
- Runway: lyria-3-clip 4 cr per result, lyria-3-pro 8 cr per result, any length.
- fal: fal-ai/lyria3 $0.04, fal-ai/lyria3/pro $0.08, google/lyria-3.5 $0.10 per generation.
- Cheapest way to get 2-3 min of finished-sounding music on Runway.

**Licensing.**
Google says Lyria 3 Pro was trained on data it has the right to use, and every output is SynthID-watermarked. We did not find clear terms on commercial use of Lyria output generated through Runway or fal; Google's developer forum has open questions about it. Treat as unverified for festival or broadcast release and check Runway's terms.

## Known failure modes
- Length is not exact; endings can fade early or run past. Fix: timestamped end cue, then edit; or switch model.
- Vocals or wordless "ahh" despite "instrumental". Fix: repeat exclusions; re-roll (8 cr) or use eleven-music-v2.5.
- Prompts over 5000 characters are cut without warning on Runway; keep the timeline compact.
- Negative prompts are ignored; phrase exclusions inside the main prompt.

## Our notes
None yet. General lesson: keep music out of video generations and add it here afterwards, so it can be swapped without re-rendering picture. Kling once wrote the piano music in-shot when asked ("one perfectly in-tune concert grand"); a Lyria or Eleven cue gives far more control over the theme.

## Sources
- Runway `get_model` (lyria-3-pro, lyria-3-clip) and `generate_music` schema, read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for fal-ai/lyria3, fal-ai/lyria3/pro, google/lyria-3.5, read 2026-12-17.
- [Ultimate prompting guide for Lyria 3 Pro, Google Cloud blog](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-lyria-3-pro), 2026-04-07, read 2026-12-17.
- [Lyria 3 Pro announcement, Google](https://blog.google/innovation-and-ai/technology/ai/lyria-3-pro/), March 2026 (search result only).
- [The Decoder: trained on data it has the right to use](https://the-decoder.com/google-launches-ai-music-generator-lyria-3-pro-says-it-was-trained-on-data-it-has-the-right-to-use/) (headline only).

## Changelog
- 2026-12-17: created
