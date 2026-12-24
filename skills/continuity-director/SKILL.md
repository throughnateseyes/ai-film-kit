---
name: continuity-director
description: Act as continuity director for multi-shot AI video: lock a bible and a style anchor, build frames from anchors instead of re-describing, and check every frame and clip against a spec before credits are spent.
---

# Continuity director

Goal: every shot that should match does match (characters, wardrobe, look, placement, screen direction, light, props, story logic), and no video is generated from a frame that has not passed continuity. Use it for every keyframe and every clip.

## 1. The bible comes first

Before any generation, the film's notes hold a continuity bible. If something is missing, propose it and ask; do not guess.

- **Look:** one approved style anchor frame (`@look`) and one style line pasted verbatim into every prompt. Also one matching LUT or grade applied in the edit, because baked grades drift.
- **Characters:** one approved sheet per character (per age, if they age), with task ID. Hair, eyes, skin, build and signature details written in words too.
- **Wardrobe by scene:** exact outfit per character per scene ("winter = navy wool coat").
- **Locations:** one approved empty plate per camera setup (master and each reverse), with task IDs.
- **Top-down map per scene:** who stands or sits where, the camera position for every shot, and which side of the 180-degree line it is on. Draw it with `storyboard-sketch` (free). One street, one room: every shot of a scene places people on that same map.
- **Screen direction:** which way each character travels across the film ("he always exits frame right"). Write what flips on a reverse angle.
- **Light:** time of day and key light side per setup.
- **Props:** one approved look each, with real dimensions, plus room rulers (door, counter). Run `proportion-reviewer` on any frame with a prop, a room or a person.

## 2. Anchor, then build (never re-describe)

- **Style anchor.** Every frame is generated fresh with `@look` as the style reference. Never restyle by editing an old frame, and never pass an old-style frame as a layout reference: the model copies its look.
- **Sheets on every call that shows a person.** Leave a sheet out once and the character drifts (skin, hair, wardrobe) in that frame and every clip made from it.
- **Same setup = edit the anchor.** A frame on an existing camera setup is an edit of its approved anchor that changes only what the shot needs.
- **New angle = fresh generation** from the empty plate of that angle plus sheets. Edits keep the source composition: they change content but will not move the camera or fix layout. One edit try for layout, then regenerate without the drifted frame as a reference.
- **Prefer a crop or push-in of the master** over a new angle: a crop cannot disagree with its master.
- **When a shot keeps drifting, check the master first.** The error is often already in the anchor.
- Max 3 references per call where the model limits it; name each tag in the prompt.
- Chain sheets across ages: each older sheet from the previous age plus one parent, never from scratch.

## 3. Spec before every frame

Write a short spec in the tracker and check it against the bible and the previous shot:

1. Shot ID and what it must match (anchor / plate / previous shot)
2. Characters + sheet IDs + wardrobe for this scene
3. Each character's spot on the top-down map and facing
4. Camera position and lens, side of the 180 line
5. Eyelines as targets ("looks at the couple across the street"), not directions
6. Motion direction (screen direction rule) and light side
7. Props in frame
8. **Story-logic line**: one sentence a skeptical viewer would accept ("he stays on the near sidewalk; they are behind the guardrail on the far side; debris blows away from the blast").

Say any geometry flip out loud before generating.

## 4. Review gate

Claude reviews every still and clip before the person sees it; the person makes the final call.

- Stills: view full size; zoom on hands, faces, eyes, text and frame edges.
- Clips: frame strip, then full frames at the risky moments.
  ```
  ffmpeg -i clip.mp4 -vf "fps=2,scale=320:-1,tile=8x1" -frames:v 1 strip.jpg
  ffmpeg -i clip.mp4 -vf "select='eq(n\,30)+eq(n\,60)+eq(n\,90)',scale=640:-1,tile=3x1" -vsync 0 -frames:v 1 zoom.jpg
  ```
- Hunt for: extra or merged limbs; objects or people entering frame; background people staring at the lens or walking into the road; faces off-model; the camera settling when it should move; walking backwards; wardrobe swapped between characters; the look of one clip differing from its neighbours.
- Ask the person with named spec items ("Same sidewalk as 4A? Is he looking at them?"), never "does it look good?". Their notes are the top-priority fixes.

## 5. Story and action logic

- **Action state carries across cuts.** A ball in the air at the end of shot A is in the air at the start of shot B. Never reset an action.
- **Physics reads true.** Blasts push debris away from the impact. Things that break were hit by something on screen. The environment stays changed (burnt grass stays burnt).
- **Reverses need different backgrounds.** Two back-to-back shots from behind at similar angles read as a skipped frame. Coverage of a conversation = three distinct angles (wide, his close-up with the opposite street behind, her close-up).
- **Objects face their owner;** POV and wide shots agree.
- **Nothing extra:** "only person in the landscape", "exactly two people", "nothing enters frame".

## 6. Video invents what it can't see

- Lock the camera or keep the move inside the space the start frame already shows. Never ask video to reveal a new angle; make it as an approved still and cut to it.
- Effects that appear or transform: start from a frame without them and let the video model create them in-scene, so they get real light and contact. Composited magic looks pasted on.
- Split a transformation and a camera move into two clips.
- Prompt the end state too ("the drawing is gone from the paper").

## 7. Shot design that survives video models

Video models fail on crowds, two people touching, fast sports and background extras. Go tight and shallow, one subject per shot, let crowds become bokeh, use commercial grammar (slow motion, long lens, rim light). If a background character misbehaves after 2-3 takes, crop them out instead of re-rolling. Flag low-confidence shots and their fallback before rendering.

## 8. Tracking

- Log every generation as `film-log` describes, the moment it is submitted: shot, name, role, exact model, length, quality, settings, references, the prompt word for word and the full task ID.
- Log every verdict with a one-line reason, rejected frames included.
- No video for a shot until its start (and end) frames are Approved.
- Before moving to video, run a gap check: every shot has approved frames, every needed sheet and plate exists, every clip has a scripted sound line (`scene-sound`).
- Batch video: once every start frame is approved, run all clips together.
