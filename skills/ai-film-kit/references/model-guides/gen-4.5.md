---
id: gen-4.5
name: Gen-4.5
maker: Runway
type: video
family: Runway Gen
where: "Runway: gen-4.5 · fal: none"
cost_draft: "12 cr/s, 24 cr minimum (2 s), 720p only (Runway)"
cost_final: "12 cr/s at 720p (Runway), +5 cr/s ProRes/PNG, +20 cr/s 10-bit/HDR; upscale separately"
best_for: "Short (2-10 s) image-to-video shots with precise camera and subject motion from a locked start frame"
avoid_for: "Long takes, multi-character dialogue with sync, shots needing reference images or an end frame, anything over 10 s"
status: current
last_checked: 2026-12-17
---

# Gen-4.5

Runway's own flagship text/image-to-video model (launched Dec 2025, image-to-video added Jan 2026). In our pipeline it is a 2-10 s single-shot animator: lock the look in a still, then let Gen-4.5 move it. It is not a reference-driven or long-take model on the MCP.

## At a glance
| | |
|---|---|
| Inputs | text, start frame (image). No end frame, no reference images, no reference video via MCP (get_model, 2026-12-17) |
| Length | 2 to 10 s (any integer in range per get_model; help center says 2-10 s) |
| Resolution & aspect | 720p class: 16:9 1280x720, 9:16 720x1280, 1:1 960x960, 4:3 1104x832, 3:4 832x1104, 21:9 1584x672. Text-to-video is 16:9 only. Image-to-video follows the start frame's ratio by default; a different ratio crops it. 24 or 25 fps |
| Prompt limit | 3,500 characters on the MCP. Runway warns long multi-paragraph prompts give unnatural results |
| Audio | Runway announced native audio and dialogue for Gen-4.5 (TechCrunch, 2025-12-11), but the MCP exposes no generateAudio setting and the help page does not mention audio. Treat as silent on the MCP until a test proves otherwise |
| Speed | Not measured by us; typically one to a few minutes for 10 s |

## SOP: how to get a good, consistent result
1. Make the start frame first (Nano Banana 3, Seedream 5.5 or Gen-4 image with @refs). The frame carries all look, wardrobe, lighting and composition. Gen-4.5 cannot see a reference sheet, so everything about appearance must already be in that frame.
2. Export the frame at the delivery ratio (16:9 = 1920x1080). Do not rely on the crop.
3. Clean the frame: remove motion blur, flying dust or mid-action poses that contradict the motion you want (Runway prompt guide). Fix blurry hands and faces now; they get worse in video.
4. Write a motion-only prompt (skeleton below). Do not re-describe what is visible.
5. Draft at 5 s (60 cr) to check motion and camera. Only then render 8-10 s for the keeper. There is no cheaper draft tier, so the draft saving comes from duration only.
6. For the next shot in a sequence, use the last frame of the approved take as the next start frame.
7. Upscale only the cut segment (Topaz, 2 cr/s) and, if needed, convert frame rate (enhance-frame-rate, 0.5 cr/s).

## Prompt structure that works
Runway's official templates (Runway Academy prompt guide):
- Text-to-video: `[Camera] shot of [subject] [action] in [environment]. [Supporting descriptions: lighting, style, atmosphere]`
- Image-to-video: `The camera [motion] as the subject [action]. [Additional descriptions]`

What helps:
- Positive phrasing only. Runway says to describe what you want, not what you don't want; there is no negative prompt field.
- Named camera moves with a pace word: "slow push in", "locked-off camera", "handheld, natural camera shake", "whip pan", "crash zoom", "sweeping horizontal arc". A move without a pace word comes out average (Runware guide).
- Say what holds still: "the camera holds completely still", "continuous, seamless shot" (stops unwanted cuts).
- Generic nouns to isolate elements in image-to-video: "the subject", "the woman on the left".
- Timestamps for sequenced beats: `[00:01] she sets the cup down. [00:04] she looks up at the door.` Gen-4.5 is good at ordered multi-step instructions; use 8-10 s for them.
- Atmospheric motion is a cheap way to add life: rain, steam, flicker, mist, curtains moving.

What it ignores or breaks on: conceptual language ("a feeling of loss"), motion needing body parts outside the frame, things the frame cannot show (a bird past a windowless room), and physics that contradicts the image. These produce a near-static loop or get ignored.

```
Locked-off camera, continuous seamless shot. The subject slowly lifts the
teacup, pauses, and looks toward the window on the right. Steam rises
gently from the cup. Soft late-afternoon light, no change in framing.
```

## Consistency
- The start frame is the only identity anchor on the MCP. No @tags, no reference images, no seed parameter exposed.
- Faces hold well on short, low-motion shots. They drift on big head turns, fast motion and push-ins.
- Wardrobe and props drift when the camera reveals unseen space. Keep the camera tight or locked for dialogue and character shots.
- For a sequence, chain takes in order (take N+1 starts from take N's last frame), or regenerate each start frame from the same reference sheet with an image model.
- If a take is right except for one detail (wrong shirt colour, extra object), fix it with Aleph 2.0 instead of rerolling.

## Audio
On the MCP, plan for no audio. Add ambience, foley and speech with Runway's audio tools (generate_sound_effect, generate_speech, add_audio_to_video) or in the edit. If a web-app run returns audio, apply our general rule: ambience + foley + scripted English in quotes, no music unless wanted.

## Draft to final
There is one resolution tier (720p). Draft short (5 s) on the same model, then render the final length; the same prompt and start frame carry over. Final path: upscale_video (topaz-video-upscale to 4K, clip under 40 s), then enhance_frame_rate if the timeline is not 24 fps. ProRes/PNG export adds 5 cr/s and needs Max or Enterprise.

## Cost
- Runway: 12 cr/s, minimum 24 cr. 5 s = 60 cr, 10 s = 120 cr.
- Add-ons: ProRes or PNG sequence +5 cr/s; 10-bit/HDR +20 cr/s (up to 4 MP) or +40 cr/s (above 4 MP).
- fal: not available.

## Known failure modes
- Unwanted cuts or angle changes: add "continuous, seamless shot" and a locked or named camera move.
- Near-static output: the prompt asked for motion the frame cannot support. Reframe the start frame or simplify the action.
- Motion fighting the frame (blurred subject asked to stand still): clean the start frame.
- Text-to-video in a non-16:9 ratio is rejected: generate a start frame first.
- Face goes glossy on push-ins: ask for "no zoom, keep this framing".
- Long prompts get muddy: cut to subject motion, camera, one atmosphere line.

## Our notes
No Runway-model film tests yet. General lessons that apply here:
- Run a 2-3 model shootout on the same start frame at draft cost before committing. One film lost ~650 credits to a model that kept cutting despite "no cuts".
- Generate takes in sequence from the previous take's last frame, or joins mismatch.
- "Keep this framing, no zoom" stops push-ins that make faces glossy.
- A moving camera makes the model invent unseen space; spell out outfits and "exactly two people" on two-shots.
- Upscale only cut segments + 0.5 s handles.

## Sources
- Runway MCP get_model gen-4.5, read 2026-12-17 (ground truth for limits and prices).
- [Creating with Gen-4.5, Runway Help](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5), read 2026-12-17 (screenshots dated Mar 2026).
- [Runway Academy prompt guide](https://academy.runwayml.com/prompt-guide), read 2026-12-17.
- [Runway changelog](https://runway.com/en/changelog), read 2026-12-17.
- [TechCrunch: Runway adds native audio to Gen-4.5](https://techcrunch.com/2025/12/11/runway-releases-its-first-world-model-adds-native-audio-to-latest-video-model), 2025-12-11.
- [Runware: Gen-4.5 directing motion guide](https://runware.ai/docs/models/runway-gen-4-5/guides/directing-motion), read 2026-12-17.

## Changelog
- 2026-12-17: created
