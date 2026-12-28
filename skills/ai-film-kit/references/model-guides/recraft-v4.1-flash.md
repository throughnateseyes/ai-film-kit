---
id: recraft-v4.1-flash
name: Recraft V4.1 Flash (and V4.1 Vector)
maker: Recraft
type: image
family: Recraft
where: "Runway: recraft-v4.1-flash, recraft-v4.1-vector · fal: recraft/v4.1/flash/v2/text-to-image, fal-ai/recraft/v4.1/text-to-image, fal-ai/recraft/v4.1/pro/text-to-image, fal-ai/recraft/v4.1/text-to-vector, recraft/v4/style/text-to-image (style refs)"
cost_draft: "1 cr per image (Runway Flash) · $0.007 (fal Flash V2)"
cost_final: "1 cr (Runway Flash, 1K only) · $0.035 V4.1 / $0.21 V4.1 Pro 2K / $0.035 V4 Styles with refs (fal) · Vector 8 cr (Runway) / $0.08 (fal)"
best_for: "Cheap, fast look development for hand-drawn, paper-grain, flat-color illustration that reads least 'AI'; palette-locked style frames and reference sheets"
avoid_for: "Anything that needs a reference image on Runway (character, prop or set continuity), edits, photoreal frames, finals above 1K"
status: current
last_checked: 2026-12-17
---

# Recraft V4.1 Flash (and V4.1 Vector)

Recraft's fast, design-first raster model. In our pipeline it is the look-development and style-frame engine: 1 credit for a sketchy, hand-drawn, paper-grain image with an old '90s feel. It is text-only on Runway, so it sets a look; other models carry continuity. V4.1 Vector is the same family returning editable SVG for logos, titles and props, not film frames.

## At a glance
| | |
|---|---|
| Inputs | Text only on Runway (get_model 2026-12-17). No reference images, no edit. Options: `colors` (up to 10 preferred colors) and `backgroundColor` |
| Length | Still image |
| Resolution & aspect | 1K raster only (Recraft docs). Runway ratios: 1:1, 2:1, 1:2, 3:2, 2:3, 4:3, 3:4, 5:4, 4:5, 6:10, 14:10, 10:14, 16:9, 9:16. Vector: 1:1, 4:3, 3:4, 16:9, 9:16 |
| Prompt limit | 10,000 characters (Runway and Recraft docs). Earlier words get more weight |
| Audio | None |
| Speed | About 1.1 s per image (Recraft docs for Flash V2) |

## SOP: how to get a good, consistent result
1. Write a style block once (medium, line, color, texture) and paste it unchanged at the top of every prompt. Medium first: "A hand-drawn illustration of..." sets the format before the scene (Runware guide).
2. Fill `colors` with the film's palette (up to 10 hex/RGB values) and `backgroundColor` if the frame has a flat ground. This is the only palette lock the model has, and our colors drifted without it.
3. Describe every wardrobe item and prop with its exact color and type in every prompt ("charcoal-black upright piano", "faded red hoodie with white drawstrings"). No refs means the prompt is the only memory.
4. Generate 4-8 variants at 1 cr each, pick a winner, and use it as the @look anchor or reference sheet input for a ref-capable model (Nano Banana 3, Seedream 5.5, GPT Image 2.6) for every continuity shot.
5. If you need a reference-driven Recraft look, use fal `recraft/v4/style/text-to-image` with 1-10 style images (your best Flash frames), `style_match: precise` for close matching, `flexible` for vibe. This is V4, not V4.1, so test that the look carries before committing.
6. Upscale finals (Flash is 1K) or re-render the keeper on fal V4.1 Pro (2K, $0.21) with the same prompt.

## Prompt structure that works
Recraft: "you define drawing logic, not camera logic". Name the medium, line behaviour and texture; avoid stacking adjectives. Quote any on-screen text. Short prompts (3-6 words) give interpretive variety; long structured prompts give control.

```
[Medium] Hand-drawn 2D illustration, soft painted color, no hard outlines, slightly irregular pencil lines in warm brown, subtle paper grain, gentle watercolor-style shading, natural proportions.
[Scene] <who, doing what, where>, <time of day, light direction>.
[Characters] <name>: <age, hair, exact clothes with colors>. Exactly <N> people.
[Props/set] <exact object types and colors>.
[Framing] <wide/medium/close>, eye level, <left/right placement>.
[Exclusions] no readable signs, no text, no gradients.
```
Phrases that help: "slightly irregular hand-drawn outlines", "subtle, delicate paper-like grain", "gentle watercolor-style shading", "loose watercolor washes with visible paper texture", "limited color palette of X, Y and Z". Vector prompts: "Flat colors only, no gradients, shadows, or texture".

## Consistency
- Runway: none beyond text and `colors`. No seed exposed. Expect drift in colors and object types between calls.
- fal V4 Styles: 1-10 style refs or a saved `style_id` holds the rendering style, not a specific character's face.
- Characters: lock them by making a Recraft character sheet, then passing it as a reference to an editor/generator that accepts refs.

## Audio
No audio.

## Draft to final
Draft and final are the same tier on Runway (1 cr, 1K). For delivery: fal V4.1 ($0.035) or V4.1 Pro ($0.21, up to 2048 px) with the same prompt, or upscale the 1K frame. The look carries well into Kling as a start frame (our pilot).

## Cost
- Runway: Flash 1 cr/image; Vector 8 cr/image (get_model 2026-12-17).
- fal: Flash V2 $0.007; V4.1 $0.035; V4.1 Pro $0.21; V4.1 Vector $0.08; V4 Styles (with refs) $0.035 (get_pricing 2026-12-17).

## Known failure modes
- Colors and object types drift (royal blue hoodie, cream bench, upright vs grand). Fix: `colors` option plus exact color/type words each time.
- Unquoted words become scene content. Quote text, or say "no text" for film frames.
- Short prompts let it choose angle and light. Use the structured skeleton when framing matters.
- Flash ignores style, negative prompt and text layout params (Recraft docs: "Raster only, no styles"). Put exclusions in plain words.
- Vector output is clean geometry, not painterly: never use it for film stills.

## Our notes
- 1 cr, text only, NO reference images. Sketchy hand-drawn, flat color, paper grain, warm-brown lines; an old '90s feel.
- Describe clothes and props exactly as drawn, because refs can't be passed. Colors drifted (hoodie royal blue; bench cream instead of black; upright vs grand piano), so state them every time.
- A Kling 4.5 pilot (8 s, 480p) held this Recraft hand-drawn look very well with characters on-model.
- For a soft painted look with natural proportions that doesn't read as glossy AI, this was our closest match.

## Sources
- Runway get_model recraft-v4.1-flash / recraft-v4.1-vector, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema (recraft/v4.1/flash/v2, recraft/v4/style), read 2026-12-17.
- [Recraft V4.1 Flash API reference](https://www.recraft.ai/docs/api-reference/models/recraft-v4-1-flash) (Flash V2 released Nov 2026), read 2026-12-17.
- [Recraft styles API](https://www.recraft.ai/docs/api-reference/styles), read 2026-12-17.
- [Prompting with Recraft V4](https://www.recraft.ai/docs/prompt-engineering-guide/prompting-with-recraft-v4), read 2026-12-17.
- [Runware: Recraft V4.1 prompting guide](https://runware.ai/docs/models/recraft-v4-1/guides/prompting), read 2026-12-17.

## Changelog
- 2026-12-17: created
