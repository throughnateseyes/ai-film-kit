---
id: runway-platform
name: Runway platform features for consistency
maker: Runway
type: platform
family: Runway
where: "Runway MCP tools: create_character, list_characters, generate_image (referenceImages + @tags), generate_video, generate_multishot_video, edit_video, expand_video, swap_character, upscale_video, enhance_frame_rate, stitch_videos, list/get/create/run_workflow · fal: none"
cost_draft: "Characters free; Gen-4 Image Turbo refs 2 cr; multishot price not verified"
cost_final: "Topaz upscale 2 cr/s; expand 28 cr/s; Aleph 28 cr/s"
best_for: "Knowing which Runway tool actually carries identity, look and continuity across shots, and what each costs"
avoid_for: "Assuming 'Characters' gives consistent faces in generate_video (it only feeds talking-head video)"
status: current
last_checked: 2026-12-17
---

# Runway platform features for consistency

How Runway's consistency features map to MCP tools, and which ones actually help a multi-shot short film. The short version: on Runway, identity is carried by reference images in image models and by start frames in video models. "Characters" is a talking-avatar feature, not a casting system.

## At a glance
| Feature | MCP tool | What it carries | Cost |
|---|---|---|---|
| Characters | create_character, list_characters, generate_talking_video | Face + one of 30 preset voices + name, for talking-head avatars | Free to create |
| References / @tags | generate_image `referenceImages[{url or taskId, tag}]`, then `@tag` in promptText | Identity, set, prop, style into a still | Model price (Gen-4 Turbo 2 cr, Gen-4 5-8 cr, Nano Banana 3 4+ cr) |
| Video references | generate_video `referenceImages` / `referenceVideos` / `referenceAudio` on models that list them in get_model (not gen-4.5) | Identity or motion into video | Model price |
| Multishot | generate_multishot_video | 3-5 cuts, 5/10/15 s, optional first-scene image; runs Kling 3.0 | Not verified (estimate_cost first) |
| Edit a take | edit_video (Aleph 2.0) | Changes one thing, keeps motion and framing | 28 cr/s, 56 min |
| Swap a person | swap_character (Seedance 2.5 / Flash) | Replace characters in an existing clip from ordered ref images | Seedance v2v rates |
| Expand / reframe | expand_video (Aleph 2.0) | Outpaints to a new ratio, source pixels unchanged | 28 cr/s, 56 min |
| Upscale | upscale_video (topaz-video-upscale default; flux-video-upscale, mediakit if enabled) | Resolution only | Topaz 2 cr/s (our finding) |
| Frame rate | enhance_frame_rate | fps only | 0.5 cr/s |
| Join clips | stitch_videos | Concatenation | See tool |
| Workflows | list_workflows, get_workflow, create_workflow, validate_workflow_graph, run_workflow, get_workflow_docs | A saved node graph repeating the same steps and refs | Sum of nodes |

## SOP: how to get a good, consistent result
1. Lock anchors as stills: one clean reference per character (front or 3/4, even light, 1024 px+), one per set, one @look style frame. Upload once with init_upload, then reuse the asset URL or taskId in every call; never re-upload.
2. Make every shot's start frame with an image model that takes refs (Nano Banana 3 up to 14, Gen-4 up to 10 on MCP, Seedream 5.5 up to 10), tagging refs and naming them in the prompt.
3. Animate with a video model. Gen-4.5 takes a start frame only. For refs inside the video model itself, check get_model for `referenceImages` (e.g. HappyWan, Seedance) before choosing.
4. Fix continuity errors with edit_video (Aleph) rather than rerolling when the take is otherwise good; replace a wrong actor with swap_character.
5. Need vertical or 21:9 from a 16:9 master: expand_video, not a crop, if new picture is wanted.
6. Finish: stitch or edit, then upscale_video on the cut segments, then enhance_frame_rate if the spec needs it.
7. Once the pipeline is stable, save it as a Workflow so each shot runs with the same references and settings.

## Prompt structure that works
- @tags: `referenceImages: [{taskId: "...", tag: "mira"}, {url: "...", tag: "diner"}]` and `"@mira sits at the counter in @diner, low angle, overcast window light"`. Some models ignore tags (muse-image, fibo): there, refer by order ("image 1").
- Video refs: say what each clip is for, in order ("the woman from image 1 performs the choreography from video 1").
- Multishot custom mode: 3-5 shots, each prompt up to 512 characters; total duration split evenly. Auto mode: one story prompt up to 2,500 characters and the tool plans shots.
- expand_video: omit promptText to continue the scene; add it only to say what fills the new space.
- No negative prompt fields anywhere; describe what you want.

## Consistency
- Characters (create_character): saves face + voice + name and returns a characterId that only generate_talking_video uses (Runway Characters launched Mar 2026 as conversational avatars). It does not feed generate_image or generate_video. For film casting, keep your own reference sheets.
- References: the web app saves tagged references across sessions; the MCP does not store tags, so pass refs and tags on every call. Use taskId for Runway-made images.
- Multishot: one call gives cuts with shared look, but only the first scene can be anchored by an image, and you cannot choose the model (always Kling 3.0) or pass character refs. Good for a quick sequence test; weaker than per-shot start frames for a locked cast.
- Brand Kits (list_brand_kits, get_brand_kit) can supply reference assets to agents (Sep 2026), useful as a store for a film's look anchors.
- Upscale and frame-rate tools do not change content, so run them last.

## Audio
Characters carry a preset voice for talking videos. Multishot generates sound by default (`sound: true`); set false if you will build the track. Separate audio tools: generate_speech, generate_sound_effect, generate_music, add_audio_to_video, separate_audio.

## Draft to final
Draft composition with Gen-4 Image Turbo (2 cr) or Nano Banana 3 1K; draft motion at short durations; final upscale only on the cut segments plus 0.5 s handles. Multishot: 720p (Kling 3.0 Standard) to draft, 1080p (Pro) for final.

## Cost
- create_character: free.
- upscale_video: topaz-video-upscale ~2 cr/s (our finding), clips under 40 s; flux-video-upscale 3.5 (precise) or 5 (creative) cr per output megapixel per second; mediakit-enhance ~21 cr/min at 720p, doubling per resolution step.
- expand_video and edit_video (aleph-2): 28 cr/s, 56 min. flux-video-edit 3 cr/s (if enabled).
- enhance_frame_rate: 0.5 cr/s.
- generate_multishot_video: not verified; run estimate_cost before use.
- Workflows: sum of the nodes they run.
- Re-running an identical request within 10 minutes returns the earlier task unless confirmRepeat is set: a free guard against double spending.

## Known failure modes
- Expecting create_character to make generate_video keep a face: it does not.
- Multishot cannot carry more than one anchor image; later shots drift from the cast.
- upscale_video default rejects clips 40 s or longer: cut first.
- edit_video/expand_video reject sources over 10 cuts or unusual ratios; over 30 s or 30 fps is trimmed or downsampled.
- generate_video outputs cannot be passed as referenceVideo to generate_video directly; re-upload via init_upload (edit_video, expand_video and upscale_video accept a taskId).
- Signed URLs break if retyped; copy verbatim or use taskId.

## Our notes
- Upscale: Runway topaz-video-upscale 2 cr/s; upscale only cut segments + 0.5 s handles.
- Pass the character sheet on every call that shows a person; edits keep the old style, so regenerate from an @look anchor to restyle.
- Run a 2-3 model shootout on the same start frame at draft tier, then stay with one model.

## Sources
- Runway MCP tool schemas (create_character, generate_image, generate_video, generate_multishot_video, edit_video, expand_video, swap_character, upscale_video, enhance_frame_rate), read 2026-12-17.
- [Runway changelog](https://runway.com/en/changelog), read 2026-12-17 (Characters 2026-03-09, Aleph on MCP 2026-07-14, workflows via MCP 2026-08-20, Brand Kit refs 2026-09-22).
- [Gen-4 Image References Guide, Runway Help](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide), read 2026-12-17.
- [Runway: How to use character references in AI](https://runway.com/articles/ai-character-references-tips), 2025-12-19.
- [Creating with Edit Studio, Runway Help](https://help.runwayml.com/hc/en-us/articles/51683104370451-Creating-with-Edit-Studio), read 2026-12-17.

## Changelog
- 2026-12-17: created
