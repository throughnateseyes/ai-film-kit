---
id: minimax-h3-image
name: MiniMax H3 Image
maker: MiniMax
type: image
family: MiniMax H3
where: "Runway: minimax-h3-image · fal: minimax/h3-image/text-to-image, minimax/h3-image/edit, minimax/h3-image/highspeed/text-to-image, minimax/h3-image/highspeed/edit"
cost_draft: "3 cr at 1K/2K standard with 0-1 refs (Runway)"
cost_final: "7 cr at 4K standard, rising with refs (up to 18 cr with 16 refs) (Runway) · fal token-billed"
best_for: "Many-reference compositing (16 refs) and cheap native 4K"
avoid_for: "Highspeed mode on Runway (costs more, not less); untested look"
status: current
last_checked: 2026-12-17
---

# MiniMax H3 Image

MiniMax's open-weight image model (2026-11-11): text-to-image, reference generation and editing with up to 16 refs, native 4K in under 10 s.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 16 refs; option `highspeed` |
| Length | Still |
| Resolution & aspect | 1K, 2K, 4K; auto, 3:1 to 1:3 (16 ratios). fal up to 20 MP |
| Prompt limit | 32,000 chars |
| Audio | None |
| Speed | 4K under 10 s; Highspeed 3-4x faster than mainstream models (MiniMax) |

## SOP: how to get a good, consistent result
Not researched in depth. Cite refs as "Image 1, Image 2" in upload order (fal schema). Pass only the refs a shot needs: each extra ref adds about 0.5-1 cr.

## Prompt structure that works
Not researched in depth.

## Consistency
16 refs; fal also takes up to 4 LoRAs. Untested by us.

## Audio
No audio.

## Draft to final
1K/2K standard for drafts (3 cr), 4K standard (7 cr) for keepers.

## Cost
Runway standard: 3 cr at 1K/2K, 7 cr at 4K with no refs; 16 refs push 1K to 14, 2K to 15, 4K to 18. Highspeed: 4 / 4 / 14 cr base, up to 18 / 18 / 27. fal: token-billed units.

## Known failure modes
Not researched in depth.

## Our notes
None yet.

## Sources
- Runway get_model minimax-h3-image; fal search_models, get_model_schema minimax/h3-image/edit, read 2026-12-17.
- [MiniMax: H3-Image blog](https://minimax.io/blog/minimax-h3-image), 2026-11-11.

## Changelog
- 2026-12-17: created
