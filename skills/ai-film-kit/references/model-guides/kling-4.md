---
id: kling-4
name: Kling 4.0
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-4 · fal: kling/v4/text-to-video, kling/v4/image-to-video, kling/v4/reference-to-video, kling/v4/video-to-video/edit"
cost_draft: "15.7 cr/s at 720p (Runway) · or draft on kling-4-flash 9.4 cr/s"
cost_final: "23.5 cr/s at 1080p, 54.9 cr/s at 4K, +4.7/+7.8 cr/s HDR (Runway) · $0.157/s list (fal)"
best_for: Shots that need reference images or video (up to 10 images, 5 videos), native 4K/HDR, video edits, and on fal elements with bound voices and mid-shot keyframes.
avoid_for: Takes longer than 30 s (use kling-4-5), cheap exploration (use kling-4-flash or 4.5 at 480p).
status: current
last_checked: 2026-12-17
---

# Kling 4.0

Kling's full 4.0 model (Oct 2026): 3-30 s, 720p/1080p/native 4K with optional 10-bit HDR, keyframes, omni references and generative video edit. In our workflow it is the reference-driven sibling of kling-4-5: shorter takes, but it can see character and set references.

## At a glance
| | |
|---|---|
| Inputs | Runway: text, start frame, end frame, up to 10 reference images, up to 5 reference videos (30 s total), edit an input video. fal adds elements (up to 7, frontal + 1-3 angle views or a video, up to 3 with a voice_id), up to 3 voices, up to 8 middle keyframes, `keep_audio`. |
| Length | 3 to 30 s, 1 s steps. fal `multi_prompt`: per-shot prompts (max 512 chars each) whose durations sum to the total. |
| Resolution & aspect | 720p, 1080p, 4K; HDR at 1080p/4K. Ratios 21:9, 16:9, 9:16, 1:1, adaptive (fal also 4:3, 3:4). With frames, follows the first frame. |
| Prompt limit | 26,000 characters (Kling site: 8,000 tokens). |
| Audio | Always on, stereo, dialogue with lip sync. Kling lists Chinese, English, Japanese, Korean, Spanish, Portuguese, German, French, Hindi, plus accents (American, British, Indian English). |
| Speed | Minutes per take; not measured by us. |

## SOP: how to get a good, consistent result
1. Prepare refs: one clean character sheet per person (front, side, back on plain background), one set still, and the start frame in the final look.
2. In the prompt, give every asset a role: "@Image1 is Mara's look, @Image2 is the shop interior, use @Image3 as the first frame". Unassigned refs make results unpredictable (Kling guide).
3. Write the timed shot list covering the full duration, with cut policy stated.
4. Draft the shot on kling-4-flash (same prompt language, 720p, 9.4 cr/s) or at 720p on kling-4. Run 2-3 takes.
5. Final at 1080p. Only go 4K for deliveries that need it (2.3x the 1080p price); our usual path is 1080p plus an upscale of the cut.
6. For edits: "Edit @Video1: ... Keep everything else unchanged." Saying "Reference @Video1" makes it generate a new shot instead of editing.

## Prompt structure that works
Kling's own order: asset roles > overall setting (scene, style, camera tone) > timed sequence of events > audio. Keep it descriptive and concrete; Kling advises few negatives, except "no subtitles" and "no background music", which it otherwise adds by default.

```
20 s, 16:9, hard cuts at the stated times, no fades or dissolves.
REFERENCES: @Image1 = Mara (short black bob, mustard wool coat). @Image2 = Theo (grey beard, navy cardigan). @Image3 = the piano shop. Use @Image4 as the first frame.
Exactly two people. Same outfits in every shot.
Shot 1, 0-6 s: wide, locked camera. Mara enters from screen left.
Shot 2, 6-13 s: medium over Theo's shoulder. Mara says in calm British English: "You kept it."
Shot 3, 13-20 s: close-up of Theo's hands on the keys, slow push-in.
AUDIO: room tone, footsteps, three soft piano notes in shot 3. No background music, no subtitles.
```
For a single take, replace the cut line with "one continuous shot with no cuts, angle changes or scene changes" and describe the camera's position per time range.

## Consistency
- References are the main tool: character sheet per person, plus "the same man, hoodie and earbuds stay consistent in every shot". Across separate generations only refs or frames hold identity.
- Kling's guide: "exact first-frame anchor", preserve background and object positions, define blocking (screen left/right) and which side of the set the camera is on.
- On fal, elements (frontal + angle views) beat loose images for faces; a video element (3-8 s) gives motion and identity. Bind a voice with create-voice to keep a character's voice across takes.
- Kling's site says keyframes mode cannot be combined with omni reference; fal's reference-to-video schema does accept start/end/middle frames with refs (they count toward the 10-image limit). Trust the fal schema, but test once at 720p.

## Audio
Always on. Quote every line, name the speaker and give age, tone, pace and emotion. Describe audio per segment (ambience, SFX, timing). End with "No background music, no subtitles" unless music is wanted. On fal, `keep_audio: true` keeps the first reference video's sound instead of generating new audio, and @Voice1-3 tags drive bound voices (not available on Runway or Flash).

## Draft to final
No draft-id conversion: every tier is a fresh generation. Draft on kling-4-flash (cheapest, 720p, shares prompt language) or kling-4 at 720p; what carries over is the shot decision (blocking, camera, wording), not the exact take. Final at 1080p; 4K native only when needed. Upscale only the cut.

## Cost
- Runway generate: 720p 15.7, 1080p 23.5 (+4.7 HDR), 4K 54.9 (+7.8 HDR) cr/s; minimum 48 cr.
- Runway edit: 720p 18.8, 1080p 28.2, 4K 65.8 cr/s; input video longer than the output is charged 9.4/14.1/32.9 cr per extra second; minimum 57 cr.
- fal: $0.157/s list for text, image, reference and edit endpoints (the pricing tool returns one rate; per-resolution rates were not shown).

## Known failure modes
- Unrequested cuts (multi-shot is on by default): state "one continuous shot with no cuts" or give exact cut times.
- Gaps in the timeline get filled with invented shots: make ranges add up.
- Identity and logos not guaranteed even with refs: check faces and text on every take.
- Duplicate limbs, flickering geometry, intersecting surfaces in busy action: name them as things to avoid and slow the action.
- Edit drifts beyond the target: "Keep everything else unchanged", short edit instructions.
- Animation styles slide toward photoreal: state "not photorealistic" in stylized prompts.

## Our notes
None yet with kling-4 itself. Family lessons that apply: spell out outfits and "exactly two people" on OTS shots; lock the camera for close-ups to avoid glossy faces; ambience + foley + quoted English speech, never music unless wanted. A moving camera makes the model invent unseen space, so give it a reference of the set.

## Sources
- Runway `get_model` kling-4 (provider tool), read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for kling/v4/* (provider tool), read 2026-12-17.
- [Kling 4.0 User Guide (Kling)](https://kling.ai/quickstart/kling-4-model-user-guide?lang=en), 2026-11-04, read 2026-12-17.
- [Runware: Kling 4.0 long takes and multi-shot](https://runware.ai/docs/models/klingai-video-4-0/guides/long-takes-and-multi-shot.md), undated, read 2026-12-17.
- [each::labs: Kling 4.0 Flash draft, finish on 4.0](https://www.eachlabs.ai/blog/kling-4-0-flash-draft-fast-finish-on-4-0), 2026-11-06, read 2026-12-17.

## Changelog
- 2026-12-17: created
