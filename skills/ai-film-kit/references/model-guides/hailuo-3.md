---
id: hailuo-3
name: MiniMax H3 (Hailuo 3) + H3 Max, H3 Highspeed, H3 Lite
maker: MiniMax
type: video
family: MiniMax Hailuo
where: "Runway: hailuo-3, h3-max, minimax-h3-highspeed, minimax-h3-lite · fal: none (fal does not host H3 under any name)"
cost_draft: "3 cr/s at 480p (minimax-h3-lite) · 4 cr/s at 480p (minimax-h3-highspeed)"
cost_final: "10 cr/s at the 768p/720p tier, 15 cr/s at the 2K/1080p tier (hailuo-3, Runway) + 2 cr per reference image + input-video seconds"
best_for: "Reference-driven shots (up to 9 images, 3 clips, 3 audio) with native stereo sound, voice cloning from an audio clip, and timecoded shot lists in 5-15 s"
avoid_for: "Takes longer than 15 s, small faces in wide shots, very fast action, or shots that need a start frame AND references at once"
status: current
last_checked: 2026-12-17
---

# MiniMax H3 (Hailuo 3)

MiniMax's July 2026 video model: 5 to 15 s, native stereo audio (dialogue, foley, ambience, music), and an "omni reference" mode with up to 9 images, 3 video clips and 3 audio clips. On Runway it comes in four ids: `hailuo-3` (full model), `minimax-h3-highspeed` and `minimax-h3-lite` (cheap tiers with the same reference inputs, 480p/768p) and `h3-max` (text or start/end frame only). For us it is a draft-and-reference model, not a long-take model.

## At a glance
| | |
|---|---|
| Inputs | hailuo-3: text, start frame, end frame, up to 9 reference images, up to 3 reference videos, up to 3 reference audio. Start/end frames cannot be combined with references (pick one mode). Highspeed/Lite: same, reference videos max 15 s total. h3-max: text, start and end frame only |
| Length | hailuo-3 and h3-max: 5 to 15 s. Highspeed/Lite: 4 to 15 s |
| Resolution & aspect | hailuo-3 settings list 720p and 1080p, prices list 768p and 2K (see failure modes). Native output per MiniMax/fal is 2K at 24 fps. Ratios: adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16. With a start frame it follows the image's shape. Highspeed/Lite: 480p, 768p. h3-max: 480p, 768p, 720p |
| Prompt limit | hailuo-3 and h3-max 6000 chars; Highspeed/Lite 7000 |
| Audio | Always on for hailuo-3, Highspeed, Lite (stereo, dialogue, foley, music). h3-max lists no audio setting: assume silent or uncontrolled until tested |
| Speed | Not published on Runway |

## SOP: how to get a good, consistent result
1. Decide the mode: start/end frame (exact composition) OR references (identity, wardrobe, voice). You cannot have both on Runway.
2. Shootout on Lite or Highspeed at 480p with the same refs and prompt (4 to 6 cr/s) against your other candidate model. Five reference images are free on these tiers.
3. For identity shots, pass the character sheet and one location still as references and give each a job in the prompt ("Image 1 is Mara: face, hair, green coat. Image 2 is the kitchen.").
4. Keep faces medium or close. Small faces in wides lose identity.
5. Write timecoded beats for 10 to 15 s takes, one action per beat, cuts written as "hard cut to".
6. Write the sound: ambience + foley + scripted English lines in quotes + "no music" unless wanted.
7. Final on `hailuo-3` at the top tier; generate takes in sequence and pass the previous take's last frame as the start frame when continuity matters more than references.
8. Upscale the cut segments with Topaz (2 cr/s) or Bytedance on fal; do not pay for native 2K unless the shot is a hero.

## Prompt structure that works
Order: format line, reference roles, subject and wardrobe (named attributes), action beats with timecodes, camera, sound, constraints.

```
15s, 16:9.
Image 1: Mara (shoulder-length black hair, green wool coat, silver hoop earrings). Image 2: the night kitchen, warm tungsten.
[0-4s] Medium shot. Mara sets the kettle down, looks toward the door. Camera static, no zoom.
[4-9s] Hard cut to close-up. She says in English: "You came back." Quiet, tired.
[9-15s] Hard cut to wide. She stays at the counter, exactly one person in frame.
Sound: refrigerator hum, kettle ticking, her footsteps on tile. No music. No subtitles, no on-screen text.
Keep Mara's hair, coat and earrings identical in every shot.
```
Phrases that help: "Image N is X" role lines, "[a-bs]" timecodes, "hard cut to", "no subtitles, no on-screen text", "no music", naming each attribute to keep. Generic "keep the character consistent" does little.

## Consistency
- Name the attributes to keep (hair, jewellery, outfit), and repeat the same retention sentence in every take's prompt.
- One job per reference. With audio refs, state what transfers (voice only, not the music or room).
- Reference videos carry motion or camera moves; they cost input-video seconds on every tier.
- Takes are capped at 15 s, so longer scenes are stitched: generate in order and keep the same refs and wording.

## Audio
Native stereo with every generation (not on h3-max). Steer it like a shot: list ambience and foley, put dialogue in quotes with "says in English", bind sound to timestamps ("[6.2s] the door slams"). Voice cloning: add a reference audio clip and write "Mara says in the voice of audio 1: ...". Write "no music" explicitly; music appears otherwise in emotional scenes.

## Draft to final
Draft on minimax-h3-lite or minimax-h3-highspeed at 480p (same inputs as hailuo-3, so prompts carry over). Highspeed and Lite use different weights from hailuo-3, so the final will not be a pixel-for-pixel copy; re-check timing. Final on hailuo-3, then upscale.

## Cost
Runway (credits per second of output):
- hailuo-3: 10 (768p/720p tier) or 15 (2K/1080p tier). Reference image +2 cr each. Reference video billed at the same per-second rate for its input seconds.
- minimax-h3-highspeed: 4 (480p), 6 (768p); 16 cr minimum; refs free up to 5 then 3 cr each; input video 4 or 6 cr/s.
- minimax-h3-lite: 3 (480p), 4 (768p); 12 cr minimum; refs free up to 5 then 2 cr each; input video 3 or 4 cr/s.
- h3-max: 5 (480p), 8 (768p); 25 cr minimum.
fal: not available.

## Known failure modes
- Resolution labels disagree on Runway: hailuo-3 settings say 720p/1080p, price table says 768p/2K. Treat the cheaper tier as the lower one and check the output size.
- Identity loss on small faces in wides: shoot identity beats medium/close.
- Messy geometry in very fast motion: slow the action or go closer instead of adding prompt words.
- Extra people, duplicate objects, stray logos and garbled text: add "exactly one person", "no on-screen text, no logos".
- Slideshow pacing or drifting into a nearby genre on long prompts: fewer beats per 15 s.
- Voice references reproduce the room and music of the clip: say "voice only from audio 1".
- Safety/IP blocks: do not reword to get around them.

## Our notes
None yet with H3. General rules from our films that apply: always-on audio models bake in music or foreign speech unless you write ambience + foley + English lines in quotes + "no music"; spell out outfits and "exactly two people" on OTS shots; run a 2 to 3 model shootout on one start frame at draft tier before committing; generate takes in sequence from the previous last frame; "keep this framing, no zoom" stops glossy push-ins.

## Sources
- Runway `get_model` for hailuo-3, h3-max, minimax-h3-highspeed, minimax-h3-lite and `generate_video` tool notes (provider tool), read 2026-12-17.
- fal `search_models` (no H3 listing), read 2026-12-17.
- [fal: MiniMax H3 Prompting Guide + 44 Video Examples](https://fal.ai/learn/devs/minimax-h3-prompting-guide), 2026-07-31.
- [MiniMax H3 Cookbook / video prompt gallery](https://platform.minimax.io/docs/guides/video-prompt), read 2026-12-17.
- [Kapwing: How to prompt MiniMax H3](https://www.kapwing.com/resources/how-to-prompt-minimax-h3-hailuo-3-0-a-guide-for-ai-video-creators/), 2026-08-31.

## Changelog
- 2026-12-17: created
