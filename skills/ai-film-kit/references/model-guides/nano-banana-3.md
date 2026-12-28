---
id: nano-banana-3
name: Nano Banana 3 (incl. nano-banana-3-edit mask edit, nano-banana-3-svg, nano-banana-3-layers)
maker: Google
type: image
family: Nano Banana (Gemini image)
where: "Runway: nano-banana-3, nano-banana-3-edit, nano-banana-3-svg, nano-banana-3-layers · fal: google/nano-banana-3, google/nano-banana-3/edit, google/nano-banana-3/svg-layering, google/nano-banana-3/layer-decomposition, google/nano-banana-3/segment, google/nano-banana-3/upsample"
cost_draft: "4 cr at 1K text-to-image (Runway)"
cost_final: "6 cr 2K / 12 cr 4K / 35 cr 8K generate; 24 cr per edit result, mask edit, SVG edit or layer split (Runway) · fal bills in token-based 'units' (see usage field of each result)"
best_for: "Our default still editor: relative fixes on existing frames, character/prop consistency from up to 14 refs, legible text, masks, transparent cutouts, layer splits"
avoid_for: "Restyling a frame by editing (style sticks to the source), and cheap mass look exploration (edits cost 24 cr on Runway)"
status: current
last_checked: 2026-12-17
---

# Nano Banana 3

Google's newest Gemini image model (launched 2026-12-08), the successor to Nano Banana 2.1 and fal's default pick for both text-to-image and editing. In our pipeline it is the editor and the keyframe fixer: sheets, start/end frames and prop corrections go through it before any video credits are spent.

## At a glance
| | |
|---|---|
| Inputs | text; up to 14 reference images (Runway and fal). fal /edit also takes a video (max 15 MB or a YouTube URL) or a PDF as context, a mask_url, and a system_prompt. Mask edit (nano-banana-3-edit): exactly 1 base image + required mask. Layers: exactly 1 image. |
| Length | n/a (still). fal: 1 to 4 images per call. |
| Resolution & aspect | 1K, 2K, 4K, 8K (natively 1K/2K, 4K/8K are upsampled). SVG variant: 1K/2K only. Mask edit: 1K only. Ratios auto, 1:8 to 8:1 incl. 21:9, 16:9, 9:16. "auto" lets the model or the first image decide; set it explicitly for film frames. |
| Prompt limit | 45,000 chars on Runway, 50,000 on fal. Long briefs are fine; the model reasons (thinkingLevel minimal / medium / high). |
| Audio | none |
| Speed | seconds at 1K minimal; Google notes 4K/8K at high thinking can take several minutes. |

**Variants in this file**
- nano-banana-3-edit (Mask edit): 1 base image, required mask, 1K only, 24 cr. Best for "change only this".
- nano-banana-3-layers: splits one image into background + transparent object/text layers with hidden areas filled. Use for compositing or moving a character without regenerating the set. fal: /layer-decomposition (3 to 6 PNG layers).
- nano-banana-3-svg: layered SVG with editable text and embedded raster layers, 1K/2K. For titles, posters, credits. No grounding, single-turn.
- fal extras: /segment (cutouts by text or doodle), /upsample, /dense-perception (depth, normals), /video-to-image (pull a still from a video using its context).

## SOP: how to get a good, consistent result
1. Generate the look anchor and character sheets fresh (text + style refs), at 1K for exploration, ratio set explicitly (16:9 for anything that becomes a start frame).
2. Pick a winner, then do every later change as an edit of that image with the character sheet(s) attached. Never restyle by editing: edits keep the source frame's style. For a new look, generate fresh from the @look anchor.
3. One change per edit. Say what must stay: "Keep everything else exactly the same: framing, lighting, faces, outfits."
4. For size/shape fixes use relative phrasing ("make the piano bench 30% narrower", "move her one step to the left, toward the window") and use people in frame as the ruler. Absolute numbers ("1.2 m wide") are ignored.
5. For a local fix where the rest must not move a pixel, use nano-banana-3-edit (mask edit): lossless PNG mask, same pixel size as the base, white = change, black = keep, base opaque and at or under 2K. Include shadows/reflections in the white area, edge pixels blend.
6. Use thinkingLevel high for crowded scenes, multi-character frames, text-heavy frames and layer splits; minimal for simple props.
7. Only after the frame is locked, render the final at 2K (or upsample to 4K) for the video model.

## Prompt structure that works
Write a short brief in full sentences, not tag lists: purpose, subject + action, setting (background first, then foreground, then focal element), light, camera/lens, style, exact text. Put size/ratio/background in the settings, not in the prompt ("8K" in text does nothing). Name each reference by order and role.

```
Image 1 is the character sheet for MAYA (use her face, hair, skin tone and outfit exactly).
Image 2 is the look anchor (match its paint texture, palette and line weight).
Image 3 is the set (the bakery counter).
A wide 16:9 film still: background first ..., in the foreground ..., MAYA stands behind the counter, ...
Soft window light from the left, 35mm lens at eye level, no camera tilt.
Exactly two people in frame. Outfits: MAYA mustard cardigan over a white tee; LEO navy apron.
Sign above the door reads "FLOUR & SONS" in a tall condensed serif. No other text anywhere.
```
Edit skeleton: `Using image 1 (the current frame) and image 2 (MAYA's sheet): make the bench 30% narrower. Keep everything else exactly the same.`
Negatives named as nouns can summon the thing; describe the empty version instead ("plain wall"), or "no readable signs".

## Consistency
- Up to 14 refs per call. Google has not published the character vs object split for NB3 (a vendor relays "up to 4 characters, up to 10 objects", the NB2 figure; treat as unverified). Keep it to 1 sheet per character plus look anchor plus set.
- Pass every relevant character sheet on every call that shows that person, including edits. Missing sheets cause skin/hair drift.
- Multi-turn edits are NB3's headline improvement over 2.1: the rest of the composition holds across successive edits. Still, re-anchor from the clean sheet every few turns instead of editing an edit of an edit of an edit.
- Spell out outfits per person and "exactly N people" to stop wardrobe mixing and extra people.
- fal has a seed; Runway does not expose one.
- Hex codes recolor objects reliably ("make the scarf #C8102E").

## Audio
No audio.

## Draft to final
Draft at 1K (4 cr). Lock composition and continuity at 1K, then render or upsample to 2K for a start frame (video models downscale anyway). 4K/8K only for print or a poster; 8K needs a 2K input to upsample from. fal upsample errors if the request includes text.

## Cost
- Runway: generate 4 cr 1K, 6 cr 2K, 12 cr 4K, 35 cr 8K. Edit (with images) 24 cr per result. nano-banana-3-edit mask edit 24 cr. nano-banana-3-layers 24 cr. nano-banana-3-svg 4/6 cr generate, 24 cr edit. Check with estimate_cost before batch edits: the 24 cr edit price makes NB3 edits ~6x a 1K generation.
- fal: google/nano-banana-3 and /edit are billed in token "units" (pricing tool shows $1/unit); the per-image USD cost is returned in each result's usage field. Not verified per image.

## Known failure modes
- Restyling via edit keeps the old style: generate fresh.
- Size numbers ignored: use relative edits.
- Drift when a sheet is not passed: always pass it.
- Mask edit rejects lossy masks, wrong dimensions or transparent bases.
- "checkerboard" for transparency paints squares: use background=transparent + PNG.
- Extra text or captions: "include only this text, no other text, logos or graphics".
- Text-only prompts without a look anchor come out flat storybook.

## Our notes
- Best editor we have: relative edits ("30% narrower") fixed a prop that ten absolute prompts could not. Image models ignore size numbers; people in frame are the ruler.
- Text-only look test: flat storybook feel. 4 cr at 1K.
- Edits keep the old frame's style: never restyle by editing, generate fresh from an @look anchor.
- A character's skin/hair drifted when her sheet was not passed on an edit: pass the sheet on every call that shows a person.
- Start frames feeding Kling keep their shape: render sheets/start frames at 16:9 (1920x1080), not 21:9.

## Sources
- Runway get_model nano-banana-3, -edit, -svg, -layers, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema google/nano-banana-3, /edit, read 2026-12-17.
- [Dev's guide to Nano Banana 3, Google Cloud blog](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-nano-banana-3), 2026-12-09.
- [Nano Banana 3 launch, 9to5Google](https://9to5google.com/2026/12/08/nano-banana-3-launch/), 2026-12-08.
- [Nano Banana 3 model card, DeepMind](https://deepmind.google/models/model-cards/nano-banana-3/) (found, not read).
- [Nano Banana 3 prompt guide, Eachlabs](https://www.eachlabs.ai/blog/nano-banana-3-prompt-guide), 2026-12-09 (vendor blog).

## Changelog
- 2026-12-17: created
