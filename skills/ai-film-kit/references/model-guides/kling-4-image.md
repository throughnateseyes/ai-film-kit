---
id: kling-4-image
name: Kling Image 4.0
maker: Kuaishou (Kling AI)
type: image
family: Kling
where: "Runway: kling-4-image · fal: kling/v4/text-to-image, kling/v4/image-to-image"
cost_draft: "7 cr at 2K (Runway) · $0.063/image (fal list)"
cost_final: "10 cr at 4K, 16 cr at 8K (Runway) · $0.063/image list (fal; per-resolution rate not shown)"
best_for: Photoreal stills, native 4K/8K plates, consistent sets via series mode (up to 10 linked images), layouts with lots of readable text.
avoid_for: Soft painted or hand-drawn looks (it reads "super AI" for us), crowd scenes, precise edits of an existing frame (use nano-banana-3).
status: current
last_checked: 2026-12-17
---

# Kling Image 4.0

Kling's image model (Nov 2026): native 2K/4K/8K, up to 10 reference images, a series mode that returns up to 10 consistent frames from one call, and strong text rendering. In our pipeline it lost the look tests to Seedream and Recraft; keep it for photoreal plates and series/storyboard sets.

## At a glance
| | |
|---|---|
| Inputs | text, up to 10 reference images (Runway and fal). fal image-to-image also takes elements (up to 7, frontal + 1-3 angle views; images + elements max 10). |
| Length | n/a. fal: 1-9 independent images, or `result_type: series` with 2-10 linked images (or "auto"). |
| Resolution & aspect | 2K, 4K, 8K. auto, 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9. |
| Prompt limit | 50,000 characters (Kling site: 15,000 tokens). On fal, with 8+ images/elements the limit drops to 10,000 English characters. |
| Audio | No audio. |
| Speed | Not measured by us. |

## SOP: how to get a good, consistent result
1. Decide if it is the right model: photoreal or text-heavy frames, yes; our painted/storybook looks, no.
2. Pass the character sheet(s) as references and name them in the prompt (@Image1 is ...).
3. Write the subject, action, setting, then the camera/realism phrase. For people, give age, face shape, eye shape, hair, marks, clothing; avoid "refined features".
4. For storyboards or scene sets on fal, use series mode and ask for independent frames, not a grid.
5. Generate at 2K; only re-run at 4K/8K for the frame you keep (a new generation, not an upscale).

## Prompt structure that works
Kling's own pattern: style and aspect > character descriptions or @references > numbered frames or the single scene > consistency requirements. For groups, count the people and give each one position, outfit, action and gaze. For realism, Kling suggests phone-style cues ("shot on phone, candid"). Add our standing fixes:

```
16:9, soft painted illustration, no outlines, natural proportions, matte finish, not glossy.
@Image1 is Mara (short black bob, mustard wool coat). @Image2 is the piano shop.
Mara stands at screen left beside ONE upright piano at screen right. Exactly one piano, one keyboard.
Background: diverse crowd, softly out of focus. No readable signs, no text.
```

## Consistency
Series mode keeps a character and set stable across up to 10 frames in one call; outside it, pass the same refs every time. For character sheets, ask for front, side and back full-body views plus face close-ups on plain white. Elements (fal) hold faces better than loose images.

## Audio
No audio.

## Draft to final
Draft at 2K (7 cr). Higher tiers are new generations, so lock the composition first, then re-run the winner at 4K/8K, or upscale the 2K. For animation, 2K is enough as a video start frame (video models output 1080p).

## Cost
- Runway: 2K 7 cr, 4K 10 cr, 8K 16 cr per image.
- fal: $0.063 per image (list; the pricing tool returns one rate for both endpoints).

## Known failure modes
- Glossy "AI" finish and harder linework: ask for matte, soft painted, no outlines; or use Seedream/Recraft for stylized looks.
- Merges two similar objects (two pianos into one shared keyboard): count objects and place them on screen sides.
- Crowds come out sharp and mostly East Asian: "diverse crowd, softly out of focus".
- Gibberish signage: "no readable signs" unless you give exact text.
- Collage when you wanted one image: say "a single image".

## Our notes
- 2K = 7 cr. Two-character music-scene tests came out "super AI": glossy, harder linework; merged two pianos into one shared keyboard; crowd sharp and mostly East Asian unless told "diverse crowd, softly out of focus"; gibberish signs ("no readable signs").
- Defaults drift glossy and inked; ask for soft painted, no outlines, natural proportions if that is the look.

## Sources
- Runway `get_model` kling-4-image (provider tool), read 2026-12-17.
- fal `get_model_schema` and `get_pricing` for kling/v4/text-to-image and kling/v4/image-to-image (provider tool), read 2026-12-17.
- [Kling Image 4.0 User Guide (Kling)](https://kling.ai/quickstart/kling-image-4-user-guide), 2026-11-18, read 2026-12-17.

## Changelog
- 2026-12-17: created
