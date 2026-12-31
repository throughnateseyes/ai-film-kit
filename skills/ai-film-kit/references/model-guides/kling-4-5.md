---
id: kling-4-5
name: Kling 4.5 (Preview)
maker: Kuaishou (Kling AI)
type: video
family: Kling
where: "Runway: kling-4-5 · fal: kling/v4.5-preview/text-to-video, kling/v4.5-preview/image-to-video, kling/v4.5-preview/draft-to-video · Sunra: kling-v4.5 · Melius: kling-4.5-preview"
cost_draft: "6.6 cr/s at 480p (Runway) · $0.049/s at 480p (fal)"
cost_final: "24.6 cr/s at 1080p (Runway) · $0.197/s at 1080p, or $0.197/s to convert a fal draft"
best_for: One long take (12-45 s) from a start frame or reference sheet with a timed shot list inside the prompt; our default for look-locked scenes.
avoid_for: Shots that need element/character reference images or bound voices (use kling-4 or fal kling/v4/reference-to-video), 4K/HDR deliveries.
status: current
last_checked: 2026-12-17
---

# Kling 4.5 (Preview)

Kling's newest video model (preview launched 14 Dec 2026): up to 45 s in one take, start and end frame, native audio, with a cheap 480p Draft Mode. It is our main long-take model: one take with a timed shot list holds look and costume better than many short clips.

## At a glance
| | |
|---|---|
| Inputs | text / start frame / end frame. NO reference images or elements on Runway or fal (the schemas have no ref input). |
| Length | 3 to 45 s in 1 s steps. Runway has autoDuration; on fal `duration: null` reads the length from the prompt and defaults to 30 s. |
| Resolution & aspect | 480p (draft) or 1080p. Runway ratios: adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16. With a start frame the output takes the frame's shape: a 2520x1080 sheet gave ~21:9. Frames must be 300 px+ per side, 2:5 to 5:2, under 30 MB. |
| Prompt limit | 52,000 characters (weighted: English/52k plus non-English/22k must be under 1). Kling's site quotes 16,000 tokens. Long prompts are fine and expected. |
| Audio | Always on (stereo): dialogue with lip sync, music, SFX. No toggle, no voice choice. Kling says 26 languages plus dialects and accents. |
| Speed | Slow: 1080p examples took ~7 to 39 min per take (Runware, Dec 2026). |

## SOP: how to get a good, consistent result
1. Build the start frame first: a 16:9 (1920x1080) still or reference sheet in the final look. Never 21:9 unless you want 21:9 out.
2. Write a timed shot list that covers every second of the duration ("0-6 s: ... 6-12 s: ..."). Gaps get filled with shots you did not ask for.
3. Decide cuts up front: either "one continuous shot with no cuts" (time ranges then describe where the camera is) or "Shot 1, 0-5 s: ... joined by hard cuts".
4. Describe each character once, in exact physical and costume detail, and reuse the same words every time. Rewording mid-prompt can produce a different person.
5. Close with an Audio line (see Audio). Add "no subtitles".
6. Draft at 480p. Run 2 to 4 drafts of a new prompt (there is no seed; each is a new take). Judge staging, motion, timing and sound at 480p.
7. Final: on fal, pass the best draft's `draft_id` to draft-to-video within 14 days (same take, same soundtrack, 1080p). On Runway, 1080p is a new generation of the same prompt, so expect a different take.
8. For multi-take scenes, generate in sequence: take N+1's start frame is take N's last frame.

## Prompt structure that works
Order: format line (length, ratio, one take or hard cuts) > start/end frame roles > cast and set (locked wording) > timed beats > camera rules > audio > exclusions. Each beat gets one job (establish, move, reveal, land) and a concrete event with a start and an end ("the vase falls and shatters", not "tension rises"). Four or five beats suit 45 s; 20 beats in 38 s is too dense to flow.

Phrases that help: "one continuous shot with no cuts", "hard cuts", "keep this framing, no zoom", "the same woman, the same red beanie in every shot", "exactly two people", "scattered, walking, not lined up", "the environment stays changed". Abstract adjectives ("premium", "epic") do little.

```
30 s, 16:9, one continuous shot with no cuts. @image_1 is the first frame (style and cast anchor).
CAST: Mara, 30s, short black bob, mustard wool coat, brown boots. Theo, 60s, grey beard, navy cardigan.
SET: small piano shop, window at screen left, upright piano at screen right.
0-8 s: medium wide, camera locked. Mara enters from the left and stops by the window.
8-18 s: slow dolly in to a medium two-shot. Theo looks up from the keys. Mara says in warm, natural American English: "You kept it."
18-30 s: camera holds. Theo plays three soft notes, the light dims as a cloud passes.
CAMERA: keep this framing between moves, no zoom, no handheld shake.
AUDIO: room tone, street noise through glass, footsteps, the three piano notes, the one line of dialogue. No music, no subtitles.
```

## Consistency
- No reference input anywhere, so the start frame carries identity and style. ITOKIRI method (PJ Ace): start frame = 16:9 reference sheet of characters and sets; the sheet shows ~0.6 s then the model shrinks it away into the shot. Trim the head.
- Start + end frame pins both ends; the model interpolates instead of wandering.
- Inside one take the look holds well; across takes only the frames hold it. Chain takes from the previous last frame.
- Spell out outfits per character and "exactly N people" to stop wardrobe swaps and extra people.
- Push-ins make faces glossy and drift toward big round eyes; lock the camera for close-ups.

## Audio
Always on. Put spoken lines in quotes, name the speaker by role or position, then language/accent, tone and pace ("says in warm, natural American English, at an easy pace"). Budget about 2 words per second. For two speakers give each line its own time range and say only one person speaks at a time. End with "Audio: [ambience], [foley], no music, no subtitles" unless you want music; when you do, describe it per beat (we use "one perfectly in-tune concert grand" plus the theme). The model can swap words ("can" became "could"): listen to every take. Never leave audio unspecified: it invents music or foreign speech.

## Draft to final
Draft at 480p (about 27% of the 1080p price). On fal the 480p response returns `draft_id`; draft-to-video renders that exact take at 1080p and reuses the draft's soundtrack unchanged (no new prompt, frames or duration allowed). Three drafts plus one conversion cost less than two 1080p takes. On Runway there is no draft conversion in the model settings, so treat 480p as a rehearsal of the prompt, not of the take. Upscale only cut segments (Runway topaz-video-upscale 2 cr/s; fal Bytedance upscaler ~$0.029/s at 4K).

## Cost
- Runway: 480p 6.6 cr/s, 1080p 24.6 cr/s, minimum 20 cr. A 30 s take: 198 cr draft, 738 cr final.
- fal: 480p $0.049/s, 1080p $0.197/s, draft-to-video $0.197/s (billed for the draft's duration). A 30 s take: $1.47 draft, $5.91 final.
- Sunra (2026-12-31): 5 s is 33 cr at 480p, 123 cr at 1080p; finishing a 480p preview costs the full 1080p rate. Its catalog lists up to 9 reference images.
- Melius (2026-12-31, signed in): 5 s is 290 cr at the 480p draft tier, 1,080 cr at 1080p. The default is 1080p.
- fal (2026-12-31): a 5 s text-to-video take priced at $0.33 at 480p and $1.23 at 1080p, higher than the per-second rates above. Read it live.
- Each conversion of the same draft bills again.

## Known failure modes
- Bonus shots and unrequested cuts: make the time ranges cover the full length and state cut policy explicitly.
- Wrong aspect ratio: output follows the start frame. Make sheets 16:9.
- Reference-sheet panels leak into the shot (extras lined up like the sheet): "scattered, walking, not lined up"; trim the sheet's first ~0.6 s.
- Character missing from an establishing wide: name every character in the beat where they must be visible.
- Fast, large motion over a long take breaks first; keep one continuous camera move per beat.
- One sentence stretched over 45 s repeats itself; give every beat a concrete event.
- Push-in makes faces glossy: "keep this framing, no zoom".

## Our notes
- Runway kling-4-5: 3-45 s, start + end frame, NO reference images, prompt ~52k chars, 480p 6.6 cr/s vs 1080p 24.6 cr/s (~3.7x).
- A 2520x1080 sheet as start frame gave ~21:9 output; use 1920x1080.
- ITOKIRI method works: sheet shows ~0.6 s then shrinks into the shot; trim the head. One 12-24 s take with a timed shot list held look and costume better than many short clips.
- Pilot (8 s, 480p) held a Recraft hand-drawn look very well, characters on-model and on the right sides; through-the-keys and inside-the-piano shots landed. Misses: one character missing in the opening wide, extras lined up like the sheet panel, and an unrequested bonus shot.
- Makes all audio including piano music when asked; spell out "one perfectly in-tune concert grand" and the theme per beat.
- Start + end frame + timestamped beats + "the environment stays changed" got every beat of a 45 s fight in order in one take.
- Generate multi-take films in sequence from the previous take's last frame.
- "Keep this framing, no zoom" stops push-ins that make faces glossy.
- General: run a 2-3 model draft shootout on the same start frame before committing; ambience + foley + quoted English speech, never music unless wanted, never silence.

## Sources
- Runway `get_model` kling-4-5 (provider tool), read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for kling/v4.5-preview/* (provider tool), read 2026-12-17.
- [Kling 4.5 Preview is Now Live (Kling blog)](https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access), 2026-12-14, read 2026-12-17.
- [fal Kling 4.5 Preview image-to-video llms.txt](https://fal.ai/models/kling/v4.5-preview/image-to-video/llms.txt), read 2026-12-17.
- [Runware Kling 4.5 Preview model page](https://runware.ai/docs/models/klingai-video-4-5-preview.md), read 2026-12-17.
- [Runware guide: draft mode](https://runware.ai/docs/models/klingai-video-4-5-preview/guides/draft-mode), read 2026-12-17.
- [Runware guide: long takes and multi-shot](https://runware.ai/docs/models/klingai-video-4-5-preview/guides/long-takes-and-multi-shot), read 2026-12-17.
- [Runware guide: dialogue and performance](https://runware.ai/docs/models/klingai-video-4-5-preview/guides/dialogue-and-performance), read 2026-12-17.
- [each::labs: What 45-second takes change](https://www.eachlabs.ai/blog/kling-4-5-preview-45-second-takes), 2026-12-14, read 2026-12-17.

## Changelog
- 2026-12-31: added Sunra and Melius prices, newer fal prices
- 2026-12-17: created
