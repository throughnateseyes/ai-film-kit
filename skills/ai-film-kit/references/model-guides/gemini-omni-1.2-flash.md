---
id: gemini-omni-1.2-flash
name: Gemini Omni 1.2 Flash (vs gemini-omni-1.1-flash and gemini-omni-flash)
maker: Google
type: video
family: Gemini Omni
where: "Runway: gemini-omni-1.2-flash (also gemini-omni-1.1-flash, gemini-omni-flash) · fal: google/gemini-omni-flash/v1.2/text-to-video, /v1.2/image-to-video, /v1.2/reference-to-video, /v1.2/edit, /v1.2/extend, /v1.2/upscale (v1.1 and original endpoints marked superseded)"
cost_draft: "2 cr/s at 360p (Runway), min 6 cr · fal lists $0.0273/s"
cost_final: "7 cr/s 720p, 10 cr/s 1080p, 21 cr/s 4K, +1 cr per reference image, +1 cr per input video second (Runway) · Google list $0.07/s at 720p"
best_for: "Cheap 360p drafting and shootouts, 3-15 s takes with native audio and dialogue, reference-driven shots, conversational edits and extends of a clip"
avoid_for: "Fast sports action, complex multi-object physics, non-Latin on-screen text, shots needing more than 5 reference images on Runway"
status: current
last_checked: 2026-12-17
---

# Gemini Omni 1.2 Flash

Google's any-to-video model (released 2026-11-05), the successor Google recommends over Veo 3.1. One model does text, start/end frame, references, edit and extend, with always-on native audio. Its 360p tier at 2 cr/s makes it our cheapest serious draft model, and the edit mode lets us fix a clip ("like Nano Banana, but for video") instead of regenerating it.

## At a glance
| | |
|---|---|
| Inputs | text, start frame, end frame, up to 5 reference images on Runway (up to 10 on fal reference-to-video), up to 3 reference videos (counts the input video; Runway). Reference video mode: extend or edit. Google also lists short audio cues as references (allowlisted, not exposed on Runway or fal). |
| Length | 3 to 15 s, 1 s steps. With an end frame: max 10 s (fal). Extend: appends 3 to 10 s, conditioning on the last 10 s of the input. |
| Resolution & aspect | 360p, 720p, 1080p, 4K. 16:9, 9:16, or auto (follows the start frame). 24 fps. |
| Prompt limit | 4,000 chars on Runway; 20,000 on fal. |
| Audio | Always on: dialogue with lip-sync, multi-speaker, SFX, ambience, music. Cannot be switched off. |
| Speed | Original Omni Flash averaged ~48 s per 10 s clip in a May 2026 test; 360p is faster than 720p (Google). No fal latency data yet. |

**How it differs from the older Omni ids on Runway**

| | gemini-omni-flash (May 2026) | gemini-omni-1.1-flash (Aug 2026) | gemini-omni-1.2-flash (Nov 2026) |
|---|---|---|---|
| Length | 3-10 s | 3-10 s | 3-15 s |
| Resolution | 720p only | 360p/720p/1080p/4K | 360p/720p/1080p/4K |
| Price (cr/s) | 10 flat, min 10 | 3.4 / 10 / 15 / 30 | 2 / 7 / 10 / 21 (about 30% cheaper) |
| End frame | no | yes | yes |
| Extend | no | yes | yes |
| Ref images | yes (no count listed) | max 5 | max 5 |
Google says 1.2 also has better reference adherence, less drift, more natural speech, clearer lip-sync, multi-speaker conditioning and fewer jump cuts. There is no reason to use the older ids except to match an existing clip.

## SOP: how to get a good, consistent result
1. Prepare a 16:9 start frame and character sheets in Nano Banana 3 (sheets also serve as reference images).
2. Shootout: run the same start frame and prompt at 360p, 5-8 s (10-16 cr per try). Judge motion, blocking, cuts and audio, not detail.
3. Pick the winner prompt, then render at 720p or 1080p. A 360p draft is not upscaled into a final: re-render at the final tier with the same inputs (on fal the /v1.2/upscale endpoint can lift a chosen clip instead; test it).
4. Fix small problems with an edit (reference video mode edit): one change per turn ("Remove the extra person on the left", "Make the sign blank"), keeping the rest.
5. Build longer scenes with extend (10 s hops) or by chaining takes from the previous last frame. Write only what happens next in each extend prompt.
6. Upscale only the cut segments.

## Prompt structure that works
Shot framing and camera move, style, lighting, location, action, then audio. Be less prescriptive than with Veo: describe the action once, not frame by frame; the model fills in real-world detail. Name camera behavior with its vocabulary: "one continuous shot", "oner", "static", "locked off", "push in", "dolly zoom". Refer to references by tag ("<image>", "<video>" on Google; on fal `<IMAGE_REF_0>`, `<VIDEO_REF_0>` in list order).
```
One continuous shot, locked off, eye level, no cuts. Soft painted animation like <IMAGE_REF_0>, matte, natural proportions.
MAYA (<IMAGE_REF_1>, mustard cardigan, white tee) stands behind the bakery counter in morning window light. Exactly two people.
LEO (<IMAGE_REF_2>, navy apron) enters. MAYA looks up and says, warmly: "We're not open yet." LEO shrugs: "The door was open."
Audio: quiet street ambience, fridge hum, door bell, cloth on wood. English dialogue only. No music.
```
For first/last frame: describe the start, the exact camera move or transition, then the final frame. For storyboards: "Follow the story exactly in order starting top left."

## Consistency
- Up to 5 refs on Runway (1 cr each). Use: look anchor + one sheet per character + set. Google claims 1.2 holds face, clothing and voice better than 1.1.
- Edits are multi-turn: a May 2026 test held a character for 4 turns, drift began on turn 5; restating "keep X the same" around turn 3 bought about one more turn. Re-anchor from the original clip after 3-4 edits.
- Reliable with 1-2 moving objects, shaky at 4+.
- Voice is not locked between separate generations (Flow users reported voice drift in 1.1). Keep a dialogue exchange inside one 10-15 s take, or extend from that take, rather than separate calls.

## Audio
Always on, cannot be disabled. If audio is unspecified, about half of runs add background music. Always write the sound bed explicitly ("No music, just realistic sound" is Google's own phrasing), English dialogue in quotes with the speaker named, and never ask for silence. Strip or replace in post if music sneaks in.

## Draft to final
Draft at 360p (2 cr/s) for blocking, timing, cuts and audio. Final at 720p (7 cr/s) or 1080p (10 cr/s) using the same start frame, refs and prompt; 4K (21 cr/s) only for hero shots, or upscale cut segments with Topaz/Bytedance. Result differs between tiers; treat 360p as a motion test, not a guaranteed preview.

## Cost
- Runway: 2 / 7 / 10 / 21 cr/s at 360p / 720p / 1080p / 4K; minimum 6 cr; +1 cr per reference image; +1 cr per input video second for edit/extend. A 15 s 360p draft = 30 cr; 15 s 1080p final = 150 cr.
- fal: v1.2 endpoints list $0.0273/s (tier breakdown not shown; Google's list price is $0.07/s at 720p). Not verified per tier.

## Known failure modes
- Music added when not asked: explicit ambience + "No music".
- Negative instructions obeyed about 80% ("no text" added a caption 1 in 3).
- Non-Latin text breaks (Japanese, high-stroke Chinese).
- Real brand names and some age changes blocked.
- Fast sports action, collisions and complex physics drift (Google acknowledges).
- Long dense beat lists lose flow; keep 3-5 beats per 15 s.

## Our notes
None yet with Omni itself. Apply our general rules: shootout at draft tier first (360p here is the cheapest draft we have); ambience + foley + quoted English lines, never music unless wanted; "exactly two people", outfits spelled out; "keep this framing, no zoom" against glossy push-ins; chain multi-take scenes in sequence from the previous last frame. From HappyWan: a 20-beat 38 s one-shot was too dense, so keep beat counts low.

## Sources
- Runway get_model gemini-omni-1.2-flash, gemini-omni-1.1-flash, gemini-omni-flash, read 2026-12-17.
- fal search_models, get_pricing, get_model_schema (v1.2 image-to-video, reference-to-video, extend), read 2026-12-17.
- [Gemini Omni 1.2 Flash announcement, Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/), 2026-11-05.
- [Gemini Omni prompt guide, DeepMind](https://deepmind.google/models/gemini-omni/prompt-guide/), stored copy 2026-12-16 (extend section refers to 1.1: 10 s hops up to 40 s).
- [Gemini Omni overview, DeepMind](https://deepmind.google/models/gemini-omni/), 2026-12-16.
- [Gemini Omni Flash model page, Gemini API](https://ai.google.dev/gemini-api/docs/models/gemini-omni-flash), updated 2026-10-29.
- [Gemini Omni review: 22 tests, jxp.com](https://www.jxp.com/gemini-omni/blog/gemini-omni-review), 2026-05-21 (original Omni Flash).
- [Voice continuity regression thread, Google AI forum](https://discuss.ai.google.dev/t/critical-regression-gemini-omni-1-1-flash-update-destroyed-conversational-voice-continuity-for-ugc-creators/182433), 2026-09-11.
- [Gemini Omni 1.2 Flash review, buildfastwithai](https://www.buildfastwithai.com/blogs/gemini-omni-1-2-flash-review), 2026-11-06 (spec summary, no tests).

## Changelog
- 2026-12-17: created
