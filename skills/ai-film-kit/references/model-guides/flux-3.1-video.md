---
id: flux-3.1-video
name: FLUX 3.1 Video (+ FLUX 3 Video, FLUX Video Edit)
maker: Black Forest Labs
type: video
family: FLUX
where: "Runway: flux-3.1-video, flux-3-video, flux-video-edit (edit_video) · fal: blackforestlabs/flux-3.1/text-to-video, /image-to-video, /reference-to-video, /fast/* ; blackforestlabs/flux-3/* (draft, keyframes, first-last-frame, extend-video, edit-video)"
cost_draft: "10 cr/s at 720p, fast mode (Runway, 50 cr minimum)"
cost_final: "12-13 cr/s at 720p quality, 22-23 cr/s at 1080p (Runway) · $0.06/s quality, $0.065/s with references (fal)"
best_for: "Reference-to-video with up to 8 mixed image/video/audio refs, 5-20 s takes with audio; FLUX 3 for extending clips; FLUX Video Edit for cheap prompt edits"
avoid_for: "Paying for 1080p/2K/4K tiers: they are 720p plus an upscaler; combining a start frame with references"
status: current
last_checked: 2026-12-17
---

# FLUX 3.1 Video

Black Forest Labs' December 2026 video model with sound, strongest at reference-to-video (up to 8 refs of mixed type). FLUX 3 Video (older) is still on Runway for its extend mode, and FLUX Video Edit is a cheap one-call prompt editor.

## At a glance
| | |
|---|---|
| Inputs | 3.1: text, start frame OR references (up to 8 images, 8 videos, 8 audio; fal caps all refs at 8 total). FLUX 3: text, start frame, video to extend (up to 15 s). Edit: video + prompt (0.71 to 15 s source) |
| Length | 5 to 20 s, or auto duration |
| Resolution & aspect | 720p to 4K; auto, 21:9, 2:1, 16:9, 4:3, 1:1, 3:4, 9:16, 9:21. fal says 1080p, 1440p, 2160p are generated at 720p and finished by the upscaler |
| Prompt limit | 3.1: 5000 chars. FLUX 3: 3500 |
| Audio | 3.1 always on. FLUX 3 optional. Edit keeps the source audio |
| Speed | Not researched in depth (BFL claims 3.1 is 2.4x faster than 3) |

## SOP: how to get a good, consistent result
1. Render at 720p only; upscale the cut segments with Topaz or Bytedance yourself (the higher tiers are the same 720p plus an upscaler at 2-3x the price).
2. Draft in `fast` mode, final in `quality`.
3. Refer to inputs as "image 1", "video 1", "audio 1" and give each a job.
4. To lengthen a take, use flux-3-video with referenceVideoMode "extend".
5. For a small fix in a finished clip (prop colour, sign), try flux-video-edit at 3 cr/s before Aleph (28 cr/s).

## Prompt structure that works
Not researched in depth. Use: reference roles, subject, action beats, camera, sound, constraints.

## Consistency
Up to 8 references of mixed type is the main consistency tool. Not tested by us.

## Audio
3.1 always on: write ambience + foley + English lines, "no music".

## Draft to final
fast 720p draft, quality 720p final, external upscale.

## Cost
Runway flux-3.1-video (cr/s, 50 cr minimum): fast 10 / 20 / 26 / 39 (720p / 1080p / 2K / 4K), +1 with references; quality 12 / 22 / 28 / 41, +1 with references. flux-3-video: 17 / 29 / 28 / 41, 85 cr minimum. flux-video-edit: 3 cr/s, 3 cr minimum. fal: 3.1 quality $0.06/s, fast $0.05/s, reference $0.065/s, fast reference $0.055/s; flux-3 edit-video $0.03/s.

## Known failure modes
- Start frame and references cannot be combined: choose one mode.
- High minimums (50 cr for 3.1, 85 for FLUX 3): short test clips are not cheap.
- Native 4K is an upscale, not real 4K detail.

## Our notes
None yet. General rules apply: shootout at draft tier, spell out outfits, "no music" unless wanted.

## Sources
- Runway `get_model` flux-3.1-video, flux-3-video, flux-video-edit and `edit_video`/`generate_video` tool notes; fal `get_model_schema` and `get_pricing` (provider tools), read 2026-12-17.
- [BFL blog: FLUX 3.1 Video](https://bfl.ai/blog/flux-3-1-video) (search result only, page not read: fetch budget ran out), 2026-12.

## Changelog
- 2026-12-17: created
