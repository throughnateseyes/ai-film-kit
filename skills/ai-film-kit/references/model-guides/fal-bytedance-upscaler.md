---
id: fal-bytedance-upscaler
name: ByteDance Video Upscaler (+ SeedVR2, FLUX Video Upscale, AI MediaKit Enhance)
maker: ByteDance (SeedVR2, MediaKit also ByteDance; FLUX Video Upscale by Black Forest Labs)
type: upscale
family: ByteDance upscalers
where: "fal: fal-ai/bytedance-upscaler/upscale/video · fal: fal-ai/seedvr/upscale/video · Runway: mediakit-enhance, mediakit-enhance-fast, flux-video-upscale · fal: blackforestlabs/flux-video-upscale. ByteDance Upscaler itself is not on Runway"
cost_draft: "n/a (finishing tool). Cheapest 4K: $0.0288/s (fal Bytedance standard, up to 30 fps)"
cost_final: "$0.0288/s at 4K standard, $0.288/s Pro (fal) · MediaKit Enhance ~2.8 cr/s at 4K (Runway) · FLUX Video Upscale ~29 cr/s precise / ~41 cr/s creative at 4K (Runway)"
best_for: "Cheapest controllable 4K finish of AI footage, with an AI-content preset, mild-fidelity mode and explicit fps"
avoid_for: "Leaving target_fps at its default 30 on 24 fps footage; Pro tier for web delivery (10x price for little visible gain on AI clips)"
status: current
last_checked: 2026-12-17
---

# ByteDance Video Upscaler (fal) and its alternatives

ByteDance's video upscaler on fal is our cheapest 4K finishing option with real controls: an `aigc` preset for AI-generated footage, a `fidelity` dial that keeps the source texture, and a `target_fps` you must set to 24. This file also covers the three upscalers we compare it against: SeedVR2 (fal), AI MediaKit Enhance (Runway, also ByteDance) and FLUX Video Upscale (Runway and fal).

## At a glance
| | |
|---|---|
| Inputs | Video only (mp4, mov, webm, m4v, gif). No prompt (FLUX Video Upscale takes an optional prompt) |
| Length | Bytedance: no stated cap. SeedVR2: none stated. MediaKit: up to 300 s. FLUX Video Upscale: up to 20 s and 50 MB |
| Resolution & aspect | Bytedance: target_resolution 1080p/2k/4k/6k/8k, or scale_ratio 1.1 to 10 (scale_ratio errors above 4K pixel count). Keeps aspect. MediaKit: source up to 1440 short / 2560 long side, output set by short side 240p to 8K. FLUX: factor 1.5 to 3, max 14.4 MP per frame, source up to 2560x1440 |
| Prompt limit | Only FLUX Video Upscale (4000 chars on Runway) |
| Audio | Passes through |
| Speed | Bytedance on fal: p50 about 2.3 min, p90 about 4.9 min per job (fal stats, week of 2026-12-07). SeedVR2: p50 about 3.1 min, p90 about 13 min |

## SOP: how to get a good, consistent result
1. Lock the cut. Export each kept segment with 0.5 s handles. Fix broken faces/hands before upscaling.
2. Upload the segment to fal and run `fal-ai/bytedance-upscaler/upscale/video` with:
   - `target_resolution`: `4k` (or `2k` for web-only delivery, half the price)
   - `target_fps`: `24` (default is 30: it would retime 24 fps footage and the clips stop matching the edit timeline)
   - `enhancement_preset`: `aigc` for generated footage (`general` as a fallback test)
   - `fidelity`: `high` (mild enhancement, keeps texture close to the source; `medium` sharpens more and looks more processed)
   - `enhancement_tier`: `standard`. Only try `pro` for a hero shot on a big screen; it is 10x the price.
3. Check the first result at 100% on a face. Reject plastic skin or over-detailed eyes; if it happens, switch preset to `general` or try SeedVR2 or Topaz Proteus Natural on the same shot.
4. Run the rest of the scene with identical settings so shots match.
5. Conform in the edit, then grade.

Which alternative when:
- **SeedVR2** (`fal-ai/seedvr/upscale/video`): diffusion upscaler with good temporal consistency; fal's own test called its texture the most "measured" and authentic. Use `upscale_mode: target`, `target_resolution: 2160p`, `noise_scale` around 0.1 (default), `output_format` ProRes 4444 if grading heavily. Expensive at 4K (billed per megapixel of every frame).
- **AI MediaKit Enhance** (Runway `upscale_video` with `model: mediakit-enhance`, `resolution: 4k`): restoration plus sharpening that keeps the source look, long clips (300 s), cheap. Source must be at most 1440 px on the short side. `mediakit-enhance-fast` is half price. Not on every workspace: check `whoami`.
- **FLUX Video Upscale** (Runway `flux-video-upscale`, fal `blackforestlabs/flux-video-upscale`): set `creativity: precise` for a faithful upscale; `creative` (the default!) regenerates fine detail and costs more. Good when you need an exact factor or want to steer detail with a prompt. Most expensive Runway option.

## Prompt structure that works
Only FLUX Video Upscale takes a prompt. Name what to keep, not what to add: `keep soft painted texture and paper grain, keep faces unchanged, no extra sharpening`.

## Consistency
All of these work per clip. Same model, preset and fidelity on every segment of a scene. Diffusion upscalers (SeedVR2, FLUX creative, Bytedance Pro) can drift fine detail between neighbouring shots; Bytedance standard with fidelity high is the most predictable.

## Audio
No audio generated; source audio is kept. Bytedance Pro adds codec options (10/12-bit, ProRes) but no audio change.

## Draft to final
Generate and edit at 720p or 1080p; upscale only the final segments. Native 4K generation costs far more per second than generating at 1080p and paying $0.03/s here.

## Cost
Per second of output at 4K, up to 30 fps:
- Bytedance standard / fast: $0.0288 (1080p $0.0072, 2K $0.0144). Pro: $0.288. Above 30 fps doubles. 24 fps bills at the 30 fps rate.
- SeedVR2: $0.001 per megapixel per frame. 3840x2160 at 24 fps is about 199 MP/s = about $0.20/s (1080p about $0.05/s).
- MediaKit Enhance (Runway): about 21 cr per minute at 720p/30 fps, x8 for 4K = about 168 cr/min (2.8 cr/s); x2 above 30 fps. Fast: about 1.4 cr/s at 4K.
- FLUX Video Upscale (Runway): 3.5 cr (precise) or 5 cr (creative) per output megapixel per second. 1080p to 4K (2x) is about 29 cr/s precise, 41 cr/s creative. fal lists $0.045 per second (basis not stated: run estimate_cost before a big batch).
- For comparison: Runway Topaz 2 cr/s to 4K; fal Topaz Proteus about $0.05/s at 4K.

## Known failure modes
- Default `target_fps` 30 on 24 fps footage: retimed clip, judder, mismatch with the timeline. Always set 24.
- Waxy or over-detailed faces: use `fidelity: high`, preset `aigc` or `general`; never `pro` to "fix" it.
- `scale_ratio` that pushes past 3840x2160 pixels errors out: use target_resolution instead.
- 10/12-bit or ProRes output requires `pro` tier (10x cost). Use SeedVR2 ProRes 4444 if you need an intermediate codec cheaply.
- FLUX Video Upscale defaults to `creative`, which invents detail and costs more: set `precise` explicitly.
- MediaKit rejects sources above 1440 px on the short side: feed it 1080p, not 1440p+.
- Long queue times on SeedVR2 (p90 about 13 min): do not resubmit, wait.

## Our notes
- fal Bytedance upscaler ~$0.029/s at 4K with target_fps 24 is our cheapest controllable 4K path; Topaz Proteus on fal is ~$0.052/s; Runway Topaz is 2 cr/s.
- Upscale only cut segments plus 0.5 s handles.
- To avoid glossy AI texture, favour fidelity high and the mildest settings over maximum sharpness.

## Sources
- fal `get_model_schema` and `get_pricing` for fal-ai/bytedance-upscaler/upscale/video, fal-ai/seedvr/upscale/video, blackforestlabs/flux-video-upscale (provider tool), read 2026-12-17.
- Runway `get_model` (flux-video-upscale, mediakit-enhance) and `upscale_video` tool description with MediaKit and FLUX pricing (provider tool), read 2026-12-17.
- [fal ByteDance Upscaler model page](https://fal.ai/models/fal-ai/bytedance-upscaler/upscale/video), pricing by resolution and fps, read 2026-12-17.
- [fal SeedVR2 model page](https://fal.ai/models/fal-ai/seedvr/upscale/video), per-megapixel pricing, read 2026-12-17.
- [AIReiter: ByteDance video upscaler API comparison](https://aireiter.com/blog/bytedance-video-upscaler-api-comparison), 2026-09-20.
- [fal blog: Comparing the best AI upscalers](https://blog.fal.ai/comparing-the-best-ai-upscalers-for-video-and-images/), 2025-11-11.

## Changelog
- 2026-12-17: created
