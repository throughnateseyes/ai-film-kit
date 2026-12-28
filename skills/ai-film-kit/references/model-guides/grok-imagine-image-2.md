---
id: grok-imagine-image-2
name: Grok Imagine Image 2.0
maker: xAI
type: image
family: Grok Imagine
where: "Runway: grok-imagine-image-2 (also grok-imagine-quality-mode, grok-imagine-image) · fal: xai/grok-imagine-image/v2.0/text-to-image, xai/grok-imagine-image/v2.0/edit"
cost_draft: "4 cr at 1K low (Runway) + 1 cr per ref"
cost_final: "8 cr at 2K medium (Runway) · fal token-billed"
best_for: "Fast, cheap polished stills and multi-ref edits with good text"
avoid_for: "More than 3 refs on Runway (fal allows 5); long prompts (2,500 chars)"
status: current
last_checked: 2026-12-17
---

# Grok Imagine Image 2.0

xAI's image model, announced 2026-08-07 as "Quality Mode"; ranked second behind gpt-image-2 on Arena text-to-image and editing at launch. Trained for photography, design and illustration.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 3 refs on Runway (+1 cr each); fal edit takes up to 5 |
| Length | Still |
| Resolution & aspect | 1K, 2K (fal also 1.5K); 1:2 to 2:1 incl. 19.5:9, 20:9, auto |
| Prompt limit | 2,500 chars |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
Not researched in depth. Draft 1K low, final 2K medium; pass the character sheet as a ref on every call; keep prompts tight because of the 2,500-char cap.

## Prompt structure that works
Not researched in depth. xAI says it plans typography and layout for dense multi-part visuals.

## Consistency
Keeps supplied references across generations and edits (xAI). Untested by us.

## Audio
No audio.

## Draft to final
1K low (4 cr) to 2K medium (8 cr).

## Cost
Runway: 4 / 6 cr (1K/2K low), 6 / 8 cr (1K/2K medium), +1 cr per reference image. fal: token-billed units.

## Known failure modes
Not researched in depth.

## Our notes
None yet.

## Sources
- Runway get_model grok-imagine-image-2; fal get_model_schema xai/grok-imagine-image/v2.0/edit, read 2026-12-17.
- [xAI: Grok Imagine Image 2](https://grok.com/news/grok-imagine-image-2), 2026-08-07.

## Changelog
- 2026-12-17: created
