---
id: enhance-frame-rate
name: Enhance Frame Rate
maker: Runway
type: upscale
family: Runway finishing
where: "Runway: enhance-frame-rate (enhance_frame_rate tool) · fal: none"
cost_draft: "0.5 cr/s of source, 1 cr minimum (Runway)"
cost_final: "0.5 cr/s of source, any resolution or target fps (Runway)"
best_for: "Conforming finished 24 fps clips to a 25/30/60 fps timeline or broadcast spec; smooth slow motion via 60/120 fps then retime"
avoid_for: "Raising resolution (use upscale_video), HDR sources, fixing bad motion or morphing (it interpolates what is there)"
status: current
last_checked: 2026-12-17
---

# Enhance Frame Rate

Runway's frame interpolation tool (Sep 2026). It synthesizes in-between frames to change a clip's frame rate without changing content, resolution or duration. A last-step finishing tool.

## At a glance
| | |
|---|---|
| Inputs | One video (Runway-made or uploaded), SDR only |
| Length | Up to 300 s; output keeps the same duration |
| Resolution & aspect | Up to 4K (3840x2160 either orientation), aspect at most 4:1; output keeps input resolution |
| Prompt limit | No prompt |
| Audio | Keeps the clip; does not generate audio |
| Speed | Fast for short clips |

Target rates: 23.98, 24, 25, 29.97, 30, 48, 50, 59.94, 60, 120. No custom values.

## SOP: how to get a good, consistent result
1. Finish the edit or at least the cut segment first (upscale, then frame rate).
2. Pick the delivery rate: 24 film, 25 EU broadcast, 29.97/30 US and social, 50/60 high frame rate.
3. For slow motion: convert to 60 or 120, then time-remap in the editor or a Workflow Retime node.
4. For HDR delivery, convert frame rate first, then HDR (convert_video_to_hdr).
5. Optional alternative `mediakit-frame-interpolation` (if whoami lists it): up to 4x source rate, priced per minute by resolution, more expensive at 1080p+.

## Prompt structure that works
No prompt.

## Consistency
Does not change content. It can smear fast motion or produce warping on occlusions, as all interpolators do. Not researched in depth.

## Audio
No audio generation.

## Draft to final
Run only on final cut segments. Converting 24 to 60 fps makes AI motion look "video-smooth", which can read as more artificial; keep narrative shots at 24 unless the spec requires otherwise.

## Cost
- 0.5 cr/s of source (1 credit per 2 s), minimum 1 cr. 60 s = 30 cr. Same price at any resolution and target fps.
- fal: not available.

## Known failure modes
- HDR input rejected: convert after.
- Over 4K or 5 min rejected.
- Does not upscale: use upscale_video.

## Our notes
None yet. Our films are 24 fps; use only for client/timeline specs or slow motion.

## Sources
- Runway MCP get_model enhance-frame-rate and enhance_frame_rate schema, read 2026-12-17.
- [Changing a video's frame rate with Enhance Frame Rate, Runway Help](https://help.runwayml.com/hc/en-us/articles/55543686484499-Changing-a-video-s-frame-rate-with-Enhance-Frame-Rate), read 2026-12-17.
- [Runway changelog](https://runway.com/en/changelog), 2026-09-17 entry.

## Changelog
- 2026-12-17: created
