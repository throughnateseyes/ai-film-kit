---
id: happywan
name: HappyWan (covers HappyWan Prime)
maker: Alibaba (ATH lab, the merged Wan + HappyHorse teams)
type: video
family: Wan
where: "Runway: happywan, happywan-prime · fal: alibaba/happy-wan/text-to-video, /image-to-video, /reference-to-video, /edit-video, /extend-video; Prime: alibaba/happy-wan/prime/<same five>; US-region Prime: alibaba/happy-wan/us/prime/<text-to-video|image-to-video|reference-to-video|extend-video>"
cost_draft: "5 cr/s at 480p (Runway) · $0.05/s list, $0.025/s with fal's launch discount (fal)"
cost_final: "20 cr/s at 1080p (Runway; Prime 28) · $0.20/s list, $0.10/s discounted (fal; Prime $0.28 list)"
best_for: One long (up to 45 s) multi-shot take with native English dialogue, many character/set references, or editing/extending an existing clip.
avoid_for: Dense montage (more than ~9 shots in 45 s), anything needing a fixed seed, or start frame + reference images in the same call.
status: current
last_checked: 2026-12-17
---

# HappyWan

Alibaba's December 2026 video model (released 2026-12-07; fal markets it as "Wan 4.0"). It renders up to 45 s in one pass with cuts inside the take, takes up to 70 reference files, makes dialogue, SFX and music in one pass, and can edit or extend an existing video. For us it is the long-take, many-reference alternative to Kling 4.5. Prime is the same model, sold as faster, at 1.36-1.4x the price.

## At a glance
| | |
|---|---|
| Inputs | Four modes that do not mix: (a) text only; (b) start frame and/or end frame (1 image each); (c) references: up to 50 images (30 MB, 240-8000 px), 10 videos (2-45 s each, 45 s total, 24-60 fps), 10 audio (wav/mp3, 2-45 s, 45 s total, 15 MB), 70 files max; (d) video edit or video extend (Runway `referenceVideoMode` edit/extend). First/last frame CANNOT be combined with references (Alibaba docs). |
| Length | 2-45 s, whole seconds. API also takes "auto" (null on fal, -1 at Alibaba) to let the model pick. |
| Resolution & aspect | 480p / 720p / 1080p, 24 fps. adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16, all native (not crops). Adaptive follows the input media. Edit and extend are always adaptive. fal Prime also offers 4K and 4K HDR. |
| Prompt limit | 25,000 characters. |
| Audio | Native: dialogue with lip sync, SFX, music. On by default; toggling it off costs the same. 30+ languages, set by writing the line in that language. No seed control (seed is ignored). |
| Speed | Slow. Standard: about 5-10 min for 10-15 s at 720p, ~43 min for a 45 s 720p clip (PromptsLove, 12 jobs in parallel). Prime roughly 2x faster (139 s vs 273 s on one 8 s test). |

## SOP: how to get a good, consistent result
1. Decide the mode first. Start-frame mode when the opening composition must be exact (our sheet-as-start-frame method). Reference mode when you need several characters, sets and a voice held across cuts. You cannot have both in one call.
2. If you want an exact first frame inside reference mode, pass it as a reference image and write "Use Image 1 as the first frame" (Segmind workaround: pose and framing carried, background followed the other refs).
3. Keep references lean: 3-5 images that matter (one sheet per character, one per set). A creator who used 50 got missed references, popping and morphing (Stork, 2026-12-12).
4. Write the prompt in the structure below: header with reference map, a shot list with time ranges, then an audio line with exclusions.
5. Budget 4-6 s per shot: 7-9 shots in 45 s, 5-7 in 30 s. One action per shot, one dialogue line per shot.
6. Draft at 480p, 8-15 s, on the exact prompt structure. Run 2-3 drafts since there is no seed.
7. When a draft reads clearly, render the full length at 1080p. Plan to cut out the best 5-6 s passages; long takes are not all usable.
8. Fix a bad section with edit mode (target a time range, state what stays) instead of rerendering 45 s. Lengthen a good take with extend.

## Prompt structure that works
Alibaba's official order: Overview, Reference mapping, Overall setup (scene, subject, look, constraints), then Shots (subject, action, camera, audio). Name each character once in the header with exact outfit, then refer only by name. Fix which side of frame each character is on and which side the camera is on.

References are numbered per type in upload order: Image 1, Image 2 ... Video 1 ... Audio 1. "Image 1", "@Image1" and "@图1" all work. In edit/extend, the source clip is Video 1 and extra videos start at Video 2. Say what each reference is for and what to ignore (sheets leak their pose and background).

```
Overview: 30 s, soft painted 2D look, no outlines, natural proportions. Exactly two people.
References: Image 1 = Mara (face, hair, green coat only; ignore pose and background).
Image 2 = Jun (face, grey hoodie, black jeans). Image 3 = the diner set. Audio 1 = Mara's voice timbre.
Setup: Mara sits left, Jun right, camera on the window side the whole time. Same late-afternoon light throughout.
Shot 1 (0-5s): wide of the diner, Jun slides into the booth.
Shot 2 (5-10s): close-up Mara. Mara says: "You're late again."
Shot 3 (10-16s): two-shot, Jun shrugs and pushes a paper bag across the table.
...
Audio: diner ambience, cutlery, rain on glass throughout. English dialogue only. No background music. No subtitles, no on-screen text.
```
For one unbroken shot write "one continuous take, no cuts" and use time ranges without shot numbers. Cuts land within about 0.04-0.3 s of the written boundaries. A short basic prompt lets the model choose its own shots and wardrobe.

## Consistency
- Identity and outfit held across three locations and a nine-shot 45 s film in a third-party test (PromptsLove).
- Drift comes from things not stated: unnamed staircase, camera crossing the line, swapped sides. State them once in the setup.
- "The same light and the same pace throughout" holds a long take steady.
- No seed: identical requests give different results. Keep the winning prompt text and refs; you cannot lock a render.
- Product labels from references alone got invented text and a reshaped can; a start frame kept the label clean.
- Changing numbers (progress bars, counters) come out wrong; static text is usually spelled right.

## Audio
- Dialogue: `Name says: "line"` inside the shot where it is spoken, on that character's close-up or two-shot. Alibaba's guide also uses 「 」 for dialogue, { } for SFX and 「< >」 for vocal cues; use those marks if the prompt also asks for on-screen text, since plain quotes can be read as captions.
- Keep lines to about 5 English words per second; a 38-word line in 5 s lost its last 20 words.
- Language: there is no language parameter. Write the line in the target language and add "English dialogue only" (or the accent) in the audio line. Mixed Hindi/English in one clip worked.
- Voice: pass a voice clip as Audio N and write "Mara's voice timbre references Audio 1".
- Music: state it or write "No background music." Silence is weak: a "silent" beat only dropped ~5 dB.
- Mix runs hot: two tests peaked at +2 to +4 dBFS. Normalize in the edit.

## Draft to final
Draft at 480p (5 cr/s). Prompt, refs and structure carry to 1080p, but the render does not (no seed), so the 1080p take is a new performance; judge structure on drafts, not exact acting. Prime only buys speed; use it when waiting is the bottleneck. For 4K, either fal Prime 4k (and HDR) or Topaz/Bytedance upscale of the cut segments only.

## Cost
| Tier | Runway happywan | Runway happywan-prime | fal list (std / Prime) |
|---|---|---|---|
| 480p | 5 cr/s | 6.8 cr/s | $0.05 / $0.068 (est.) |
| 720p | 10 cr/s | 14 cr/s | $0.10 / $0.14 |
| 1080p | 20 cr/s | 28 cr/s | $0.20 / $0.28 |
- Input video (edit, extend, video refs) is billed per second on top: standard at the full output rate, Prime at 60% of it (4.08 / 8.4 / 16.8 cr/s on Runway; fal same ratio).
- fal currently bills this account at 50% off (fal launch promo, "first week" per Digital Trends; still applied on 2026-12-17). While it lasts, fal is half of Runway: a 45 s 1080p take is 900 cr on Runway vs $9 list / $4.50 discounted on fal.
- Alibaba: one-direction extend bills only the new segment; bidirectional bills the original too. fal says extend bills the original clip's seconds as well.
- Failed tasks are not charged (Alibaba).

## Known failure modes
- Too many beats per take: each shot gets rushed and nothing reads. Fix: 4-6 s per shot, one action each.
- Prime added a hard cut the prompt forbade and misplaced a character's scale. Fix: "one continuous take, no cuts", state relative sizes; draft-check before final.
- Action turns "zany" or scenes go static. Fix: state intensity ("small, restrained gesture") and one clear motion per shot.
- Reference bleed (sheet pose/background in the shot). Fix: "take only face and outfit from Image N".
- Blue color shifts in some shots. Fix in grade.
- Edit output can be ~0.2 s shorter than input; plan the conform.
- The model still has "an AI look" by Alibaba's own admission; spatial consistency and blocking between shots can slip.

## Our notes
- Specs we confirmed: 2-45 s, 480/720/1080p, many aspects, native audio + dialogue, prompt ~25k chars, multi-shot in one prompt, modes text / first-last frame / references (50 img, 10 vid, 10 audio) / extend / edit.
- Rehearsal of one city story: a 20-beat, 38 s one-shot was too dense to follow ("no flow"). That is ~1.9 s per beat; the official guidance is 4-6 s per shot. Cap a 38 s take at ~8 beats; split anything denser into two takes, the second starting from the first's last frame (or use extend).
- General lessons apply: ambience + foley + scripted English in quotes, no music unless wanted, never ask for silence; spell out outfits and "exactly two people"; run a 2-3 model shootout at draft tier on the same start frame before committing.

## Sources
- Runway `get_model` happywan / happywan-prime, read 2026-12-17 (limits, prices).
- fal `get_model_schema`, `get_pricing`, `estimate_cost` for alibaba/happy-wan/* , read 2026-12-17.
- [Alibaba Cloud Model Studio: HappyWan guide](https://www.alibabacloud.com/help/en/model-studio/happywan-guide), dated 2026-12-11, read 2026-12-17.
- [Runware: HappyWan multi-shot sequences](https://runware.ai/docs/models/alibaba-happywan/guides/multi-shot-sequences.md), undated, read 2026-12-17.
- [Segmind: HappyWan prompt guide, Alibaba formulas tested](https://www.segmind.com/@himanshu/happywan-prompt-guide), 2026-12-08.
- [PromptsLove: HappyWan review, 10 real tests](https://promptslove.com/blog/happywan-review/), 2026-12-09.
- [Digital Trends: 45-second single-take clips](https://digitaltrends.com/computing/alibabas-new-ai-video-model-fixes-choppy-scene-transitions-with-45-second-single-take-clips), ~2026-12-07.
- [Stork: HappyWan's 45-second clips still need human editing](https://www.stork.ai/blog/happywans-45-second-clips-still-need-human-editing), 2026-12-12.
- [WaveSpeed: HappyWan vs HappyWan Prime](https://wavespeed.ai/blog/ai-comparisons/happywan-vs-happywan-prime/), 2026-12-10.
- [EvoLink: HappyWan vs Wan 3.0](https://evolink.ai/blog/happywan-vs-wan-3-0), 2026-12-11 (vendor page).

## Changelog
- 2026-12-17: created
