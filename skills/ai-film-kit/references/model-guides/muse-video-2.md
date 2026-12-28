---
id: muse-video-2
name: Muse Video 2
maker: Meta
type: video
family: Muse
where: "Runway: muse-video-2 · fal: meta/muse-video-2/text-to-video, /image-to-video, /reference-to-video, /continue-video, /video-to-video"
cost_draft: "8 cr/s at 720p (Runway, 32 cr minimum)"
cost_final: "8 cr/s at 720p (Runway) · $0.04/s (fal)"
best_for: "Cheap long takes (up to 30 s) with up to 20 reference images and very long prompts (32k chars)"
avoid_for: "Anything that needs a start frame on Runway, or native resolution above 720p"
status: current
last_checked: 2026-12-17
---

# Muse Video 2

Meta's video model with always-on audio. On Runway it is a flat 8 cr/s at 720p for 4 to 30 s takes with up to 20 reference images: one of the cheapest ways to try a long, reference-driven take. fal adds image-to-video, continue-video and video-to-video endpoints plus voice/music references.

## At a glance
| | |
|---|---|
| Inputs | Runway: text + up to 20 reference images (no start frame setting listed). fal: text, image (i2v), references incl. voice/music, continue from a video's last frame, video-to-video |
| Length | 4 to 30 s |
| Resolution & aspect | 720p only. 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 |
| Prompt limit | 32,000 chars |
| Audio | Always on |
| Speed | Not researched in depth |

## SOP: how to get a good, consistent result
1. Pass the character sheets and location stills as references; describe outfits exactly.
2. For a long take, write a timed shot list, but keep it sparse (dense 20-beat prompts lost flow on other models).
3. If you need an exact first frame, use fal image-to-video; to lengthen, fal continue-video.
4. Upscale the cut segments (720p source: Topaz 2 cr/s or Bytedance 4K).

## Prompt structure that works
Not researched in depth. Reference roles, subject and wardrobe, timed beats, camera, sound, constraints.

## Consistency
Up to 20 reference images is its strength. Not tested by us.

## Audio
Always on: write ambience + foley + English lines in quotes, "no music".

## Draft to final
Same price at every length per second; draft short (4 to 8 s), then the full take.

## Cost
Runway 8 cr/s, 32 cr minimum. fal $0.04/s (i2v and reference-to-video).

## Known failure modes
Not researched in depth. Expect 720p softness: plan an upscale.

## Our notes
None yet. General rules apply; see Kling 4.5 notes on long takes and HappyWan's "too dense, no flow" lesson.

## Sources
- Runway `get_model` muse-video-2; fal `search_models` and `get_pricing` (provider tools), read 2026-12-17.
- [Meta AI: Introducing Muse Image and Muse Video](https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/) (search result only, not read: fetch budget ran out).

## Changelog
- 2026-12-17: created
