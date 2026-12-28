---
id: veo-3.1
name: Veo 3.1
maker: Google
type: video
family: Veo
where: "Runway: veo-3.1 (text, start frame, end frame only) · fal: fal-ai/veo3.1, fal-ai/veo3.1/image-to-video, fal-ai/veo3.1/first-last-frame-to-video, fal-ai/veo3.1/reference-to-video, fal-ai/veo3.1/extend-video, plus /fast/... and /lite/... variants"
cost_draft: "20 cr/s audio off, 40 cr/s audio on at 720p (Runway, same price at 1080p) · fal Lite $0.05/s, Fast $0.15/s"
cost_final: "40 cr/s with audio, 4/6/8 s = 160/240/320 cr (Runway) · $0.40/s standard on fal (4K available on fal)"
best_for: "Short, polished 8 s shots with native English dialogue and lip-sync, and first/last frame transitions"
avoid_for: "Drafting, long takes, anything over 8 s per call, multi-character reference shots on Runway; Gemini Omni 1.2 does most of this at 1/6 the price"
status: current (Google now steers new API work to Gemini Omni Flash)
last_checked: 2026-12-17
---

# Veo 3.1

Google's Veo video model (Oct 2025) with native audio, first/last frame and, on Google and fal, up to 3 "ingredient" reference images and scene extension. It is the most expensive video model in this family on Runway and caps at 8 s, so in our workflow it is a finishing tool for single dialogue shots, not a drafting tool. Google's Gemini API shut down the Veo 3.1 preview ids on 2026-10-22 and points users to Gemini Omni Flash; Runway and fal still serve it.

## At a glance
| | |
|---|---|
| Inputs | Runway: text, start frame, end frame. No reference images, no extend on Runway. fal: text-to-video, image-to-video, first-last-frame, reference-to-video (up to 3 images, Google's limit), extend-video, negative_prompt, seed. |
| Length | 4, 6 or 8 s. Reference-to-video: 8 s only. 1080p and 4K: 8 s only (Google docs). Extend: +7 s per hop, up to 20 hops, 148 s total, 720p only, input must be a Veo video. |
| Resolution & aspect | Runway 720p or 1080p; fal 720p, 1080p, 4K. 16:9 or 9:16 only. Crop start/end frames to the output ratio first (mismatch crops awkwardly). 24 fps. |
| Prompt limit | 3,500 chars on Runway; 20,000 on fal. |
| Audio | Native: dialogue with lip-sync, SFX, ambience, music. Toggle on Runway (off halves the price). English is the fully supported language. |
| Speed | fal p50 ~75 s (references) to ~111 s (first/last), p90 ~170 s. Google: 11 s to 6 min. |

## SOP: how to get a good, consistent result
1. Lock the start frame (and end frame if used) in Nano Banana 3 at 16:9, with the character sheet passed.
2. Run the 2-3 model shootout first on a cheap model (Gemini Omni 1.2 at 360p) using the same start frame; only bring Veo in for shots that need its dialogue or polish.
3. One shot per call, 8 s. If you need two beats, use timestamp segments inside one prompt.
4. Write dialogue in quotes with the speaker described before the line. Add "No music." if you do not want a score.
5. Generate audio on (the half-price no-audio option gives a silent clip you then have to foley).
6. On fal, set enhance/auto_fix off for crafted prompts and use a seed when comparing variants.
7. Longer scenes: on fal, extend in 7 s hops (720p); on Runway, chain takes in sequence from the previous take's last frame.

## Prompt structure that works
Google's formula: camera/shot + subject + action + context/setting + style/light + audio. Timestamped segments work for 2-3 beats in 8 s; repeat subject, place and time of day in each segment, the model does not carry them.
```
[00:00-00:04] Medium shot, static, eye level. MAYA (30s, mustard cardigan) wipes the counter of a small bakery, morning window light. She looks up and says, warmly: "We're not open yet."
[00:04-00:08] Reverse medium shot, static. LEO (navy apron) in the same bakery doorway, morning light, shrugs: "The door was open."
Audio: Ambient: quiet street, fridge hum. SFX: cloth on wood, door bell. No music.
Style: soft painted animation, matte, natural proportions.
```
Prefixes "SFX:" and "Ambient:" are understood. "Exactly two people" and per-person outfits stop extras and wardrobe swaps.

## Consistency
- First frame is followed closely, last frame is treated as a guide. For a precise end state, use 4 s and generate variants.
- Ingredients (fal reference-to-video): practical max 3, 2 is better (one character + one setting). More blends faces.
- No reference images on Runway: identity comes only from the start frame. Re-pass a clean, sheet-matched start frame per shot.
- Close-up faces still artifact sometimes; avoid push-ins ("static, locked off").

## Audio
Strong native dialogue and lip-sync in English; distinct voices for multiple speakers. Steer with quoted lines, "Ambient:" and "SFX:". Unspecified audio tends to get music; always write "No music" plus an ambience bed, never ask for silence. Voices are not locked between calls: the same character can sound different shot to shot, so keep important dialogue scenes in as few calls as possible or replace voices in post.

## Draft to final
There is no low tier on Runway (720p and 1080p cost the same), so do not draft on Veo. Draft blocking on Gemini Omni 1.2 at 360p or Kling at 480p, then render the chosen shots on Veo at 1080p. fal Veo 3.1 Lite ($0.05/s) or Fast ($0.15/s) can stand in for drafts, but motion differs from the standard model. Upscale finals only on cut segments.

## Cost
- Runway: 40 cr/s with audio, 20 cr/s without, minimum 40 cr; 720p = 1080p price. 8 s with audio = 320 cr.
- fal: standard $0.40/s (t2v, i2v, first-last, reference, extend); Fast $0.15/s; Lite $0.05/s. Google lists audio-off as about a third cheaper.

## Known failure modes
- Hard 8 s cap: plan shots, do not hope for long takes.
- Music when not asked: "No music" plus ambience.
- Start/end frame of a different aspect: awkward crop. Crop first.
- Last frame not reached exactly: shorter duration, variants.
- Content blocks (some audio or real names); you are not charged for blocked videos on Google.
- Extensions on fal are 720p only.

## Our notes
None yet with Veo itself. General lessons apply: run the shootout at draft tier before spending; scripted English dialogue in quotes, ambience + foley, no music unless wanted; "exactly two people" and spelled-out outfits; "keep this framing, no zoom"; generate multi-take scenes in sequence from the previous last frame.

## Sources
- Runway get_model veo-3.1, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema (reference-to-video, first-last-frame-to-video, extend-video), read 2026-12-17.
- [Generate videos with Veo 3.1, Gemini API docs](https://ai.google.dev/gemini-api/docs/veo), stored copy 2026-11-01.
- [Introducing Veo 3.1, Google Developers blog](https://developers.googleblog.com/en/introducing-veo-3-1-and-new-creative-controls-in-the-gemini-api), 2025-10-15.
- [Ultimate prompting guide for Veo 3.1, Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1) (found; fetch failed).
- [Veo 3.1 developer guide: timestamp prompting, dev.to](https://dev.to/akaranjkar08/veo-31-developer-guide-timestamp-prompting-multi-shot-video-and-full-api-june-2026-3l5i), 2026-06-05.
- [Gemini Omni review, jxp.com](https://www.jxp.com/gemini-omni/blog/gemini-omni-review), 2026-05-21 (notes Veo allowed prompts Omni blocked).

## Changelog
- 2026-12-17: created
