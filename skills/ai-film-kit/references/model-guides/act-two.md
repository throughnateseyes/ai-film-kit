---
id: act-two
name: Act-Two
maker: Runway
type: video
family: Runway Act
where: "Runway: act-two (generate_video with model act-two) · fal: none"
cost_draft: "5 cr/s, 15 cr minimum (3 s) (Runway)"
cost_final: "5 cr/s (Runway); one tier only"
best_for: "Driving one character's face, voice timing and gestures from a filmed human performance; lip-synced dialogue on a locked character frame"
avoid_for: "Two people in one shot, wide shots, full-body action, shots needing tongue or extreme expressions, clips over 30 s"
status: current
last_checked: 2026-12-17
---

# Act-Two

Runway's performance-capture model (Jul 2025). You film yourself (or an actor) performing a line; Act-Two transfers face, head, hands and body onto a character image or a character video. For us it is the cheapest way to get acted, lip-synced dialogue that matches a locked character design.

## At a glance
| | |
|---|---|
| Inputs | Driving performance video (referenceVideo) + character, either as an image (startFrame) or as a video (referenceVideos[0]). Settings: bodyControl (gestures, default on, image only), expressionIntensity 1-5 (default 3) |
| Length | Follows the driving video, up to 30 s; 3 s billing minimum |
| Resolution & aspect | 24 fps. 16:9 1280x720, 9:16 720x1280, 1:1 960x960, 4:3 1104x832, 3:4 832x1104, 21:9 1584x672 |
| Prompt limit | 3,500 characters on MCP; the performance does the work, prompt is secondary |
| Audio | Carries the driving performance's voice. Change the voice afterwards with speech-to-speech; the accent may survive |
| Speed | A few minutes |

## SOP: how to get a good, consistent result
1. Make the character frame: one character, waist-up at most, eyes and mouth clearly defined, distinctive features (fangs, scars, glasses) visible. Start the pose close to how you will start performing. If using gestures, hands visible in the first frame.
2. Film the driving performance:
   - one person, face visible the whole time, framed waist-up or tighter;
   - even, bright light on the face; no backlight;
   - one continuous shot, no cuts;
   - clean audio, steady level, little room noise;
   - for gestures: hands in frame at the start, starting pose similar to the character image, palms toward camera at the start helps;
   - natural pace; avoid sticking out the tongue and other unsupported expressions.
3. Trim the performance to the line plus a short head and tail. You pay per second of driving video.
4. Run at expressionIntensity 3. Lower (2) if the face distorts or drifts; raise (4) only for broad, stylized acting and check for artifacts.
5. Turn bodyControl off when the character must keep their pose (a seated portrait, a framed costume); on when gestures sell the line.
6. With a character video instead of an image: the original camera and environment motion stay, gestures are off, and the character clip should be close in length to the performance or it boomerangs (plays in reverse to fill).
7. Review lips, eyes and hands. Then upscale the cut.

## Prompt structure that works
The prompt is optional context, not direction. Keep it short and about environment or camera feel, never about the face:

```
Soft ambient motion in the background, subtle handheld drift.
```

All acting comes from the driving video. To change the performance, reshoot it.

## Consistency
- Identity comes from the character image; Act-Two preserves design well when the image is clean and front or 3/4 facing.
- One character per run. For dialogue between two people, Runway's own method: make a two-shot base video (Gen-4/Gen-4.5 from a composited still), crop to each character, run Act-Two per character, then composite the outputs over the base in an editor.
- For a scene with several shots, reuse the same character frame (or the same character sheet to make each frame) and perform all lines in the same light and distance so expression scale matches.
- Edit wardrobe or set with Aleph before Act-Two, or rerun Act-Two after Aleph, because Aleph does not keep lip sync.

## Audio
The output uses the driving video's audio. Record final-quality dialogue at the shoot, or replace it with generate_speech / speech-to-speech and keep timing. No music or SFX generation.

## Draft to final
One tier at 5 cr/s. Draft with a short excerpt (3-5 s, 15-25 cr) to check likeness and expression scale, then run the full line. Final: upscale_video (Topaz 4K, 2 cr/s), then enhance_frame_rate if needed.

## Cost
- 5 cr/s of driving video, 15 cr minimum. 10 s = 50 cr, 30 s = 150 cr.
- fal: not available.

## Known failure modes
- Face artifacts at high expression intensity: drop to 2-3.
- Character changes pose unexpectedly with gestures on: match the starting pose, or turn bodyControl off.
- Boomerang motion: character video shorter than the performance; lengthen the base.
- Missing traits (fangs, freckles): not visible in the character image; redraw the frame.
- Mouth or tongue expressions not reproduced: some expressions are unsupported.
- Wide or full-body framing fails: Act-Two wants waist-up or closer.
- Voice changes keep the actor's accent: cast the driving voice accordingly.
- Moderation blocks some inputs.

## Our notes
None yet. Our audio rule applies: scripted English lines in the performance, ambience and foley added later, no music unless wanted.

## Sources
- Runway MCP get_model act-two and generate_video schema (bodyControl, expressionIntensity, referenceVideos), read 2026-12-17.
- [Creating with Act-Two, Runway Help](https://help.runwayml.com/hc/en-us/articles/42311337895827), read 2026-12-17.
- [Creating Multi-Character Dialogues with Act-Two, Runway Help](https://help.runwayml.com/hc/en-us/articles/41748090660499-Creating-Multi-Character-Dialogues-with-Act-Two), read 2026-12-17.
- [Runway Academy: Act-Two expressive performances](https://academy.runwayml.com/acttwo/acttwo-expressive-character-performances), listed 2026-12-17 (not read in full).

## Changelog
- 2026-12-17: created
