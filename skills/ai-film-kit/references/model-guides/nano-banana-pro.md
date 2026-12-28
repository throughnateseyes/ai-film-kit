---
id: nano-banana-pro
name: Nano Banana Pro (Gemini 3 Pro Image)
maker: Google
type: image
family: Nano Banana (Gemini image)
where: "Runway: nano-banana-pro · fal: fal-ai/nano-banana-pro, fal-ai/nano-banana-pro/edit (also listed as fal-ai/gemini-3-pro-image-preview, /edit)"
cost_draft: "20 cr at 1K or 2K (Runway) · $0.15/image (fal list)"
cost_final: "40 cr at 4K (Runway) · $0.15/image list on fal, 4K likely higher (check estimate_cost)"
best_for: "A second opinion on hard photoreal or graphic-design frames, or continuing an older Pro-tuned look"
avoid_for: "Routine edits and look exploration: NB3 is 5x cheaper per 1K image, has masks, and is Google's current default"
status: current (superseded as default by nano-banana-3)
last_checked: 2026-12-17
---

# Nano Banana Pro

Gemini 3 Pro Image, Google's high-fidelity image model from November 2025. Nano Banana 3 (Dec 2026) now replaces it as fal's and Google's default; we keep Pro as a comparison option for frames NB3 gets wrong, not as our main tool.

## At a glance
| | |
|---|---|
| Inputs | text; up to 14 reference images (Runway and fal). fal /edit also takes history turns (multi-turn with thought signatures) and PDF/text context. No mask input. |
| Length | n/a (still). fal: 1 to 4 per call. |
| Resolution & aspect | 1K, 2K, 4K. Runway ratios: auto, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 (fal adds 1:4 to 8:1). |
| Prompt limit | 3,500 chars on Runway (much tighter than NB3's 45k); 50,000 on fal. |
| Audio | none |
| Speed | fal p50 ~26 s, p90 ~45 s for edits (week of 2026-12-07). Thinking is always on (high). |

## SOP: how to get a good, consistent result
1. Use it only after NB3 failed on a specific frame, or when a project's look was built on Pro.
2. Generate at 1K or 2K (same 20 cr on Runway, so always take 2K).
3. Pass character sheets and the look anchor as refs, each named by order and role, every call.
4. Edit conversationally, one change per turn, with "keep everything else the same". Use relative edits for size and position.
5. Final at 2K unless it is a print asset (4K = 40 cr).

## Prompt structure that works
Same as NB3: a full-sentence brief (subject, action, setting, light, camera, style, exact text in quotes). Keep it under 3,500 chars on Runway: cut adjectives, keep outfits, count of people and text strings.
```
Image 1: MAYA's sheet (face, hair, outfit exactly). Image 2: look anchor (match texture and palette).
16:9 film still. [setting] [action] [light] [lens]. Exactly two people. Sign reads "OPEN". No other text.
```

## Consistency
Google's Pro spec (Nov 2025) blends up to 14 images, with high fidelity on up to 6 objects and up to 5 people; not re-verified for the Runway build. Pass the sheet on every call; drift behaves like NB3. No seed on Runway; fal has seed, temperature and top_p.

## Audio
No audio.

## Draft to final
No cheap draft tier on Runway (1K and 2K both 20 cr). Draft the composition on nano-banana-3 at 1K (4 cr), then run only the final through Pro if NB3 cannot get it.

## Cost
Runway: 20 cr 1K, 20 cr 2K, 40 cr 4K. fal: $0.15 per image list for both endpoints (4K pricing may differ; check estimate_cost).

## Known failure modes
- Long prompts get cut on Runway at 3,500 chars: trim.
- Glossy, "AI" photoreal sheen on painted looks; anchor with a style reference and say "soft painted, no outlines, matte".
- Extra text and signs; say exactly which words appear and "no other text".

## Our notes
None yet. (General rules apply: pass the sheet on every call, never restyle by editing, people are the ruler for size.)

## Sources
- Runway get_model nano-banana-pro, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema fal-ai/nano-banana-pro/edit, read 2026-12-17 (fal marks NB3 as the default for new edits).
- [7 tips to get the most out of Nano Banana Pro, Google blog](https://blog.google/products/gemini/prompting-tips-nano-banana-pro/) (found, not re-read this session).
- [Gemini 3 Pro Image docs, Google Cloud](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/3-pro-image) (found, not re-read).

## Changelog
- 2026-12-17: created
