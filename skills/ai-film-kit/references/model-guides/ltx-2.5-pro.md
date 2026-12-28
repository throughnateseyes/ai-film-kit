---
id: ltx-2.5-pro
name: LTX-2.5 Pro (+ LTX-2.5 Fast, LTX AlphaGen)
maker: Lightricks
type: video
family: LTX
where: "Runway: ltx-2.5-pro, ltx-2.5-fast, ltx-alpha-gen (remove_video_background) · fal: lightricks/ltx-2.5/text-to-video/pro, /image-to-video/pro, /audio-to-video/pro, /fast variants, lightricks/ltx-2.5/alpha-gen, /upscale, /reframe, /shot-edit"
cost_draft: "9 cr/s at 720p (ltx-2.5-fast, Runway)"
cost_final: "17 cr/s at 1080p (ltx-2.5-pro, Runway) · LTX Fast 30 cr/s at 4K"
best_for: "Start + end frame shots and audio-driven shots (one audio clip to time picture to); AlphaGen for clean mattes"
avoid_for: "Reference-image consistency (none), aspect ratios other than 16:9 or 9:16, takes over 10 s on Pro"
status: current
last_checked: 2026-12-17
---

# LTX-2.5 Pro

Lightricks' open-weights audio-video model. Pro is the quality mode (6 to 10 s), Fast goes up to 20 s and to 4K. No reference images, but start + end frame and one reference audio clip make it useful for shots cut to music or a voice line. LTX AlphaGen is a separate matte tool.

## At a glance
| | |
|---|---|
| Inputs | Text, start frame, end frame, 1 reference audio. No reference images |
| Length | Pro: 6, 8, 10 s. Fast: 6 to 20 s in 2 s steps (6 to 10 s at 1440p and 4K) |
| Resolution & aspect | Pro 720p, 1080p. Fast 720p to 4K. 16:9 or 9:16 only |
| Prompt limit | 3500 chars on Runway (5000 on fal) |
| Audio | Optional (generateAudio false for silent) |
| Speed | Not researched in depth |

## SOP: how to get a good, consistent result
1. Use start + end frame from your stills for exact framing.
2. For music or dialogue timing, pass the audio as the reference audio (fal: audio-to-video endpoint).
3. On fal set `fps` to 24 (default is 25, which mismatches a 24 fps timeline); fal also offers camera_motion presets (dolly_in, static, ...).
4. Turn audio off if you will mix your own; it saves cleanup.
5. AlphaGen for compositing: Runway ltx-alpha-gen, or fal alpha-gen for a ProRes 4444 cutout with straight alpha plus a matte, and up to 5 rough masks to pick the subject.

## Prompt structure that works
Not researched in depth. Use subject, action, camera, sound in that order; one shot per clip.

## Consistency
No reference images: consistency comes only from start and end frames. Generate takes in sequence.

## Audio
Optional native audio with dialogue; one reference audio clip to sync to.

## Draft to final
Draft on Fast 720p (9 cr/s), final on Pro 1080p (17 cr/s). Fast's 4K (30 cr/s) is rarely worth it over a 2 cr/s Topaz upscale.

## Cost
Runway: Pro 12 / 17 cr/s (720p / 1080p), 34 cr minimum. Fast 9 / 13 / 19 / 30 cr/s (720p / 1080p / 1440p / 4K), 26 cr minimum. AlphaGen 10 cr/s. fal lists $0.01 per billing unit for Pro/Fast (unit basis not clear; run estimate_cost) and $0.10 per unit for alpha-gen.

## Known failure modes
- Only 16:9 and 9:16.
- 10 s ceiling on Pro.
- fal default 25 fps: set 24.

## Our notes
None yet. General rules apply.

## Sources
- Runway `get_model` ltx-2.5-pro, ltx-2.5-fast, ltx-alpha-gen; fal `get_model_schema` (incl. fal curated note: no reference-to-video, 10 s Pro ceiling) and `get_pricing` (provider tools), read 2026-12-17.
- [Runware: LTX-2.5 Pro prompting guide](https://runware.ai/docs/models/lightricks-ltx-2-5-pro/guides/prompting) (search result only, not read: fetch budget ran out).

## Changelog
- 2026-12-17: created
