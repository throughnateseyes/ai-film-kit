# Prompting video

A video prompt replaces everything a crew would know. Read the model's real limits first (length, start and end frame, reference images, prompt length, sound), then write to them.

## Prompt for a take

In this order, leaving out what doesn't apply:

1. **Format:** length, shape, one continuous shot or named hard cuts.
2. **What each input is:** start frame, end frame, `@refs`, or the reference-sheet rule below.
3. **Look:** the locked style line, word for word the same in every prompt.
4. **Cast and set:** each person's fixed features and outfit in the same words every time; where things stand; "exactly two people".
5. **Timed beats covering every second:** `0-4 s: ...`, `4-9 s: ...`. Gaps get filled with shots you didn't ask for. One job per beat, with a visible event that starts and ends ("the vase falls and shatters", not "tension rises").
6. **Camera:** one deliberate move per beat, or "locked".
7. **Sound:** ambience, foley, each spoken line in quotes with who and when (`sound.md`).
8. **What must not happen:** "nothing enters frame", "no text, no logos", "the environment stays changed".

Fit the prompt to the model: some take tens of thousands of characters, some 2,000. For a short limit keep items 2, 4, 5 and 8 and let the frames carry the look.

**Continuity lives in words.** The model remembers nothing between takes. Restate the current state of anything that changes: a torn sleeve, a prop in hand, burnt grass.

**Short clip from an approved frame:** describe motion, not the picture. The frame already carries the picture.

## Start and end frames

These first four are for films made of several clips. One continuous take needs only its start; an end still is optional.

- **Every scene has both, approved before its first draft.** With only a start frame, the model invents the ending, and the person finds out what they wanted after paying for a clip. In one fight test the 290-credit draft had great motion, but the ending the person liked best was a 12-credit still made afterwards.
- **Chain them.** Where action continues, one still ends a scene and starts the next, so ten joined scenes need eleven stills, not twenty. Once a clip is approved, take its real last frame for the next start. A frame from a 480p draft is soft: upscale it, don't repaint it. Compare it with the planned still first: if they differ enough to break the next scene, fix that before drafting on.
- **Draft and final must match at the join.** If full quality is an upscale or a conversion of the approved draft, the chain holds. If it is a new take, make the finals in order too, each from the last frame of the final before it.
- **Sending the end frame is a choice; making it isn't.** An end frame makes the camera settle. Send it when a move must land somewhere or join the next shot. When a move must keep going, or the setting takes no end frame, put the ending in the last beat of the prompt instead.
- The two frames must agree on skin tone, sleeves, light and lens, or the clip morphs between them.
- Ask only for moves inside the space the start frame shows. A bigger move makes the model invent the room. Make the new angle as a still and cut to it.
- "Keep this framing, no zoom" stops push-ins that turn faces glossy.

## A reference sheet as the start frame

For models that take a start frame but no reference images. Popularised by PJ Ace's ITOKIRI project.

1. Build one image in the output's shape: clean numbered panels on a plain dark background, with the lead full length and in close-up, every other character, each empty place, key props. Compositing approved pieces in code is free.
2. Open the prompt: "The start frame is a reference sheet and not part of the film. Hold it briefly, then hard cut into the scene and never return to it. People and places look exactly like their panels; poses, framing and action come only from this text. Panel 1 = ..., panel 2 = ..."
3. Trim the sheet off every take. How long it shows varies, so find the cut each time.
4. **The sheet leaks.** Anything on a panel can turn up in the film, including text, spare objects and people standing in a line. Fix the sheet first, and write "scattered, walking, not lined up" for crowds.
5. Pilot the sheet on one short draft before a full take.

## Shots models handle badly

| Trouble | Do instead |
|---|---|
| Crowds, two people touching, fast sport | go tight and shallow; one subject per shot; let crowds blur |
| Hands meeting or gripping | make the contact as a still first, or cut just before it; check every frame |
| Cut-out hands or people composited over a scene | avoid; close up it reads as pasted. Generate the shot whole |
| Something appears or transforms | start from a frame without it and let the model create it in the scene, so light and contact are real |
| A transformation plus a camera move | two clips |
| Effects words alone can't produce | paint them into the still, or add them in the edit |
| Background people drift or stare | crop them out, or put a physical barrier in front of them |
| Two characters swap clothes | spell out each outfit and each side of frame |
| Unwanted cuts | shorter clips, or another model |
| Floaty or tiny action | ground-level contact, one landmark always in view, "the ground reacts: ..." |
| Camera feels flat in a fight | a model that can truly orbit; start from a frame already mid-action |

## A drawing that becomes real

Two clips. First the pencil sketch gains colour; then the coloured drawing becomes the real scene, pushing in as the paper slides away. The drawing's composition has to match the real first frame, it faces the person who drew it, and anything mid-action in it carries on in the real shot. Prompt the end state too: "the drawing is gone from the paper".

## Joining takes

- Continue a moment from the previous take's exact last frame, not from the still that was planned for it.
- A bridge clip uses the exact frames either side of the bad beat as its start and end frame.
- Snow, dust or a flash already in the film can hide a join, but a plain hard cut on action usually reads better.
- After any splice, work out every later offset again and check both sides of each join.
