---
name: proportion-reviewer
description: Check every AI still or keyframe for real-world scale and proportion (props, rooms, people by age) with a ruler-and-horizon measurement before it is shown or animated.
---

# Proportion reviewer

Image models re-guess the size of things every time they re-stage a scene. A table that was right in one frame comes out 30% bigger or smaller in the next, and a room with no people in it gives no clue. The person notices this as "it feels off" or "it feels AI" before they can say why. Run this check on every still that holds a prop, a room or a person, before showing it and always before any video.

## 1. Put the real sizes in the bible first

Write these into the project's continuity bible before the first frame, in inches and cm:

- **Fixed rulers in the room:** interior door 80 in tall (203 cm), 30-36 in wide; door knob 36 in; light switch 48 in; outlet 12-16 in; counter 36 in; ceiling 96-102 in.
- **Hero props:** exact width x depth x height (example: dining table 60 x 36 x 30 in, seats 2 per long side plus ends; chair seat 18 in, back 34-40 in).
- **People:** standing height for each character at each age, and seated head height (roughly standing height x 0.52 + seat height). Kids by age (US average): 1 yr 30 in, 3 yr 38 in, 5-6 yr 44-46 in, 8 yr 50 in, 9 yr 52 in, 12 yr 59 in, 14 yr 64 in, 16 yr 67-69 in (boys).
- **Camera height** for each setup: seated eye level about 47 in (1.2 m), standing about 61 in (1.55 m).

## 2. Prove scale with a person, once, and then never re-stage

- Numbers in a prompt ("150 cm table") are mostly ignored. People are the ruler the model respects. Make one **scale-proof frame** per setup with the adult characters seated or standing at the hero prop, and measure it (section 3).
- When it passes, that frame (or its people-removed edit) is the anchor. Build every other frame by **editing it**: swap people, walls, light, chairs. Never ask for the prop or the room to be drawn again, and never let the camera move.
- If an empty frame looks too small or too big, check it next to the proof frame, not by eye alone: empty rooms fool everyone.
- To change the size of one object, use a precise-edit model with a relative instruction ("make only the table 30% narrower, keep its center"). Restating real measurements rarely works.

## 3. Measure (the horizon method)

Read pixel y values from the still at a known display width (a browser screenshot works): for each object, the y where it touches the floor (foot) and the y of its top; for widths, its left and right x at the front edge.

1. From a known-height reference standing on the floor (the door): horizon_y = foot - (foot - top) x camera_in / ref_in.
2. For any object on the floor: inches_per_px = camera_in / (foot - horizon_y). Height = (foot - top) x inches_per_px; width = (right - left) x inches_per_px.
3. Compare with the bible. Flag anything more than about 8% off. If two references disagree, the camera height in the spec is wrong: solve it from two known objects instead of guessing.

```python
def check(cam_in, ref_foot, ref_top, ref_in, objs):
    hz = ref_foot - (ref_foot - ref_top) * cam_in / ref_in
    for name, foot, top, left, right, lo, hi in objs:
        k = cam_in / (foot - hz)
        h = (foot - top) * k
        w = (right - left) * k if right else None
        print(name, round(h, 1), round(w, 1) if w else '', 'OK' if lo <= h <= hi else 'OFF')
```

Example from a real review: the door gave a horizon at y 203; the table measured 29.6 in tall and 63 in wide (pass); a 5 ft 11 in man seated 54.7 in (pass); a 5 ft 2 in woman seated 51.4 in (off: should be about 46-48 in).

## 4. Eye checks the numbers miss

- Seated adults: elbows rest on the tabletop, the tabletop crosses mid-torso, knees go under the table. On a moving box (about 16-18 in), the table top must still be below the chest.
- Relative heights between characters match the bible (a 5 ft 2 in woman is clearly shorter than a 5 ft 11 in man, seated too).
- Kids look their age in proportion (head size to body, where they reach on the table), not like small adults.
- Small props stay small: a folded napkin is palm-sized, a takeout carton fits in one hand, a phone is a phone.
- The camera matches its spec: a "standing height" shot looks slightly down onto the tabletop; a seated-height shot barely sees the top.
- Symmetry and staging: dead-center symmetric framing with everyone facing the lens reads as staged and AI. Real home photos are slightly off-axis and catch people mid-moment.

## 5. Report

For each frame, give a one-line verdict with the numbers ("table 30 x 63 in, A 55 in seated, B 51 in seated: B 8% too big") and the fix you will make. Log it in the tracker beside the task ID. Name the measured items when asking the person, not "does it look right?".