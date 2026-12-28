---
id: magnific-style-transfer
name: Magnific Style Transfer
maker: Freepik (now branded Magnific)
type: image
family: Magnific
where: "Runway: magnific-style-transfer · fal: none"
cost_draft: "15 cr per image (Runway)"
cost_final: "15 cr per image (Runway)"
best_for: "Repainting an existing frame (composition locked) in the look of one style image, e.g. moving a 3D or photo blockout into the film's painted look"
avoid_for: "Generating new content; character continuity; cheap look exploration"
status: current
last_checked: 2026-12-17
---

# Magnific Style Transfer

Freepik's (now Magnific) style-transfer tool: takes a content image and a style image and repaints the content in that style. Edit-only, no text-to-image.

## At a glance
| | |
|---|---|
| Inputs | Exactly 2 images (content + style) plus text |
| Length | Still |
| Resolution & aspect | auto (follows the content image) |
| Prompt limit | 4,000 chars |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
Not researched in depth (Magnific docs could not be read this session). Use one fixed @look style frame for every shot so the whole film shares one style source; describe the content in the prompt so the model does not reinterpret faces.

## Prompt structure that works
Not researched in depth.

## Consistency
One style image per call; keep it identical across shots. Character identity comes only from the content image.

## Audio
No audio.

## Draft to final
Single tier; check a crop of faces before batch use.

## Cost
Runway 15 cr per image. Not on fal.

## Known failure modes
- Unknown how much it moves faces and proportions. Test on 2-3 frames first.

## Our notes
- Our rule from Nano Banana: restyling by editing keeps the old frame's style; generate fresh from an @look anchor. This tool is built for restyling, but test it against "generate fresh" before relying on it.

## Sources
- Runway get_model magnific-style-transfer; fal search_models (no listing), read 2026-12-17.
- [Magnific style transfer page](https://www.magnific.com/ai/style-transfer) (search result only, not read).

## Changelog
- 2026-12-17: created
