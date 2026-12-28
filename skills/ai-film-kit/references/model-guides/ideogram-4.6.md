---
id: ideogram-4.6
name: Ideogram 4.6 (and 4.5, Precise Edit, Vector, P-Image)
maker: Ideogram
type: image
family: Ideogram
where: "Runway: ideogram-4.6, ideogram-4.6-precise-edit, ideogram-4.5, ideogram-4.5-precise-edit, ideogram-vector, ideogram-vectorize, p-image-ideogram · fal: ideogram/v4.6, ideogram/v4.6/edit, ideogram/vector/text-to-vector, ideogram/vector/image-to-vector (4.5 superseded)"
cost_draft: "1 cr very_low, 3 cr low (Ideogram 4.6, Runway) · 1 cr (P-Image)"
cost_final: "6 cr medium, 10 cr high at 2K/4K (Runway) · fal token-billed, Runware lists from $0.008"
best_for: "Title cards, signs, posters and any frame with exact text; masked precise edits; transparent-background props"
avoid_for: "Painterly film frames where text is not the point; 4.5 high (25 cr, superseded)"
status: current
last_checked: 2026-12-17
---

# Ideogram 4.6 (and 4.5, Precise Edit, Vector, P-Image)

Ideogram's typography-first model; 4.6 released 2026-11-19 with better character consistency and exact color matching than 4.5, and native 4K. For us: titles, in-world signage and clean prop cut-outs.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 5 reference images; generate and edit. Options: quality, magicPrompt, seed, size, transparentBackground |
| Length | Still |
| Resolution & aspect | 2K or 4K; auto, 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 5:4, 4:5, 2:1, 1:2 |
| Prompt limit | 10,000 chars |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
1. Quote all text; turn magicPrompt off when wording or layout must be exact.
2. For a character, pass a clean head-and-shoulders portrait on a plain backdrop as image 1 and spend the prompt on the new scene.
3. Draft at very_low (1 cr), finish at medium or high; fix details with 4.6 Precise Edit plus a mask instead of regenerating.

## Prompt structure that works
Scene, then quoted copy with type hierarchy, then keep clauses. For style matching: "in the exact flat style and palette of image 1".

## Consistency
Reference image carries the character; without one, two prompts give two different people. Name kept features by category (glasses, earrings), give each character a separate action. Seed is exposed.

## Audio
No audio.

## Draft to final
very_low/low for layout, then same prompt and seed at medium/high.

## Cost
Runway 4.6 and 4.6 Precise Edit: 1 / 3 / 6 / 10 cr (very_low/low/medium/high). 4.5: 1 / 4 / 8 / 25 cr. P-Image (text only, 1K-2K): 1-4 cr. Vector: 14 / 17 / 22 cr, 35 with refs; Vectorize 11 cr. fal: token-billed units, per-image not shown.

## Known failure modes
- Two people blend without separate refs and actions.
- Not researched in depth for painterly looks.

## Our notes
None yet.

## Sources
- Runway get_model ideogram-4.6, ideogram-4.5, ideogram-vector, p-image-ideogram; list_models; fal search_models and get_model_schema, read 2026-12-17.
- [Runware: Ideogram 4.6 character consistency](https://runware.ai/docs/models/ideogram-4-6/guides/character-consistency), read 2026-12-17.

## Changelog
- 2026-12-17: created
