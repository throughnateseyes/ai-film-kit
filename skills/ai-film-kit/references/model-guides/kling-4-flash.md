---
id: kling-4-flash
name: Kling 4.0 Flash
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-4-flash · fal: kling/v4/flash/text-to-video, kling/v4/flash/image-to-video, kling/v4/flash/reference-to-video, kling/v4/flash/video-to-video"
cost_draft: "9.4 cr/s at 720p (Runway) · $0.094/s (fal)"
cost_final: "same tier only (720p); finish on kling-4 23.5 cr/s 1080p or upscale the cut"
best_for: Cheap 720p drafts and rehearsals of kling-4 shots, reference-driven tests (10 images, 5 videos), quick video edits.
avoid_for: End-frame shots (no end frame), takes over 20 s, 1080p+ or HDR finals, bound voices.
status: current
last_checked: 2026-12-17
---

# Kling 4.0 Flash

The fast, cheap tier of Kling 4.0 (early access 28 Sep 2026): 720p only, 3-20 s, start frame plus omni references, native audio. We use it to draft and to finish short pieces that get upscaled.

## At a glance
| | |
|---|---|
| Inputs | Runway: text, start frame (NO end frame), up to 10 reference images, up to 5 reference videos (20 s total), edit an input video. fal adds elements (up to 7, 3 may be video) and `keep_audio`; Flash takes no voices and no keyframes. |
| Length | 3 to 20 s, 1 s steps. |
| Resolution & aspect | 720p only, 8-bit SDR. Ratios 16:9, 9:16, 1:1, 21:9, adaptive (fal also 4:3, 3:4). |
| Prompt limit | 26,000 characters. |
| Audio | Always on, same language support as Kling 4.0. |
| Speed | Faster than 4.0; not measured by us. |

## SOP: how to get a good, consistent result
1. Write the prompt exactly as you would for kling-4 (asset roles, timed beats, audio line). Flash shares the prompt language, so a working Flash prompt moves up unchanged.
2. Attach the character sheets and set still as reference images; give each a role in the prompt ("@Image1 is Mara's look").
3. Start frame for the look; no end frame, so describe the final pose in the last time range instead.
4. Run 2-4 takes. There is no seed and no negative prompt field, so put exclusions in plain words in the prompt.
5. Promote the best shot decision to kling-4 (new generation) or keep the Flash take and upscale the cut segment to 4K.

## Prompt structure that works
Same as kling-4: format line > REFERENCES with roles > LOCKS (what must not change) > timed beats > AUDIO > AVOID. fal's own example prompts use exactly these capital-letter blocks, e.g. "LOCKS: same case, dial, hands across shots" and "AVOID: flicker, warped toe box, CG plastic look, fast cutting".

```
12 s, 16:9, one continuous shot with no cuts. Use @Image1 as the first frame.
REFERENCES: @Image2 = Mara (short black bob, mustard wool coat). @Image3 = the piano shop.
0-6 s: medium shot, locked camera, Mara crosses to the piano.
6-12 s: slow push-in to a medium close-up as she touches one key.
AUDIO: room tone, footsteps, one soft piano note at 10 s. No music, no subtitles.
AVOID: extra people, cuts, glossy skin.
```

## Consistency
References hold identity inside one take; across takes, reuse the same refs and the same character wording. References do not guarantee exact identity or product geometry: check faces, logos and labels every take. For two characters, list both outfits and "exactly two people".

## Audio
Always on. Quoted lines with speaker, language, tone and pace; end with "No music, no subtitles" unless wanted. On fal, `keep_audio: true` keeps the reference video's sound. No voice binding on Flash.

## Draft to final
Flash is itself the draft tier of the 4.0 family. A Flash take does not convert to kling-4: rerunning the prompt on 4.0 gives a new take with the same blocking and camera intent, different detail. Our habit: finish on Flash at 720p and upscale only the final cut to 4K (Runway topaz-video-upscale 2 cr/s or fal Bytedance upscaler ~$0.029/s, target_fps 24), with 0.5 s handles.

## Cost
- Runway: generate 9.4 cr/s (minimum 29 cr); edit 12.6 cr/s (minimum 38 cr) plus 6.3 cr per input-video second beyond the output length.
- fal: $0.094/s for text, image, reference and video-to-video.
- Roughly 40% of kling-4 1080p and 38% of kling-4-5 1080p per second.

## Known failure modes
- No end frame: final pose drifts. Describe the ending state concretely in the last range, or switch to kling-4 / kling-4-5.
- Unwanted cuts (multi-shot is the 4.x default): "one continuous shot with no cuts".
- Video edit is generative: "keep everything else the same" is a goal, not a guarantee.
- Frames under 300 px or outside 2:5 to 5:2 are rejected.

## Our notes
- Used for a montage film's drafts: 720p drafts, 4K upscale of the final cut only. 9.4 cr/s.
- Family rules apply: ambience + foley + quoted English speech, never music unless wanted, never silence.

## Sources
- Runway `get_model` kling-4-flash (provider tool), read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for kling/v4/flash/* (provider tool), read 2026-12-17.
- [Kling 4.0 User Guide (Kling), Flash section](https://kling.ai/quickstart/kling-4-model-user-guide?lang=en), 2026-11-04, read 2026-12-17.
- [each::labs: Kling 4.0 Flash draft, finish on 4.0](https://www.eachlabs.ai/blog/kling-4-0-flash-draft-fast-finish-on-4-0), 2026-11-06, read 2026-12-17.

## Changelog
- 2026-12-17: created
