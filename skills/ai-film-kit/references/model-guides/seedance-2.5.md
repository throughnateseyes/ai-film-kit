---
id: seedance-2.5
name: Seedance 2.5 (incl. 2.5 Flash)
maker: ByteDance (Seed)
type: video
family: Seedance
where: "Runway: seedance-2.5, seedance-2.5-flash · fal: bytedance/seedance-2.5/reference-to-video, bytedance/seedance-2.5/image-to-video, bytedance/seedance-2.5/us/{text,image,reference}-to-video, bytedance/seedance-2.5/us/draft/complete, bytedance/seedance-2.5/flash/{text,image,reference}-to-video"
cost_draft: "13 cr/s at 480p on Flash (52 cr min), or 20 cr/s at 480p on full 2.5 with draft on (80 cr min) (Runway)"
cost_final: "30 cr/s 720p · 68 cr/s 1080p · 110 cr/s 4K (Runway) · approx $0.46/s 720p, $1.04/s 1080p (fal, token-billed)"
best_for: "Long single takes (up to 30 s) driven by many references: locked characters, sets and palette, dialogue with lip sync, extend and edit of existing clips"
avoid_for: "Cheap many-take exploration at full tier, physical contact choreography (grabs, punches), photoreal human faces as image refs (frequent rejections on fal)"
status: current
last_checked: 2026-12-17
---

# Seedance 2.5 (and 2.5 Flash)

ByteDance's flagship reference-to-video model (released Aug 2026). One call takes up to 30 image, 10 video and 10 audio references, writes up to 30 s with native audio and lip sync, and can also extend or edit a clip. Flash is the cheaper, faster tier of the same model, capped at 720p with a third of the reference slots. For us it is the "one long take from a reference sheet" model, the closest rival to Kling 4.5 and HappyWan.

## At a glance
| | |
|---|---|
| Inputs | text, start frame, end frame, reference images (2.5: 30, Flash: 10), reference videos (2.5: 10, Flash: 5, max 30 s combined), reference audio (2.5: 10, Flash: 5, max 30 s combined). fal caps all files at 50 total. Modes: generate, edit, extend |
| Length | 4 to 30 s, 1 s steps (fal also has "auto"). Editing keeps the source length |
| Resolution & aspect | 2.5: 480p, 720p, 1080p, 4K. Flash: 480p, 720p. Ratios 21:9, 16:9, 4:3, 1:1, 3:4, 9:16. With a start frame, edit or extend, the ratio follows the input |
| Prompt limit | 15,000 characters on Runway. BytePlus: best at 1-5 subjects and 5-10 s per described beat |
| Audio | Native, optional toggle, same price on or off. SFX, ambience, music, lip-synced dialogue; about 20 languages claimed (Picsart, unverified by maker) |
| Speed | Not measured by us; Flash is the fast tier |

## SOP: how to get a good, consistent result
1. Build refs first: a 16:9 character sheet per character (Seedream 5.5 or Nano Banana 3), a set plate, a look frame. Resize each to no more than the output resolution (oversized refs cause "fingerprint" textures).
2. Upload refs in the order they first appear in the prompt. Mismatched order caused character swaps in BytePlus tests.
3. Open the prompt with a role line per ref: "@Image1 is Mara (face, hair, green raincoat). @Image2 is the diner set. @Image3 sets lighting and palette only." Never rely on labels written inside the image.
4. Shootout first: same refs and prompt, 6-8 s, Flash 480p (from 52 cr). Check cuts, faces, audio language.
5. Write the full take with timestamps (skeleton below). Keep under ~15 shots and 1-5 people.
6. On full 2.5, render with draft on (480p). If it holds, complete the same draft at 1080p/4K (fal: draft/complete within 14 days) instead of rerolling.
7. For the next take, extend from the approved clip (extend mode) or use its last frame as start frame. Never assume two separate generations will match.
8. Fix small problems with edit mode ("replace the mug in 0-4s with a red mug") rather than regenerating.

## Prompt structure that works
BytePlus formula: one-line summary (subject + place + event + style + camera), then a timestamped or "Shot N" plot, then constants repeated (camera, light, environment, sound). Positive phrasing; negatives work mainly for subtitles and music.

fal-documented syntax: `{}` dialogue, `()` music, `<>` sound effects, `【】` subtitles. Dialogue as `Name (emotion): {line}`; name the language and accent before the line. "(V.O.)" for voice-over. Keyframes: start with "Use Images 1 to 4 in order as keyframes."

```
@Image1 is LENA (character sheet, keep face, hair, grey wool coat). @Image2 is the train platform set. @Image3 is the look: soft painted, no outlines, muted teal and amber.
Summary: Lena waits for a night train in the rain, painted animation, slow handheld camera.
0-6s: Wide, static. Lena stands alone under the platform light. <rain on tin roof, distant train horn>
6-12s: Medium close-up, slow push in. Lena (quiet, tired), in American English: {I said I'd wait. I'm still waiting.}
12-18s: Cut to wide. Train headlights sweep across her face. <brakes squeal>
Constants: exactly one person on the platform, same coat, rain throughout. No BGM, no music, no subtitles. Only ambience, foley and the line above. No music.
```

## Consistency
- Refs hold identity within one generation for the full 30 s; continuity across separate generations is weak (Reddit join test, Oct 2026). Use extend or last-frame chaining.
- Repeat each character's anchor wording identically in every prompt.
- Use separate keyframe images rather than one grid; storyboards only guide loosely.
- 2.0 clips extended in 2.5 can drift in style; BytePlus suggests mov output when extending.
- First and last frames must share an aspect ratio or the end frame is stretched.

## Audio
- Toggle `generateAudio`; off costs the same, so keep it on and steer it.
- Kill music: list "no BGM, no music, no score, no instrumental, no ambient pad" at the start and again at the end.
- Name the language on every line; untagged lines can come out in another language.
- Avoid water, wave and echo words if you hear ripple artifacts.
- Reference audio (@Audio1) can lock a voice or a music cue.

## Draft to final
Flash 480p for shootouts and blocking; full 2.5 with draft on for the chosen take; complete the draft at 1080p or 4K. 720p plus a Topaz/Bytedance upscale of cut segments is usually cheaper than native 4K (110 cr/s).

## Cost
| Tier (Runway) | 480p | 720p | 1080p | 4K | Video ref per input s | Minimum |
|---|---|---|---|---|---|---|
| seedance-2.5 | 20 | 30 | 68 | 110 | 10 / 15 / 34 / 57 | 80 cr |
| seedance-2.5-flash | 13 | 20 | n/a | n/a | 7 / 10 | 52 cr |

Edit costs the same as generate. A 30 s 720p take is 900 cr on 2.5, 600 on Flash, plus video-ref seconds. fal bills tokens (W x H x 24 x s / 1024): 2.5 $0.0214 and Flash $0.014 per 1k tokens, about $0.21/s 480p, $0.46/s 720p, $1.04/s 1080p on 2.5 and $0.13/s 480p, $0.30/s 720p on Flash (our calculation).

## Known failure modes
- Late breakdown: a good 25 s can die in the last 5 s. Fix: cap takes at 15-20 s unless needed; extend instead.
- Physical contact (grabbing, handing over, punches) looks awkward. Fix: cut around contact or use a contact-free blocking.
- Human-face image refs often rejected on fal. Fix: stylized sheets, or another model for photoreal faces.
- Unwanted subtitles. Fix: per-line emotion labels, "no subtitles", subtitle-free ref video.
- Glowing eyes. Fix: "normal human eyes, no glowing eyes", neutral emotion words.
- Too many actions in one time range causes cuts or dropped beats. Fix: fewer beats per range.
- Rerolls are expensive and moderation is stricter than 2.0 for horror/action for some users.

## Our notes
- Not yet tested in our films. Apply the general rules: ambience + foley + scripted English in quotes, never silence, music only when wanted; spell out outfits and "exactly two people"; "keep this framing, no zoom" against push-ins; generate takes in sequence from the previous take's last frame.
- Lesson from HappyWan: a 20-beat 38 s one-shot was too dense. Keep 30 s takes to roughly 5-8 beats.
- Seedream 5.5 sheets are our best "soft anime, least AI" source; feed them as @Image refs here. Make sheets 16:9.
- Run the 2-3 model shootout (vs Kling 4.5, HappyWan) on Flash 480p before committing.

## Sources
- Runway get_model seedance-2.5 and seedance-2.5-flash, read 2026-12-17.
- fal get_model_schema and get_pricing for bytedance/seedance-2.5/* endpoints, read 2026-12-17.
- [BytePlus Seedance 2.5 prompt guide](https://docs.byteplus.com/docs/en/modelark/seedance-2-5-prompt-guide.md), undated, read 2026-12-17.
- [fal: How to use Seedance 2.5](https://fal.ai/learn/devs/how-to-use-seedance-2-5), 2026-08-07, read 2026-12-17.
- [Luma: Seedance 2.5 complete guide](https://lumalabs.ai/learning-center/articles/seedance-2-5-complete-guide), 2026-07-30.
- [Picsart: Seedance 2.5 vs 2.0](https://picsart.com/blog/seedance-2-5-vs-seedance-2-0/), updated 2026-10-19.
- [Leadde: Seedance 2.5 Reddit review roundup](https://leadde.ai/blog/seedance-2-5-reddit-review), 2026-10-06 (vendor summary of Reddit posts).

## Changelog
- 2026-12-17: created
