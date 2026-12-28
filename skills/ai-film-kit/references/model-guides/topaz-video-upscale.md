---
id: topaz-video-upscale
name: Topaz Video Upscale (Runway) + Topaz on fal (Precision / Generative / Creative)
maker: Topaz Labs
type: upscale
family: Topaz
where: "Runway: topaz-video-upscale (upscale_video default model) · fal: topaz/upscale/video/precision, topaz/upscale/video/generative, topaz/upscale/video/creative, topaz/interpolate/video"
cost_draft: "n/a (finishing tool). Cheapest 4K: 2 cr/s (Runway)"
cost_final: "2 cr/s to 4K (Runway) · fal Precision ~$0.05/s at 4K, Generative (Starlight) ~$0.26/s at 4K, Creative (Astra 2) billed by delivered resolution"
best_for: "Default 4K finish of a locked cut on Runway: cheap, keeps the source look, no knobs to get wrong"
avoid_for: "Clips 40 s or longer, footage with broken faces/hands (fix first), or when you need fps control or a softer/sharper dial (use fal Topaz or Bytedance)"
status: current
last_checked: 2026-12-17
---

# Topaz Video Upscale (Runway) and Topaz on fal

Runway's default video upscaler is Topaz: one click, output 4K, keeps the look of the source. fal exposes the full Topaz lineup with real controls (model choice, fps, grain, sharpness). In our pipeline this is the last step: upscale only the segments that survive the edit.

## At a glance
| | |
|---|---|
| Inputs | Video only. Runway: no prompt, no settings. fal Creative (Astra 2): optional prompt (max 1024 chars, input capped at 450 frames when a prompt is set) |
| Length | Runway: clip must be under 40 s. fal: no stated cap; Topaz bills per 10 s blocks |
| Resolution & aspect | Runway: fixed 4K output, keeps aspect. fal: upscale_factor 1 to 4 (non-integer factors billed at the next step: up to 1.2 = 1x, up to 2.4 = 2x, above = 4x). Astra 2 snaps to its own sizes, usually 4K |
| Prompt limit | Runway none. fal Creative 1024 chars |
| Audio | Passes through (not generated) |
| Speed | Not published for Runway. fal Topaz has too little data for latency stats |

## SOP: how to get a good, consistent result
1. Lock the cut first. Export each kept segment with 0.5 s handles on both sides (our rule). Upscale nothing that is not in the edit.
2. Fix structure before upscaling. Upscalers do not repair warped hands, melted faces or glossy skin; they make them sharper. Fix with an edit model (Aleph, Nano Banana keyframe) first.
3. Check fps of the source (ffprobe). Most of our clips are 24 fps. Keep every segment of a film at one fps.
4. Runway path (default): `upscale_video` with no model (= topaz-video-upscale), pass `video.durationSeconds`. Done. 10 s = 20 credits.
5. fal path when you need control:
   - Clean AI footage that should stay as is: `topaz/upscale/video/precision`, model `Proteus` or `Proteus Natural` (softer), upscale_factor 2 from 1080p (4 from 540p), leave `target_fps` unset so it keeps the source fps, add `grain` 0.01 to 0.03 to fight the plastic look.
   - Soft or glossy AI footage that needs realism: `topaz/upscale/video/generative` with `Starlight Precise 2.6` and `softness` 3 to 4, or `Starlight 2.7` with `sharpness` 1 to 2. Topaz says Precise 2.6 "adds realism to AI-generated video" and that full sharpness on skin/hair/fabric looks artificial.
   - Painted/stylized wides: `topaz/upscale/video/creative` (Astra 2) with `creativity` 0.1 to 0.3. Higher creativity changes faces and expressions.
   - Animation with flat colors: Precision `Gaia 2` (2x, cheapest at 4K).
6. Review the first upscaled shot at 100% on a face close-up before batching the rest. Log model and settings per shot.
7. Upscale before color grading.

## Prompt structure that works
Runway: no prompt. fal Astra 2 only: describe material, not content, e.g. `soft painted texture, visible paper grain, natural skin pores, no added sharpening, keep faces unchanged`. Leave it empty if the shot already looks right.

## Consistency
Upscaling is per clip, so the main risk is two neighbouring shots looking different. Use the same model and settings on every segment of a scene. Precision models are deterministic in look; Generative and Creative invent detail and can make a face differ slightly between shots, so keep creativity low on dialogue scenes.

## Audio
No audio generated. Source audio is carried through; still lay the final mix from the edit, not from upscaled files.

## Draft to final
Draft on any video model at 480p/720p, cut, then upscale only the final segments. Native 4K generation (39 to 44 cr/s on FLUX 3.1, 30 cr/s on LTX Fast) is far more expensive than generating at 720p/1080p and paying 2 cr/s to upscale.

## Cost
- Runway topaz-video-upscale: 2 cr/s of source, 4K out. 60 s of final film = 120 credits.
- fal Topaz Precision: $0.10 / $0.20 / $0.50 per 10 s at 720p / 1080p / 4K (about $0.01, $0.02, $0.05 per s, 30 fps basis). Gaia 2: $0.30 per 10 s at 4K.
- fal Topaz Generative (Starlight Precise 2.6, HQ, Mini, Sharp): about $0.12/s up to 1080p, $0.26/s at 4K at 30 fps; Starlight Fast 2 half that. 60 fps doubles.
- fal Topaz Creative (Astra 2): billed on the delivered resolution (usually 4K); exact rate not verified.
- fal topaz/interpolate/video: separate tool for 60 fps or slow motion (Apollo, Chronos, Aion).

## Known failure modes
- Plastic, waxy skin and halos on AI footage when sharpening is high: use Proteus Natural, add grain, or Starlight with sharpness 1 to 2.
- Faces or expressions change with Generative/Creative at higher creativity: drop creativity, or use Precision on close-ups.
- Runway rejects clips of 40 s or more: split at a cut.
- Runway has no fps or sharpness control: if the output looks oversharpened, redo on fal Precision instead of re-running Runway.
- fal `target_fps` different from source turns on interpolation (soap-opera motion): leave it unset.
- Upscaling makes AI tells (gibberish signs, extra fingers) more visible, not less.

## Our notes
- Runway topaz-video-upscale is 2 cr/s; fal Topaz Proteus ~$0.052/s at 4K. On one montage film we drafted at 720p on Kling 4 Flash and upscaled only the final cut to 4K.
- Upscale only cut segments plus 0.5 s handles.
- To avoid a glossy AI look, prefer the softer settings (Proteus Natural, Starlight low sharpness, a touch of grain) over maximum detail.

## Sources
- Runway `get_model` topaz-video-upscale and `upscale_video` tool description (provider tool), read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for topaz/upscale/video/* (provider tool), read 2026-12-17.
- [fal Topaz Precision model page](https://fal.ai/models/topaz/upscale/video/precision), pricing table, read 2026-12-17.
- [fal Topaz Generative model page](https://fal.ai/models/topaz/upscale/video/generative), pricing examples, read 2026-12-17.
- [Topaz for Web: Video docs](https://docs.topazlabs.com/cloud-apps/topaz-for-web-video), model guidance for AI video, Astra 2, Starlight Precise 2.6 sharpness, read 2026-12-17.
- [HackerNoon: How to upscale AI-generated video without making the artifacts worse](https://hackernoon.com/how-to-upscale-ai-generated-video-without-making-the-artifacts-worse), 2026-08-28.
- [fal blog: Comparing the best AI upscalers](https://blog.fal.ai/comparing-the-best-ai-upscalers-for-video-and-images/), 2025-11-11.

## Changelog
- 2026-12-17: created
