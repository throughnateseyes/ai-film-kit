---
id: wan3
name: WAN 3.0 (covers WAN 3.0 Prime)
maker: Alibaba
type: video
family: Wan
where: "Runway: wan3, wan3-prime · fal: alibaba/wan-3.0/text-to-video, alibaba/wan-3.0/image-to-video, alibaba/wan-3.0/reference-to-video; Prime: alibaba/wan-3.0-prime/text-to-video, /image-to-video, /reference-to-video (no edit or extend endpoint on fal)"
cost_draft: "5 cr/s at 480p (Runway) · $0.05/s (fal)"
cost_final: "20 cr/s at 1080p (Runway; Prime 28) · $0.20/s (fal; Prime $0.28)"
best_for: Up to 30 s multi-shot takes with dialogue when you need a fixed seed (fal) or a smaller, simpler reference set.
avoid_for: Takes longer than 30 s, more than 10 image refs, 21:9, or extending a clip on Runway; HappyWan does all of these at the same price.
status: current (largely overtaken by happywan for new work)
last_checked: 2026-12-17
---

# WAN 3.0

Alibaba's August 2026 video model (standard live 2026-08-03, Prime 2026-08-24). Same prompting grammar as HappyWan (timestamped shots, Image N / Video N / Audio N references, native dialogue) but shorter (30 s), fewer references, and no 21:9. HappyWan costs the same per second on Runway, so pick Wan 3 only for its seed (fal) or as a second opinion in a shootout. Prime is the same model sold as faster, at 1.4x.

## At a glance
| | |
|---|---|
| Inputs | text; start frame and/or end frame (end needs start on fal); references: up to 10 images, 5 videos (15 s total on fal, at least 16 fps), 5 audio (15 s total); edit of a video (Runway lists `edit`; no fal edit endpoint). Start/end frame cannot be combined with references. fal reference mode also takes a document or public web page (with `enable_thinking`). |
| Length | 2-30 s; null/auto lets the model choose. Input video plus output must be 30 s or less. |
| Resolution & aspect | 480p / 720p / 1080p. adaptive, 16:9, 4:3, 1:1, 3:4, 9:16 (no 21:9). |
| Prompt limit | 20,000 characters. |
| Audio | Native dialogue with lip sync, SFX, music; on by default, optional. Voice timbre from a reference audio. |
| Speed | Not measured by us. fal's prompt expansion adds about 20-60 s. |

## SOP: how to get a good, consistent result
1. Choose start-frame mode (exact composition) or reference mode (identity across cuts); not both.
2. On fal, set a `seed` while drafting so prompt changes can be compared; keep `enable_prompt_expansion` on unless the prompt is already fully written (expansion rewrites it; read `actual_prompt` in the output to see what ran). Turn expansion off when you need your exact wording followed.
3. Write overview, reference map, timestamped shots, dialogue, sound, then a short "avoid" list.
4. Keep segments 2-5 s each, end to end with no gaps, one timestamp style throughout ("Shot 1 [0-3s]").
5. Draft at 480p, 8-12 s. Final at 1080p up to 30 s.
6. Fix with edit: "change X in Video 1 to Y, keep the rest of the frame unchanged", one change at a time.

## Prompt structure that works
References are numbered per type by upload order: Image 1, Video 1, Audio 1 (also written @img1). With one file "reference image" works; with two or more, numbers are required. One file can serve several roles ("appearance from Image 1, voice timbre references Audio 1"). Say what each sheet should NOT carry (pose, background).

```
Overview: 20 s, soft painted 2D look, exactly two people, one diner booth.
Image 1 = Mara (face, green coat only). Image 2 = Jun (face, grey hoodie). Audio 1 = Mara's voice timbre.
Shot 1 [0-4s]: wide, Jun slides into the booth on the right.
Shot 2 [4-8s]: close-up Mara. Mara says: "You're late again." Lip sync.
Shot 3 [8-13s]: two-shot, Jun pushes a paper bag across the table.
Shot 4 [13-20s]: slow push-in on the bag. No dialogue.
Sound: rain on glass, cutlery. No background music. English, neutral American accent.
Avoid: subtitles, on-screen text, extra people.
```
"One continuous take" for an unbroken shot. Avoid motions the model can't control, like rapid repeated head shakes.

## Consistency
Identity holds through references, but sheets leak pose and background unless excluded. Seed (fal only; Runway exposes no seed) makes drafts reproducible, unlike HappyWan. A single mood set at the top can escalate every beat; give each shot its own intensity.

## Audio
`Name says: "line"` plus "Lip sync". If no speech is wanted, write "No dialogue throughout the entire video", else it invents some. Music: leave open, specify, or "No background music". Declare language and accent once for the scene. For edits of dialogue add "keep the character's voice timbre and tone".

## Draft to final
Draft 480p, final 1080p; on fal reuse the seed so the final is close to the draft. Prime only for speed. Upscale cut segments only.

## Cost
Runway: 5 / 10 / 20 cr/s (480/720/1080p); Prime 6.8 / 14 / 28. Runway lists no separate input-video charge for wan3 and no price for its edit operation (check before using). fal: $0.05 / $0.10 / $0.20 per s; Prime $0.07 / $0.14 / $0.28; input reference video billed per second at the output rate. No launch discount on fal (HappyWan has one).

## Known failure modes
- Unstated cuts: the model picks its own shot count. Fix: timestamp every shot.
- Invented dialogue and music when not ruled out. Fix: explicit "No dialogue" / "No background music".
- Reference bleed of pose and background. Fix: "take only the face and outfit from Image N".
- Voice drift on dialogue edits. Fix: timbre clause.

## Our notes
None yet with Wan 3 itself. The HappyWan density lesson applies equally: a 20-beat 38 s take was too dense; keep to the 2-5 s per segment guidance and fewer beats than that if the action is complex. General rules: ambience + foley + scripted English in quotes, no music unless wanted, spell out outfits, "exactly two people".

## Sources
- Runway `get_model` wan3 / wan3-prime, read 2026-12-17.
- fal `get_model_schema`, `get_pricing`, `estimate_cost` for alibaba/wan-3.0*, read 2026-12-17.
- [Alibaba Cloud: Wan3.0 video generation prompt guide](https://help.aliyun.com/en/model-studio/wan3-video-generation-prompt-guide), modified 2026-11-25.
- [Magnific: How to write for Wan 3.0](https://www.magnific.com/blog/wan-3-0-prompt-guide/), 2026-09-07.
- [WaveSpeed: Wan 3.0 Prime vs standard](https://wavespeed.ai/blog/ai-comparisons/wan-3-0-prime-vs-standard/), updated 2026-12-08.
- [EvoLink: HappyWan vs Wan 3.0](https://evolink.ai/blog/happywan-vs-wan-3-0), 2026-12-11 (vendor page).

## Changelog
- 2026-12-17: created
