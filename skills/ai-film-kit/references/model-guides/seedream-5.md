---
id: seedream-5
name: Seedream 5.0 (incl. 5.0 Pro, 5.0 Flash and their Layers)
maker: ByteDance (Seed)
type: image
family: Seedream
where: "Runway: seedream-5, seedream-5-pro, seedream-5-flash, seedream-5-pro-layers, seedream-5-flash-layers · fal: bytedance/seedream/v5/pro/{text-to-image,edit,layerize}, bytedance/seedream/v5/flash/{text-to-image,edit,layerize}, bytedance/seedream/v5/lite/{text-to-image,edit}, bytedance/seedream/v5/pro/us/{text-to-image,edit}"
cost_draft: "2 cr per image on 5.0 Flash at 1K or 2K (Runway) · $0.027 (fal Flash)"
cost_final: "9 cr at 2K on 5.0 Pro, 4 cr on 5.0 (2K/3K) (Runway) · $0.0675 (fal Pro)"
best_for: "Pro: dense layouts and in-image text in many languages, region-precise edits, web-grounded prompts. seedream-5: up to 14 refs and 3K output"
avoid_for: "Character and look frames for films: Seedream 5.5 is newer, cheaper and more natural"
status: "superseded by seedream-5.5 for most film work"
last_checked: 2026-12-17
---

# Seedream 5.0 family (5.0, Pro, Flash, Layers)

The previous Seedream generation, still live on Runway and fal. Pro is ByteDance's "deep-thinking" design model (strong text in 14 languages, structured layouts, region-precise edits); Flash is the budget tier. For our films Seedream 5.5 replaces them; keep 5.0 for its two unique limits: 14 refs and 3K on seedream-5.

## At a glance
| | |
|---|---|
| Inputs | text + refs: seedream-5 up to 14, Pro and Flash up to 10. Layers variants: exactly 1 source image |
| Length | n/a (still image) |
| Resolution & aspect | seedream-5: 2K, 3K. Pro: 1K, 2K. Flash: 1K, 2K. Ratios 1:1 to 21:9 (Pro has no 21:9) |
| Prompt limit | 3,500 chars (5.0, Flash), 4,000 (Pro, Layers) on Runway |
| Audio | No audio |
| Speed | Flash is the fast tier; not measured by us |

Extra settings: grounding (web search for real facts) on seedream-5 and Pro; transparent background on Pro and Flash with at most 1 ref.

## SOP: how to get a good, consistent result
Not researched in depth. Use the Seedream 5.5 SOP: one job per numbered ref, change first then keep-list, full sentences not keyword stacks, quoted on-image text. Use Pro only for poster or title-card text and layout; Flash for cheap layout tests.

## Prompt structure that works
Same as 5.5: type and use, subject, scene and light, camera and look, text and limits.

## Consistency
Not researched in depth. Same ref-binding rules as 5.5. seedream-5's 14 ref slots help a big ensemble shot.

## Audio
No audio.

## Draft to final
Flash 1K (2 cr) to check layout, then Pro 2K (9 cr) or switch to Seedream 5.5 2K (4 cr).

## Cost
Runway: seedream-5 4 cr flat; Pro 5 cr at 1K, 9 cr at 2K; Flash 2 cr; Pro Layers 3 cr at 1K/1.5K, 5 cr at 2K or auto; Flash Layers 2 cr. fal: Pro $0.0675, Flash $0.027, Pro layerize $0.03375, Flash layerize $0.027 per image (Lite not priced).

## Known failure modes
Not researched in depth. Expect the 5.5 list (bent lines, tiny-text drift), with a glossier, more "AI" skin and light than 5.5.

## Our notes
None yet.

## Sources
- Runway get_model seedream-5, seedream-5-pro, seedream-5-flash, seedream-5-pro-layers, seedream-5-flash-layers, read 2026-12-17.
- fal search_models and get_pricing for bytedance/seedream/v5/*, read 2026-12-17.
- [ByteDance Seed: Introducing Seedream 5.0 Pro](https://seed.bytedance.com/en/blog/beyond-generation-it-understands-design-introducing-seedream-5-0-pro?df=ai_if), not fetched (title only).
- [Luma: Seedream 5.5 complete guide](https://lumalabs.ai/learning-center/articles/seedream-5-5-complete-guide), 2026-11-25 (5.5 vs 5.0 Pro comparison).

## Changelog
- 2026-12-17: created
