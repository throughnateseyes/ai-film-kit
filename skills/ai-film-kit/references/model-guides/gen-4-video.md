---
id: gen-4-video
name: Gen-4 Video (and Gen-4 Turbo)
maker: Runway
type: video
family: Runway Gen
where: "Runway: gen-4-video, gen-4-turbo · fal: none"
cost_draft: "gen-4-turbo 5 cr/s, 10 cr minimum (Runway)"
cost_final: "gen-4-video 12 cr/s, 24 cr minimum (Runway)"
best_for: "Gen-4 Turbo as a very cheap motion test or ambient base plate from a start frame (e.g. a base for Act-Two)"
avoid_for: "Anything Gen-4.5 does at the same 12 cr/s; text-only shots; complex sequenced action"
status: superseded by gen-4.5
last_checked: 2026-12-17
---

# Gen-4 Video (covers Gen-4 Turbo)

Runway's previous video generation (2025). Runway's help center labels it older: text- and image-to-video moved to Gen-4.5. Gen-4 costs the same as Gen-4.5, so only Turbo still earns a place, as a 5 cr/s motion sketch.

## At a glance
| | |
|---|---|
| Inputs | Start frame + text. Effectively image-to-video only (Runway: "Gen-4 can't generate without an input image"; the MCP advises generating a still first) |
| Length | 2 to 10 s on MCP (web app: 5 or 10 s) |
| Resolution & aspect | 720p class, 24 fps: 16:9, 9:16, 1:1, 4:3, 3:4, 21:9. A ratio different from the start frame crops it |
| Prompt limit | 4,000 characters on MCP (web app: 1,000). Motion-only prompts |
| Audio | None |
| Speed | Turbo is fast (well under a minute to a minute or two) |

## SOP: how to get a good, consistent result
1. Lock the start frame in an image model.
2. Test on gen-4-turbo at 5 s (25 cr) with a motion-only prompt: `The camera [move] as the subject [action].`
3. If motion is right and the shot is simple, keep it. Otherwise move to Gen-4.5 (same price as Gen-4, better motion), not Gen-4.
4. Web app has a fixed seed option; the MCP exposes no seed.

## Prompt structure that works
Same as Gen-4.5 image-to-video: motion only, named camera move with a pace word, "the subject" as the noun, positive phrasing. Use 10 s for prompts with several movements.

## Consistency
Start frame is the only anchor. Holds well on low-motion shots; drifts on big moves. Not researched in depth.

## Audio
No audio.

## Draft to final
Draft on Turbo; finalize on Gen-4.5 from the same start frame and prompt. Upscale with Topaz after the cut.

## Cost
- gen-4-turbo: 5 cr/s, 10 cr minimum (10 s = 50 cr).
- gen-4-video: 12 cr/s, 24 cr minimum (10 s = 120 cr), same as Gen-4.5.
- fal: not available.

## Known failure modes
- Text-only calls are unreliable: always pass a start frame.
- Ratio mismatch crops the frame: match the start frame's shape.
- Not researched in depth beyond these.

## Our notes
None yet.

## Sources
- Runway MCP get_model gen-4-video and gen-4-turbo, read 2026-12-17.
- [Creating with Gen-4 Video, Runway Help](https://help.runwayml.com/hc/en-us/articles/37327109429011-Creating-with-Gen-4-Video), read 2026-12-17.

## Changelog
- 2026-12-17: created
