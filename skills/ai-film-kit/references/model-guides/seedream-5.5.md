---
id: seedream-5.5
name: Seedream 5.5 (incl. 5.5 Layers)
maker: ByteDance (Seed)
type: image
family: Seedream
where: "Runway: seedream-5.5, seedream-5.5-layers · fal: bytedance/seedream/v5.5/text-to-image, bytedance/seedream/v5.5/edit, bytedance/seedream/v5.5/layerize"
cost_draft: "2 cr at 1K or 1.5K, +0.8 cr per reference image (Runway)"
cost_final: "4 cr at 2K, 8 cr at 4K, +0.8 cr per ref (Runway) · $0.03/image (fal)"
best_for: "Character sheets, start frames and look anchors in a soft, clean anime or painted style; multi-ref composites with up to 10 refs; long edit chains"
avoid_for: "Restyling an existing frame by editing, tiny dense text paragraphs, glass and liquid hero shots"
status: current
last_checked: 2026-12-17
---

# Seedream 5.5 (and 5.5 Layers)

ByteDance's newest image model (released 2026-11-09). Generates and edits from up to 10 reference images, with more natural skin, light and materials than Seedream 5.0 Pro and long edit chains where untouched areas stay put. In our 4-model test it was the "soft clean TV anime, least AI with anime feel" option, so it is our default for sheets and start frames that feed Kling, Seedance or HappyWan. Layers splits a finished image into transparent PNG layers.

## At a glance
| | |
|---|---|
| Inputs | text, up to 10 reference images (generate and edit). Layers: exactly 1 source image |
| Length | n/a (still image). fal: 1-6 images per call |
| Resolution & aspect | Runway: 1K, 1.5K, 2K, 4K; ratios auto, 1:1, 4:3, 3:4, 16:9, 9:16, 3:2, 2:3, 21:9. fal: 0.92 to 8.3 MP, any ratio 1:16 to 16:1, exact width x height honored |
| Prompt limit | 4,000 characters on Runway; ByteDance recommends under ~600 English words |
| Audio | No audio |
| Speed | Not measured by us |

## SOP: how to get a good, consistent result
1. Decide the look once. Generate a look anchor text-only at 1K (2 cr): style words + palette + line treatment. Keep the winner as @look.
2. Character sheet: pass @look (and a face ref if any), ask for "16:9 character sheet: large face close-up, front, side and back full body, same outfit, plain warm-grey background, no text". Check the side view; it breaks first.
3. Shots: pass the sheet(s) + set plate + @look. Give each ref one job in the first lines ("Image 1 is Mara, keep face, hair and green raincoat. Image 2 is the kitchen, keep layout. Image 3 is style only.").
4. Draft at 1K/1.5K, pick, then re-render the pick at 2K (4 cr) for start frames. 4K (8 cr) only for print or heavy crop.
5. Edit for fixes: change first, then a keep-list ("keep faces, outfits, framing and lighting unchanged"). One change per round; check the full image each time.
6. Before animating, export at the video ratio (16:9 = 1920x1080), since Kling keeps the start frame's shape.
7. Layers (seedream-5.5-layers) when you need parallax plates or to move a prop: one source image, maxImages 2-100 (default 30); fal accepts `<bbox>` tags to target regions.

## Prompt structure that works
Five blocks in order: image type and use; subject and details; scene and light; camera and look; text, keep-list and limits. Full sentences, not keyword stacks ("masterpiece, best quality" hurts). Quote exact on-image text and end with "no other text".

```
Start frame for an animated short, 16:9.
Image 1 is LENA: keep face, short black bob, grey wool coat. Image 2 is the train platform: keep layout. Image 3 is style only.
Lena stands alone under a single platform lamp at night, light rain, wet concrete reflecting amber light.
Medium wide, eye level, 35mm feel. Soft painted animation, gentle brush texture, no outlines, muted teal and amber, natural proportions, matte finish.
Exactly one person. No readable signs, no text, no glossy skin, no lens flare.
```

## Consistency
- Refs are numbered by upload order; unassigned refs "blend in unpredictably". One sentence per ref.
- Repeat three anchors in every prompt: one distinctive feature, one named clothing material, one fixed light setup.
- Keep a folder of approved frames and reuse them as refs; pass the sheet on every call showing that person (our Nano Banana lesson).
- Big expression changes can move the eyes; extreme angles reshape the jaw. Stay near the sheet's angles.
- Don't restyle by editing: edits keep the old frame's style. Generate fresh from @look instead.

## Less "AI" look, anime and painted styles
- Name the medium, not adjectives: "soft painted animation, gouache texture, no outlines" or "TV anime, soft cel shading, thin warm-brown lines". We avoid inked hard cel lines ("2010 YouTube cartoon") and glossy renders.
- Add "matte finish, natural proportions, no glossy skin, no bloom, no lens flare".
- For people: say age, hair, clothes, what the hands do; for photoreal, replace mood words with visible detail ("visible pores, slight shine on the nose, soft natural shadow") and name a light source and direction.
- Crowds: "diverse crowd, softly out of focus, scattered, not lined up". Signs: "no readable signs".
- Turn prompt enhancement off for precise edits where offered; it waters down keep-lists.

## Audio
No audio.

## Draft to final
1K/1.5K drafts (2 cr) to 2K finals (4 cr) with the same refs and prompt; regenerate rather than upscale when composition changes. 4K native exists on Runway and fal (8.3 MP), despite Luma saying 2K max.

## Cost
Runway: 2 cr at 1K and 1.5K, 4 cr at 2K, 8 cr at 4K, plus 0.8 cr per reference image per output (so a 1K frame with one ref is about 3 cr, with 4 refs about 5 cr). Layers: 2 cr at 1K/1.5K, 4 cr at 2K or auto, plus 0.8 cr for the source. fal: $0.03 per image for text-to-image, edit and layerize.

## Known failure modes
- Long small-type paragraphs, logos and tiny labels shift. Fix: quote text, keep it short, or add in post.
- Straight lines bend when furniture moves; glass and liquids need cleanup.
- Prompt-only transparency can come back on a solid fill. Fix: use the transparent background setting (Runway) or `background: transparent` + png (fal).
- Complex scenes collapse. Fix: build in rounds (set, then characters, then props).
- Real faces and real product labels cannot be invented from a prompt; they need a ref.

## Our notes
- 2 cr at 1K; about 3 cr with one ref image.
- 4-model test: "soft clean TV anime, least AI with anime feel".
- Pilot on Kling 4.5 from a Seedream sheet came out soft and on-model. Make sheets 16:9 (1920x1080) or Kling outputs the sheet's shape.
- Pass the character sheet on every call that shows that person; state outfits and colors every time.

## Sources
- Runway get_model seedream-5.5 and seedream-5.5-layers, read 2026-12-17.
- fal get_model_schema and get_pricing for bytedance/seedream/v5.5/*, read 2026-12-17.
- [Luma: Seedream 5.5 complete guide](https://lumalabs.ai/learning-center/articles/seedream-5-5-complete-guide), 2026-11-25.
- [Runware: Seedream 5.5 prompting guide](https://runware.ai/docs/models/bytedance-seedream-5-5/guides/prompting), model page 2026-11-09.
- [OpenArt: Seedream 5.5 prompt guide](https://openart.ai/de/blog/seedream-5-5-prompt-guide/), 2026-11-20.

## Changelog
- 2026-12-17: created
