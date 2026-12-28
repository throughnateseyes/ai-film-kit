---
id: kling-o3-pro
name: Kling 3.0 Omni (O3) Pro (covers O3 Standard and O3 4K)
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-o3-pro, kling-o3-standard, kling-o3-4k · fal: fal-ai/kling-video/o3/{pro,standard,4k}/{text-to-video,image-to-video,reference-to-video,video-to-video/edit,video-to-video/reference}"
cost_draft: "13 cr/s at 720p, kling-o3-standard (Runway) · $0.14/s (fal list)"
cost_final: "17 cr/s Pro, 43 cr/s 4K (Runway) · $0.14/s Pro, $0.42/s 4K (fal)"
best_for: Short (3-15 s) reference-driven shots with elements, a reference video for camera/motion, or voice-bound characters; video edits.
avoid_for: Long timed shot lists (2,500-character prompt, 15 s max); for most reference work kling-4 now does more for similar money.
status: current
last_checked: 2026-12-17
---

# Kling 3.0 Omni (O3)

The reference-driven branch of Kling 3.0 (Feb 2026). One file for three Runway tiers: Standard (720p), Pro (1080p) and 4K (native 4K; no reference video and no edit).

## At a glance
| | |
|---|---|
| Inputs | text / start frame / end frame / reference images / reference video / edit (Pro, Standard). 4K: no reference video, no edit. fal: elements (@Element1) and images (@Image1), max 7 total, max 4 when a video is used; reference video 3-10 s. |
| Length | 3 to 15 s. Multi-shot via fal `multi_prompt` or `shot_type: intelligent`. |
| Resolution & aspect | Standard 720p, Pro 1080p, 4K. 16:9, 9:16, 1:1. |
| Prompt limit | 2,500 characters. |
| Audio | Optional (fal default off). Kling: video input with native audio not supported yet. Element voice binding on Kling's site. |
| Speed | Not measured. |

## SOP: how to get a good, consistent result
1. Build an element per recurring character (frontal + angle views) and @tag it in the prompt.
2. Label shots "Shot 1 (3s):" or "[00:00 - 00:02]" and add an "Audio:" line.
3. Draft on Standard, final on Pro; 4K only for delivery plates.

## Prompt structure that works
Asset roles (@Element1 is ...) > shots with durations > Audio line. Keep under 2,500 characters. Not researched in depth.

## Consistency
Elements and bound voices are the strength. With a reference video, only 4 images/elements fit. Not researched in depth.

## Audio
Optional; turn it off when a reference video is attached (unsupported together). Not researched in depth.

## Draft to final
Standard (720p) to Pro (1080p) is a new generation, not a conversion.

## Cost
Runway: Standard 13 cr/s (min 39), Pro 17 cr/s (min 51), 4K 43 cr/s (min 129); edit same rate as generate; audio adds nothing per Runway's tool. fal: $0.14/s for Pro and Standard (the list rate the tool returns for both), 4K $0.42/s.

## Known failure modes
Not researched in depth. Short prompt limit truncates long shot lists.

## Our notes
None yet.

## Sources
- Runway `get_model` kling-o3-pro, kling-o3-standard, kling-o3-4k; fal `get_model_schema` / `get_pricing` (provider tools), read 2026-12-17.
- [Kling VIDEO 3.0 Omni User Guide](https://kling.ai/quickstart/klingai-video-3-omni-model-user-guide), 2026-02-06, read 2026-12-17.
- [Kling VIDEO 3.0 vs Omni (Kling blog)](https://kling.ai/blog/kling-v3-vs-o3-comparison-guide), 2026-07-03, read 2026-12-17.

## Changelog
- 2026-12-17: created
