---
id: flux-3-image
name: FLUX 3 Image (and FLUX.2 max, FLUX.2 klein)
maker: Black Forest Labs
type: image
family: FLUX
where: "Runway: flux-3-image, flux-2-max, flux-2-klein · fal: blackforestlabs/flux-3/text-to-image (superseded by blackforestlabs/flux-3.1/text-to-image, /edit-image, /fast/*), fal-ai/flux-2-max (+ /edit), fal-ai/flux-2/klein/9b and /4b (+ /edit, LoRA)"
cost_draft: "1 cr (FLUX.2 klein, Runway) · 6-7 cr at 1K (FLUX 3) · $0.015 (fal FLUX 3.1 Fast)"
cost_final: "14 cr at 2K, 81 cr at 4K (FLUX 3, Runway) · $0.03 FLUX 3.1 / $0.048 FLUX 3 (fal)"
best_for: "Photoreal or graphic frames with many refs (10) and precise layout; fal FLUX 3.1 for bounding-box placement"
avoid_for: "4K on Runway (81 cr); soft hand-drawn looks without a style ref; anything needing negative prompts or seeds"
status: current
last_checked: 2026-12-17
---

# FLUX 3 Image (and FLUX.2 max, FLUX.2 klein)

Black Forest Labs' image model released 2026-10-01, with native 2K/4K, up to 10 references and strong typography. On fal it is already superseded by FLUX 3.1. FLUX.2 max (8 refs) and klein (4 refs, 1 cr) are the older, cheaper siblings.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 10 refs (FLUX 3), 8 (FLUX.2 max), 4 (klein). Generate and edit |
| Length | Still |
| Resolution & aspect | FLUX 3: 512/768 sq, 1K, 2K, 4K; auto plus 21:9 to 1:2 (15 ratios). FLUX.2: 0.6-4 MP, 7 ratios incl. 21:9 |
| Prompt limit | 4,000 chars (all three on Runway) |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
1. Draft on klein (1 cr) or FLUX 3 at 1K (7 cr); final on FLUX 3 2K (14 cr). Never 4K on Runway; upscale instead.
2. Assign each ref a role ("image 1: character, image 2: style").
3. Say everything as positive statements: no negative prompt, no seed, and prompt expansion always runs (Runware guide).

## Prompt structure that works
Subject, action, location, composition, then style. The action clause matters most: "a man pouring coffee at a kitchen island, both hands on the pot" beats "a man at a kitchen island".

## Consistency
Up to 10 refs hold a face or product across scenes. fal FLUX 3.1 edit adds `bounding_boxes` to keep, move or place objects. Not tested by us.

## Audio
No audio.

## Draft to final
klein or FLUX 3 1K for drafts, FLUX 3 2K for keepers; prompt and refs carry over.

## Cost
Runway: FLUX 3 6 cr (512/768 sq), 7 (1K), 14 (2K), 81 (4K). FLUX.2 max 7 (0.6-1 MP), 10 (2 MP), 16 (4 MP). klein 1 (to 1 MP), 2 (2 MP). fal: FLUX 3.1 $0.03, 3.1 Fast $0.015, FLUX 3 $0.048, FLUX.2 max $0.07/MP, klein 9B $0.006/MP, 4B $0.005/MP.

## Known failure modes
- Short prompts get filled with choices you did not make (forced expansion). Write full prompts.
- No negative prompt: "no text" may not hold; phrase as "blank walls, unlabeled boxes".
- Not researched in depth for illustration looks.

## Our notes
None yet.

## Sources
- Runway get_model flux-3-image, flux-2-max, flux-2-klein; fal search_models and get_pricing, read 2026-12-17.
- [Runware: FLUX 3 Image prompting guide](https://runware.ai/docs/models/bfl-flux-3-image/guides/prompting), read 2026-12-17.

## Changelog
- 2026-12-17: created
