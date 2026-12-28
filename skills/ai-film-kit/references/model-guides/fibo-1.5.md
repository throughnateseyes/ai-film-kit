---
id: fibo-1.5
name: FIBO 1.5
maker: Bria
type: image
family: Bria FIBO
where: "Runway: fibo-1.5, fibo-edit-1.5 · fal: bria/fibo-gen-1.5/text-to-image, bria/fibo-edit-1.5/edit (+ expand, virtual-try-on); newer bria/fibo-2/generate, bria/fibo-2/edit"
cost_draft: "5 cr at 1 MP (Runway)"
cost_final: "10 cr at 4 MP (Runway) · $0.04 (fal)"
best_for: "Commercially safe (licensed-data) frames with structured, reproducible control; outpainting and relighting on fal"
avoid_for: "Multi-character continuity (1 ref on Runway); stylized hand-drawn work (not tested)"
status: current
last_checked: 2026-12-17
---

# FIBO 1.5

Bria's licensed-data text-to-image model, built around long structured (JSON-like) captions for controllable, repeatable results. fal already lists FIBO 2.0 as newer.

## At a glance
| | |
|---|---|
| Inputs | Text + 1 reference image; generate and edit (fibo-edit-1.5 for edits, 4 refs on fal) |
| Length | Still |
| Resolution & aspect | 1K (1 MP) or 4K (4 MP); 1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9 |
| Prompt limit | 3,500 chars |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
Not researched in depth. Write prompts as labeled fields (subject, lighting, camera, palette, background) so a single field can change between shots.

## Prompt structure that works
Not researched in depth.

## Consistency
One ref only on Runway. fal fibo-edit-1.5 accepts up to 4.

## Audio
No audio.

## Draft to final
1 MP (5 cr) to 4 MP (10 cr).

## Cost
Runway: 5 cr (1 MP), 10 cr (4 MP); fibo-edit-1.5 5 cr. fal: $0.04 per image (gen 1.5, edit 1.5, FIBO 2).

## Known failure modes
Not researched in depth.

## Our notes
None yet.

## Sources
- Runway get_model fibo-1.5, list_models; fal search_models, get_pricing, read 2026-12-17.
- [Bria FIBO on Hugging Face](https://huggingface.co/briaai/FIBO) (search result only, not read).

## Changelog
- 2026-12-17: created
