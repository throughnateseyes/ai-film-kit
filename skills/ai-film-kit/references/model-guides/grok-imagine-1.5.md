---
id: grok-imagine-1.5
name: Grok Imagine 1.5 (+ 1.5 Lite)
maker: xAI
type: video
family: Grok Imagine
where: "Runway: grok-imagine-1.5, grok-imagine-1.5-lite · fal: xai/grok-imagine-video/v1.5/text-to-video, /v1.5/image-to-video, /v1.5/reference-to-video, /v1.5/lite/text-to-video, /v1.5/lite/image-to-video"
cost_draft: "2 cr/s at 480p (grok-imagine-1.5-lite, Runway)"
cost_final: "29 cr/s at 1080p, 16 cr/s at 720p (grok-imagine-1.5, Runway) + 1 cr per reference"
best_for: "Very cheap motion/blocking tests (Lite at 2-3 cr/s), short single shots, likeness from image references"
avoid_for: "Multi-shot continuity, physics-heavy action and VFX, natural dialogue performances"
status: current
last_checked: 2026-12-17
---

# Grok Imagine 1.5

xAI's video model with always-on audio. Lite is the cheapest usable video model on Runway at 480p/720p, which makes it a blocking and timing sketchpad. Full 1.5 is fast but weak on physics and multi-shot continuity.

## At a glance
| | |
|---|---|
| Inputs | Runway 1.5: text, start frame OR reference images (not both), reference audio. Lite: text, start frame. fal 1.5 i2v also takes an end frame and up to 4 timed keyframes; fal reference-to-video takes up to 7 images (tag as <IMAGE_0>) |
| Length | 1 to 15 s |
| Resolution & aspect | 480p, 720p, 1080p. 16:9, 9:16, 1:1, 4:3, 3:4, 3:2, 2:3. fal reference-to-video max 720p |
| Prompt limit | 3500 chars (Lite 2500) on Runway; 4096 on fal |
| Audio | Always on on Runway. fal has a generate_audio toggle |
| Speed | About 60 s per render (Curious Refuge) |

## SOP: how to get a good, consistent result
1. Use Lite at 480p for timing and blocking tests only.
2. For a character, pass the sheet as a reference image (Runway) and keep the shot single-angle.
3. For start + end frame or mid-clip keyframes, use fal 1.5 image-to-video (not available on Runway).
4. Skip voice references when image references suffice; voices come out as audiobook narration.

## Prompt structure that works
Subject + action + camera + sound, one shot per clip. Name references with @tag on Runway, <IMAGE_n> on fal.

## Consistency
Image references hold likeness reasonably well. Continuity across cuts in one prompt breaks often: one shot per generation.

## Audio
Always on (Runway). Dialogue timing is unreliable; state "no music" and script lines in English quotes.

## Draft to final
Draft on Lite 480p; final on 1.5 at 720p plus upscale is usually cheaper than 1080p (29 cr/s).

## Cost
Runway 1.5: 10 / 16 / 29 cr/s at 480p / 720p / 1080p, 10 cr minimum, +1 cr per reference image or audio. Lite: 2 / 3 / 14 cr/s, +1 cr for a start frame. fal lists $0.01 per billing unit (unit basis not clear; run estimate_cost).

## Known failure modes
- Unrealistic physics and VFX (explosions, impacts).
- Awkward transitions and continuity breaks in multi-shot prompts.
- Flat, narrated-sounding voices from voice refs.
- Start frame and references cannot be combined on Runway.

## Our notes
None yet. General rules apply: write ambience + foley + English lines, "no music"; run a draft-tier shootout before committing.

## Sources
- Runway `get_model` grok-imagine-1.5 and grok-imagine-1.5-lite; fal `get_model_schema` and `get_pricing` (provider tools), read 2026-12-17.
- [Curious Refuge: Grok Imagine 1.5 review](https://curiousrefuge.com/blog/grokimagine15-review), 2026-08-06.

## Changelog
- 2026-12-17: created
