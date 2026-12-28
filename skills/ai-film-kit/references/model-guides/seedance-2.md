---
id: seedance-2
name: Seedance 2.0 (incl. 2.0 Fast and 2.0 Mini)
maker: ByteDance (Seed)
type: video
family: Seedance
where: "Runway: seedance-2, seedance-2-fast, seedance-2-mini · fal: bytedance/seedance-2.0/us/{text,image,reference}-to-video (standard, marked superseded by 2.5), bytedance/seedance-2.0/fast/{text,image,reference}-to-video, bytedance/seedance-2.0/mini/{text,image,reference}-to-video"
cost_draft: "7 cr/s at 480p on Mini (28 cr min), 11 cr/s on Fast 480p (44 cr min) (Runway)"
cost_final: "30 cr/s 720p · 40 cr/s 1080p · 150 cr/s 4K on seedance-2 (Runway) · approx $0.30/s 720p standard, $0.24/s Fast, $0.15/s Mini (fal)"
best_for: "Cheap multi-reference drafts (Mini/Fast), and 4-15 s 1080p shots where 2.0's 40 cr/s beats 2.5's 68 cr/s"
avoid_for: "Takes over 15 s, extend on Runway (not offered), more than 9 image refs, native 4K (150 cr/s; upscale instead)"
status: current (fal marks the standard 2.0 endpoints superseded by 2.5)
last_checked: 2026-12-17
---

# Seedance 2.0 (Standard, Fast, Mini)

ByteDance's previous-generation reference-to-video model with native audio. Same @Image/@Video/@Audio reference system as 2.5, but 4-15 s, 9 image refs and a 3,500-character prompt. Mini and Fast are the cheapest way on Runway to test a multi-reference idea with sound. Standard 2.0 stays useful for 1080p, where it is much cheaper than 2.5.

## At a glance
| | |
|---|---|
| Inputs | text, start frame, end frame, reference images (max 9), reference videos (max 3, 15 s combined), reference audio (max 3, 15 s combined; on fal needs at least one image or video ref). fal: 12 files total. Runway operations: generate and edit (no extend) |
| Length | 4 to 15 s, 1 s steps (fal also "auto") |
| Resolution & aspect | Standard: 480p, 720p, 1080p, 4K. Fast and Mini: 480p, 720p. Ratios 21:9, 16:9, 4:3, 1:1, 3:4, 9:16; follows the start frame when one is given |
| Prompt limit | 3,500 characters on Runway (all three) |
| Audio | Native and optional, same price on or off: SFX, ambience, music, lip-synced speech ("multilingual", language count not published) |
| Speed | Fast and Mini are the low-latency tiers; not measured by us |

## Tier differences
| | Standard | Fast | Mini |
|---|---|---|---|
| Runway cr/s 480p / 720p | 14 / 30 | 11 / 24 | 7 / 15 |
| 1080p / 4K | 40 / 150 | n/a | n/a |
| Minimum charge | 56 cr | 44 cr | 28 cr |
| Refs and length | same: 9 img, 3 vid, 3 audio, 4-15 s | same | same |

Mini is "a faster version with high speed at a lower cost" (fal); expect softer detail and weaker motion. Use it for blocking and audio-language checks, not finals.

## SOP: how to get a good, consistent result
1. Prepare refs: 16:9 character sheet per character, one set plate, one look frame. With 9 slots, keep it to 2 characters + set + look.
2. Upload in order of first mention and bind every ref in the prompt: "@Image1 is ...". Say which part matters ("@Image3 for lighting only").
3. Draft on Mini 480p at 5-6 s (about 35-42 cr) with the final prompt. Check that the right person is on the right side, the language, and whether it cuts when it should not.
4. If blocking works, render on Standard at 720p or 1080p with the same refs and prompt. Seeds help but do not reproduce across tiers.
5. Chain takes: approved take's last frame becomes the next start frame. Runway has no extend for 2.0; for extension move to seedance-2.5 extend mode.
6. Edit mode for small fixes (swap object, change background) instead of rerolls.

## Prompt structure that works
Same grammar as 2.5: summary line, timestamped shots, constants. Shorter budget (3,500 chars), so use 3-5 beats.

```
@Image1 is TOM (keep face, glasses, brown corduroy jacket). @Image2 is the kitchen set. @Image3 sets the painted look and warm palette.
A quiet morning argument in a small kitchen, soft painted animation, static camera.
0-4s: Medium wide, static. Tom pours coffee. <kettle click, cup on counter>
4-9s: Close-up. Tom (flat, defensive), in American English: "I didn't forget. I just didn't do it."
9-12s: Hold on Tom, he looks out the window.
Exactly one person in frame. Keep this framing, no zoom. No music, no subtitles; only room tone, foley and the line.
```

## Consistency
- Identity holds well inside one 15 s generation; between generations it drifts. Chain last frames and repeat anchor wording verbatim.
- A reference video (@Video1) can carry camera move or blocking; describe what to take from it.
- Mismatched ref order or unbound refs cause character swaps and blended outfits.

## Audio
Toggle on/off; price identical. Same rules as 2.5: name the language before every line, put lines in quotes or braces, "no music, no BGM" at start and end, ambience plus foley rather than silence.

## Draft to final
Mini 480p (7 cr/s) for blocking, Standard 720p/1080p for the keeper, external upscale (Topaz 2 cr/s or fal Bytedance upscaler) instead of native 4K at 150 cr/s. At 720p Standard 2.0 and 2.5 both cost 30 cr/s, so prefer 2.5 there unless 2.0 just looks better; at 1080p 2.0 is 40 vs 68.

## Cost
Runway: table above; edit is billed at generate rates. Minimums equal 4 s at 480p. fal (tokens, W x H x 24 x s / 1024): Standard US $0.014, Fast $0.0112, Mini $0.007 per 1k tokens, which is about $0.30/s, $0.24/s and $0.15/s at 720p (fal docs confirm $0.3034 and $0.2419) and roughly half that at 480p. Audio does not change price.

## Known failure modes
- Cuts to new angles when a single shot is wanted. Fix: "one continuous shot, no cuts", and test at Mini 480p first.
- Invented dialogue or foreign speech. Fix: script every line with language named; state "no other speech".
- Unwanted subtitles. Fix: emotion label per line, "no subtitles".
- Physical interaction and fast action can smear. Fix: simpler choreography, shorter beats.
- Fal US standard endpoints are flagged superseded; non-US standard 2.0 endpoints were not available to our fal account.

## Our notes
- Not yet tested in our films. Apply our general rules: scripted English in quotes, ambience + foley, no music unless wanted, spell out outfits and head counts, "keep this framing, no zoom", generate takes in sequence.
- Good candidate for the cheap shootout leg (Mini 480p) next to Kling 4.5 and HappyWan before spending on a final model.

## Sources
- Runway get_model seedance-2, seedance-2-fast, seedance-2-mini, read 2026-12-17.
- fal get_model_schema and get_pricing for bytedance/seedance-2.0/* endpoints, and fal docs pricing table for Seedance 2.0, read 2026-12-17.
- [BytePlus Seedance 2.5 prompt guide](https://docs.byteplus.com/docs/en/modelark/seedance-2-5-prompt-guide.md) (syntax shared with 2.0), read 2026-12-17.
- [Picsart: Seedance 2.5 vs 2.0](https://picsart.com/blog/seedance-2-5-vs-seedance-2-0/), updated 2026-10-19.
- [Leadde: Seedance 2.5 Reddit review roundup](https://leadde.ai/blog/seedance-2-5-reddit-review), 2026-10-06 (some creators still prefer 2.0 for action and dance).

## Changelog
- 2026-12-17: created
