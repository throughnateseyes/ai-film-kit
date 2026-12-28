---
id: muse-image-2
name: Muse Image 2
maker: Meta
type: image
family: Muse
where: "Runway: muse-image-2 (also muse-image) · fal: meta/muse-image-2, meta/muse-image-2/edit"
cost_draft: "1 cr per image (Runway) · $0.01 (fal)"
cost_final: "1 cr per image (Runway) · $0.01 (fal)"
best_for: "Cheapest ref-capable option: 10 refs and 32k-char prompts for 1 cr; bulk continuity drafts and shootouts"
avoid_for: "Jobs needing a set resolution tier (no size control on Runway); untested look for hand-drawn work"
status: current
last_checked: 2026-12-17
---

# Muse Image 2

Meta Superintelligence Labs' second image model (Muse Image launched 2026-07-07; the Muse Image 2 release date is unverified). Runway's cheapest model that takes reference images: 1 cr with up to 10 refs.

## At a glance
| | |
|---|---|
| Inputs | Text + up to 10 refs; generate and edit |
| Length | Still |
| Resolution & aspect | auto, 21:9 to 9:21 (11 ratios); no size option on Runway. fal accepts custom ratio 1:4 to 4:1 |
| Prompt limit | 32,000 chars |
| Audio | None |
| Speed | Not measured |

## SOP: how to get a good, consistent result
Not researched in depth. Use it as the first leg of a shootout: same refs and prompt as your GPT Image or Nano Banana call, compare at 1 cr before spending more.

## Prompt structure that works
Not researched in depth. Meta claims faithful instruction following and accurate small text.

## Consistency
10 refs combine subjects, settings and lighting (fal description). Untested by us.

## Audio
No audio.

## Draft to final
Single tier; upscale keepers.

## Cost
Runway 1 cr/image. fal $0.01/image (generate and edit).

## Known failure modes
Not researched in depth.

## Our notes
None yet.

## Sources
- Runway get_model muse-image-2; fal search_models, get_model_schema, get_pricing, read 2026-12-17.
- [Meta: Introducing Muse Image](https://about.fb.com/news/2026/07/introducing-muse-image/), 2026-07-07 (search result only, not read).

## Changelog
- 2026-12-17: created
