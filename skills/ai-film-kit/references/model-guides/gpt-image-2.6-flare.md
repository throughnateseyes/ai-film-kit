---
id: gpt-image-2.6-flare
name: GPT Image 2.6 Flare (and Sunburst, 2.5, gpt-image-2)
maker: OpenAI
type: image
family: GPT Image
where: "Runway: gpt-image-2.6-flare, gpt-image-2.6-sunburst, gpt-image-2.5-flare, gpt-image-2.5-sunburst, gpt-image-2 · fal: openai/gpt-image-2.6/flare/text-to-image, openai/gpt-image-2.6/flare/edit, openai/gpt-image-2.6/sunburst/text-to-image, openai/gpt-image-2.6/sunburst/edit, openai/gpt-image-2 (+ /edit)"
cost_draft: "2 cr for 16:9 at 1K low (2.6 Flare, Runway); 1-2 cr at 1K low/medium on 2.5 Flare; +1 cr per reference image"
cost_final: "6 cr for 16:9 at 2K high, 11 cr at 4K high (2.6, Runway) + 1 cr per ref · fal billed by OpenAI tokens ($30/M image output tokens)"
best_for: "Reference-driven edits and continuity frames (up to 16 refs), exact on-screen text, multi-round 'change only X' edits (Sunburst)"
avoid_for: "First-pass look development for a hand-drawn film (default look is polished); cheap bulk exploration (Recraft, Muse are 1 cr)"
status: current
last_checked: 2026-12-17
---

# GPT Image 2.6 Flare (and Sunburst, 2.5, gpt-image-2)

OpenAI's current image family (2.6 released 2026-11-04). It comes in two models with identical inputs and Runway prices: Flare, the smaller, faster default, and Sunburst, the larger base model for detail and precise multi-round edits. For us it is the reference-heavy workhorse: up to 16 refs, strong text and strict "keep everything else" edits.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 16 reference images (PNG, JPEG, WebP; +1 cr each per output). Generate and edit. fal edit adds `mask_url` and `markup_image_url` (arrows/circles drawn on a transparent PNG) |
| Length | Still; also animated GIF (2-16 frames) via `outputFormat: gif` |
| Resolution & aspect | 1K, 2K, 4K. Ratios 21:9, 16:9, 3:2, 4:3, 5:4, 1:1, 4:5, 3:4, 2:3, 9:16. Transparent background supported |
| Prompt limit | 32,000 chars on 2.6; 3,500 on 2.5 and gpt-image-2 (Runway get_model) |
| Audio | None |
| Speed | Flare fastest reported about 6 s at low quality; Sunburst has "longer generation times" (OpenAI, not quantified) |

## Flare vs Sunburst, and the tiers
- **Flare**: "the smaller model for workflows where speed matters most". Use for drafts, single generations, most edits.
- **Sunburst**: "the base model for workflows that need more detail or precise edits", tuned so subject and composition survive many rounds of revision. Use when a frame needs 3+ successive edits, dense small detail, or the identity must not move.
- Same price on Runway and the same OpenAI token rates. Test both on your own shot; OpenAI publishes no head-to-head.
- **Quality** controls render detail (texture, small lettering). Runway 2.6 exposes low / medium / high only. Runway 2.5 also exposes xhigh and max. fal 2.6 exposes all six (auto, low, medium, high, xhigh, max).
- **Complexity** (planning before render, default high) is not exposed on Runway; on fal it is `reasoning_effort`. Low for one-detail edits, high for dense text or open briefs.
- **2.5** (2026-09-08): same two-model split, cheaper medium tier on Runway, 3,500-char prompts, no GIF/SVG.
- **gpt-image-2**: deprecated 2026-11-10, API shutdown 2027-02-10. Its high tier costs 17 cr at 16:9 1K. Do not start new work on it.

## SOP: how to get a good, consistent result
1. Build refs first: character sheet(s), set plate, and one @look style frame (Recraft or Seedream). Name every file's role in the prompt.
2. Draft on 2.6 Flare, 1K, low (2 cr at 16:9) to check composition and who-is-where.
3. Lock composition, then render 2K high (6 cr at 16:9) for the keeper.
4. For fixes, pass the keeper back as image 1 and change one thing per call, listing what must not change. Switch to Sunburst if Flare starts moving faces or hands on repeat edits.
5. Pass every character's sheet on every call that shows them, even edits.
6. Prefer 16:9 or 21:9: on Runway, wide ratios cost less than square (1:1 high 4K is 19 cr, 16:9 is 11 cr).

## Prompt structure that works
Lead with subject, use, composition and ratio; use labeled sections; number the images and state each one's role. Quote all on-screen text, say how many times it appears, and add "No extra text".

```
Image 1: Mara character sheet (identity, outfit). Image 2: Theo character sheet. Image 3: style frame (palette, line, texture only). Image 4: café set plate.
Scene: Mara (image 1) sits left at the window table, Theo (image 2) stands right holding two cups. Exactly two people.
Style: match image 3: soft painted color, no hard outlines, paper grain, natural proportions. Not glossy, no cinematic grading.
Camera: medium-wide, eye level, 16:9, keep the window on the left.
Keep: faces, hair, outfits exactly as in the sheets. Do not redesign the characters.
Exclusions: no readable signs, no extra text.
```
Edit form: "Change only <X>. Do not change her face, facial features, skin tone, body shape, pose, identity, background, camera angle or framing."

## Consistency
- Generate a character reference once, then feed that output in for every later scene and add "Do not redesign the character" (OpenAI guide).
- Restate critical traits when results drift; "same style as before" helps but is not enough alone.
- Give the style image a narrow role ("palette and texture only") so it does not override the character sheet.
- Sunburst holds identity across long edit chains better than Flare (fal and OpenAI positioning).

## Audio
No audio.

## Draft to final
Draft: 2.6 Flare 1K low (2 cr) or 2.5 Flare 1K medium (2 cr at 16:9). Final: same model, 2K high; prompt and refs carry over directly. 4K high (11 cr at 16:9) only for hero frames; otherwise upscale.

## Cost
- Runway 2.6 Flare = Sunburst (credits at 16:9 / 1:1): low 1K 2/5, 2K 3/8, 4K 5/9; medium 1K 4/9, 2K 5/13, 4K 9/16; high 1K 5/11, 2K 6/16, 4K 11/19. +1 cr per reference image per output; SVG output +50 cr; GIF 2-12 cr by frames and quality.
- Runway 2.5 (16:9): low 1, medium 2-3, high 5-11, xhigh 8-19, max 17-43 by size.
- Runway gpt-image-2 (16:9): high 17 / 24 / 43 cr at 1K/2K/4K.
- fal: token-billed at OpenAI rates ($5/M text in, $8/M image in, $30/M image out); the pricing tool returns no per-image figure.

## Known failure modes
- Default look is clean and polished, which reads as AI. Fix: a style reference with a stated role plus "not glossy, no cinematic lighting or dramatic color grading".
- Small fixes can alter nearby hands and objects. Fix: go back to the previous image, or switch to Sunburst with low complexity (fal).
- Mixed wardrobe between two people. Fix: one sheet per person, numbered, and "exactly two people".
- SVG cannot be an edit input; edits need raster.

## Our notes
- Not yet used on a film. General lessons that apply: image models ignore size numbers, people in frame are the ruler, so use relative edits ("30% narrower"); pass the sheet on every call that shows a person; never restyle by editing, generate fresh from the @look anchor.

## Sources
- Runway get_model and list_models for all five ids, read 2026-12-17.
- fal search_models, get_model_schema (2.6 flare/edit, sunburst/text-to-image), get_pricing, read 2026-12-17.
- [OpenAI: GPT Image 2.6 prompting guide](https://developers.openai.com/api/docs/guides/image-prompting?model=gpt-image-2.6), read 2026-12-17.
- [Layer3 Labs: GPT Image 2.6 Sunburst vs Flare](https://www.layer3labs.io/guides/gpt-image-2-6-explained) (updated 2026-12-09, dates of releases and deprecations), read 2026-12-17.
- [The New Stack: GPT Images 2.5 Sunburst and Flare](https://thenewstack.io/gpt-images-2-5-sunburst-flare), 2026-09-10.
- [AI Tools Recap: Flare vs Sunburst](https://aitoolsrecap.com/Comparisons/gpt-image-26-flare-vs-sunburst-2026), 2026-11-08.
- [PromptZone: consistent editorial illustrations with GPT Image 2.6](https://www.promptzone.com/sarah_wilson_487421a7b381/gpt-image-26-a-practical-workflow-for-consistent-editorial-illustrations-1abc), 2026-11-18.

## Changelog
- 2026-12-17: created
