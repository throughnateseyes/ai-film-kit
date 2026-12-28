---
id: nano-banana-2.1
name: Nano Banana 2.1 (also nano-banana-2, nano-banana-2-lite)
maker: Google
type: image
family: Nano Banana (Gemini image)
where: "Runway: nano-banana-2.1, nano-banana-2, nano-banana-2-lite · fal: google/nano-banana-2.1, google/nano-banana-2.1/edit, fal-ai/nano-banana-2 (+/edit), google/nano-banana-lite (+/edit)"
cost_draft: "4 cr at 1K (2.1) or 4 cr flat (2-lite) (Runway)"
cost_final: "6 cr 2K / 12 cr 4K (2.1, Runway) · fal 2.1 billed in token units; fal-ai/nano-banana-2 $0.08/image"
best_for: "Continuing a project already tuned on 2.1; 2-lite for throwaway thumbnails"
avoid_for: "New work: nano-banana-3 costs the same at 1K-4K generate and adds masks, layers and better multi-turn consistency"
status: superseded by nano-banana-3
last_checked: 2026-12-17
---

# Nano Banana 2.1

Google's previous default Gemini image model (fal published it 2026-10-06), replaced by Nano Banana 3 in December 2026. Same price as NB3 for generation on Runway, so we only use it to match older frames.

## At a glance
| | |
|---|---|
| Inputs | text; up to 14 reference images. fal /edit also takes a video or PDF as context. No mask field: mark the region in the image and ask the model to remove the mark (unmarked pixels can still change). |
| Length | n/a (still) |
| Resolution & aspect | 1K, 2K, 4K; 1:8 to 8:1 incl. 16:9, 21:9 |
| Prompt limit | 45,000 chars (Runway); NB2 and 2-lite: 3,500 |
| Audio | none |
| Speed | Not measured. |

Variants: nano-banana-2 (Gemini 3.1 Flash Image): 512 / 1K / 2K / 4K at 5 / 7 / 11 / 16 cr, refs allowed, 3,500-char prompt; dearer than 2.1, no reason to use. nano-banana-2-lite: 4 cr flat, one size, refs allowed, sub-2 s on fal; fine for quick layout sketches.

## SOP: how to get a good, consistent result
Same as nano-banana-3: brief in sentences, refs named by order and role, sheet on every call, one change per edit, relative size edits.

## Prompt structure that works
Not researched in depth; NB3's skeleton applies.

## Consistency
Up to 14 refs; Google's NB2 spec was up to 4 characters and 10 objects at high fidelity (not re-verified). Multi-turn edits drift more than on NB3.

## Audio
No audio.

## Draft to final
Draft 1K (4 cr), final 2K (6 cr).

## Cost
Runway: 2.1 4 / 6 / 12 cr at 1K / 2K / 4K; nano-banana-2 5 / 7 / 11 / 16 cr; 2-lite 4 cr. fal: 2.1 in token units; fal-ai/nano-banana-2 $0.08/image.

## Known failure modes
Not researched in depth. No real mask editing.

## Our notes
None yet.

## Sources
- Runway get_model nano-banana-2.1, nano-banana-2, nano-banana-2-lite, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema google/nano-banana-2.1/edit, read 2026-12-17.
- [Nano Banana 3 launch, 9to5Google](https://9to5google.com/2026/12/08/nano-banana-3-launch/), 2026-12-08.

## Changelog
- 2026-12-17: created
