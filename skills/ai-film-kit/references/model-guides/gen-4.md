---
id: gen-4
name: Gen-4 Image (and Gen-4 Image Turbo)
maker: Runway
type: image
family: Runway Gen
where: "Runway: gen-4, gen-4-image-turbo · fal: none"
cost_draft: "gen-4-image-turbo 2 cr per image (needs 1-3 refs) · gen-4 5 cr at 720p (Runway)"
cost_final: "8 cr at 1080p (Runway)"
best_for: "Cheap @tag reference composites: putting a known character into a known set for start frames and b-roll angles"
avoid_for: "Text-only look tests, readable text, hi-res (above 1080p) stills, final hero frames where Nano Banana 3 or Seedream 5.5 look better"
status: current
last_checked: 2026-12-17
---

# Gen-4 Image (covers Gen-4 Image Turbo)

Runway's own image model, built around the References system: tag images (@hero, @diner) and compose them by name in the prompt. For us it is a cheap way to make on-model start frames and alternate angles of a locked set. Turbo is the 2-credit, reference-only edit tier for fast iteration.

## At a glance
| | |
|---|---|
| Inputs | gen-4: text, up to 10 reference images with tags (MCP get_model). gen-4-image-turbo: edits/composites only, needs 1 to 3 reference images, no text-to-image |
| Length | Still image. Web app can batch 4; MCP `count` 1-4 |
| Resolution & aspect | gen-4: 720p or 1080p. Turbo: 1080p fixed. Ratios 16:9, 9:16, 1:1, 4:3, 3:4, 21:9 |
| Prompt limit | 3,500 characters on MCP (web app: 1,000). Short prompts work best with refs |
| Audio | n/a |
| Speed | Fast, seconds to under a minute |

Note the conflict on reference count: the MCP allows 10 for gen-4, while Runway's help center and Replicate say up to 3 active references. Trust the tool for what is accepted, but plan on 3 strong refs per call: more references dilute identity.

## SOP: how to get a good, consistent result
1. Build clean references first: one character per image, face sharp, at least 1024 px on the short side, even natural light, neutral expression, plain background, front or 3/4 view. If you only have a stylized or messy image, generate a clean portrait and use that.
2. Make separate references for each character, each location and any hero prop. Do not reuse a reference that already contains other people; Runway suggests blacking out an old face before using an image as a set reference.
3. Tag each reference with a short lowercase name (`hero`, `mira`, `diner`) and use the exact tag in the prompt.
4. Draft on gen-4-image-turbo (2 cr) or gen-4 at 720p (5 cr) until composition is right. Move to gen-4 1080p (8 cr) for the keeper.
5. Change one variable per generation. For complex scenes, edit one element at a time and feed the output back in as a new reference.
6. Check the result against the character sheet (face, hair, wardrobe colours) before it becomes a video start frame.

## Prompt structure that works
Keep to 3-4 elements: who (tag), where (tag or short setting), action/pose, lighting and camera.

```
@mira sits at the counter in @diner, three-quarter view from the left,
low angle, holding a chipped white mug. Overcast window light, soft and
even. Full figure visible, scuffed brown boots and dark jeans.
```

- Let the reference carry appearance. Do not re-describe hair, face or age; contradicting the ref (different hair colour, age) confuses the model.
- Describe shoes or trousers to get full-body framing.
- Name camera angles explicitly: "profile view", "over-the-shoulder", "low angle", "wide shot of the same location at sunset".
- Conversational phrasing works ("show me mira in the forest").
- Positive phrasing; no negative prompt field.
- With refs attached, the web app's Style presets are disabled. Put style words in the prompt or pass a style reference image.

## Consistency
- One good reference usually holds identity; 2-3 angles (front, profile, 3/4) help for turnarounds.
- Location consistency: one set reference plus prompts for different angles and focal points builds b-roll of the same place.
- Drift grows with prompt length, extreme angles, dramatic relighting and several changes at once.
- Multi-character frames are harder. Test each character alone first, then compose "@mira talking to @jon".
- Pass the character's reference on every call that shows that person, including edits.
- Turbo holds identity less tightly than gen-4. Use it to find composition, then rerun the keeper on gen-4 or Nano Banana 3.

## Audio
No audio.

## Draft to final
Draft on Turbo (2 cr, refs required) or gen-4 720p (5 cr); the same tags and prompt carry over to gen-4 1080p (8 cr). For anything above 1080p use upscale_image or regenerate the composition in Nano Banana 3 at 2K/4K with the same references. Gen-4 is also a keyframe model option inside Aleph 2.0 edits (8 cr per keyframe in Edit Studio).

## Cost
- gen-4: 5 cr (720p), 8 cr (1080p) per image.
- gen-4-image-turbo: 2 cr per generation, 1080p, refs required.
- fal: not available.

## Known failure modes
- Prompting against the reference (new hair colour, age): confused face. Make a new reference instead.
- Extra or merged people from a set reference with people in it: black out or remove them first.
- Identity drift after many generations from low-res refs: go back to the original high-res ref, not a copy of a copy.
- Turbo called with no reference: rejected (no text-to-image).
- Generic, slightly "AI" polish compared with Nano Banana 3 or Seedream: use Gen-4 for composition, then restyle or regenerate the hero frame on the stronger model.

## Our notes
No Gen-4 Image film tests yet. Lessons from other image models that apply:
- Image models ignore size numbers; people in frame are the ruler. Use relative edits ("30% narrower").
- Edits keep the old frame's style: never restyle by editing; generate fresh from an @look anchor.
- A character's skin/hair drifted when her sheet wasn't passed on an edit: pass the sheet on every call that shows a person.
- Ask for "diverse crowd, softly out of focus" and "no readable signs" in crowd scenes.

## Sources
- Runway MCP get_model gen-4 and gen-4-image-turbo, and generate_image schema, read 2026-12-17.
- [Gen-4 Image References Guide, Runway Help](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide), read 2026-12-17 (screenshots from 2025).
- [Creating with Gen-4 Image, Runway Help](https://help.runwayml.com/hc/en-us/articles/37053594806419-Creating-with-Gen-4-Image), read 2026-12-17.
- [Runway: How to use character references in AI](https://runway.com/articles/ai-character-references-tips), 2025-12-19.
- [Replicate runwayml/gen4-image readme](https://replicate.com/runwayml/gen4-image/readme), read 2026-12-17.

## Changelog
- 2026-12-17: created
