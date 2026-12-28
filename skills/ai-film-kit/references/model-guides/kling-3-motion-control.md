---
id: kling-3-motion-control
name: Kling 3.0 Motion Control
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-3-motion-control · fal: fal-ai/kling-video/v3/pro/motion-control, fal-ai/kling-video/v3/standard/motion-control"
cost_draft: "$0.126/s Standard (fal) · Runway 85 cr per video (minimum 39 cr, as Runway's tool reports it)"
cost_final: "$0.168/s Pro (fal) · Runway 85 cr per video"
best_for: Transferring a filmed performance (acting, dance, gesture) from a reference video onto a character image.
avoid_for: Multi-person performances, reference clips with cuts or camera moves, non-humanoid characters.
status: current
last_checked: 2026-12-17
---

# Kling 3.0 Motion Control

Motion transfer: one character image plus one performance video gives a clip of that character doing that performance. Useful when we can act a beat ourselves.

## At a glance
| | |
|---|---|
| Inputs | character image (start frame) + performance video, optional prompt (camera, background, details). fal: one facial element for identity, only with orientation "video". |
| Length | Follows the reference video: 3 to 10 s with orientation "image", up to 30 s with "video". |
| Resolution & aspect | 720p or 1080p; 16:9, 9:16, 1:1. |
| Prompt limit | 2,500 characters. |
| Audio | Optional: keep the performance video's original sound (fal default on); off gives a silent clip. |
| Speed | Not measured. |

## SOP: how to get a good, consistent result
1. Film one person, full or upper body, head visible, one continuous shot, steady camera, moderate speed.
2. Match the character image's framing to the video (no full-body motion on a half-body image).
3. Orientation "image" for camera-following shots up to 10 s; "video" for complex motion up to 30 s.

## Prompt structure that works
Short: camera, background and anything not in the image or video. Not researched in depth.

## Consistency
Orientation "image" keeps the face steadiest (Kling). On fal, add a facial element (orientation "video" only).

## Audio
Keep the original sound or nothing; it does not generate new audio in Runway's version.

## Draft to final
Draft at 720p, final at 1080p (new generation). Not researched in depth.

## Cost
Runway: 85 cr per video, minimum 39 cr (tool output; per-second breakdown not shown). fal: Pro $0.168/s, Standard $0.126/s.

## Known failure modes
- Cuts or camera moves in the reference get truncated.
- With 2+ people, only the largest-framed person's motion is used.
- Stylized or non-humanoid bodies may fail.
- Switching orientation with mismatched inputs changes the result noticeably.

## Our notes
None yet.

## Sources
- Runway `get_model` kling-3-motion-control; fal `get_model_schema` / `get_pricing` (provider tools), read 2026-12-17.
- [Runway Help: Creating with Kling 3.0 Motion Control](https://help.runwayml.com/hc/en-us/articles/50280558448147-Creating-with-Kling-3-0-Motion-Control), undated, read 2026-12-17.
- [Kling blog: AI video drift and consistency](https://kling.ai/blog/fix-ai-video-drift-consistency-guide), 2026-07-03, read 2026-12-17.

## Changelog
- 2026-12-17: created
