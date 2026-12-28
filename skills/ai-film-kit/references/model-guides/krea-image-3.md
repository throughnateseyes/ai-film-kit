---
id: krea-image-3
name: Krea Image 3 (Krea 3)
maker: Krea
type: image
family: Krea
where: "Runway: krea-image-3 · fal: krea/v3/text-to-image, krea/v3/edit, krea/v3/trainer (LoRA), krea/v3/text-to-image/lora"
cost_draft: "6 cr per image at 2K (Runway)"
cost_final: "6 cr (Runway) · $0.025/MP on fal (about $0.10 at 2048x2048)"
best_for: "Fast edits that keep characters and products consistent (8 refs); a trained character/style LoRA on fal"
avoid_for: "Dense small text; jobs where the reference must not be copied verbatim"
status: current
last_checked: 2026-12-17
---

# Krea Image 3 (Krea 3)

Krea's in-house image model (technical report 2026-11-03), built mainly as a fast editor: production edits in under 8 s, native 2K training for fabric, hair and skin detail. Krea's earlier FLUX.1 Krea was tuned against the plastic "AI look", which makes this a candidate for least-AI realism, but we have not tested it.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 8 refs; generate and edit. Runway option `thinkingLevel` minimal / medium / high |
| Length | Still |
| Resolution & aspect | 2K only on Runway; auto, 1:1 to 21:9 |
| Prompt limit | 5,000 chars |
| Audio | None |
| Speed | Under 8 s for edits (Krea) |

## SOP: how to get a good, consistent result
Not researched in depth. On fal, cite refs as <image-1>, <image-2>; use `negative_prompt`; use `regions` (bounding boxes, high or ultra reasoning) to edit one area and keep the rest. For a recurring character or painted style, train a Krea 3 LoRA on fal.

## Prompt structure that works
Not researched in depth.

## Consistency
8 refs; Krea says identity preservation is good but not perfect, and the model sometimes copies the reference directly.

## Audio
No audio.

## Draft to final
Single 2K tier on Runway; use minimal thinking for drafts, high for hard edits.

## Cost
Runway 6 cr/image. fal $0.025 per megapixel (generate and edit).

## Known failure modes
- Very dense small text still imperfect.
- Sometimes pastes the reference instead of re-posing it: ask for a new pose and angle explicitly.

## Our notes
None yet.

## Sources
- Runway get_model krea-image-3; fal search_models, get_model_schema krea/v3/edit, get_pricing, read 2026-12-17.
- [Krea 3 technical report](https://www.krea.ai/blog/krea-3-technical-report), 2026-11-03.

## Changelog
- 2026-12-17: created
