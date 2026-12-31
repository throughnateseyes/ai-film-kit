# Storyboard: see the film before paying for it

Everything here is free and runs offline. No AI model draws the panels, so redraw as often as the story changes. The panels show composition, staging and timing. Say so when you share them: the film will not look like the sketches.

## Steps

1. **Beats.** One line per beat: what changes. Cut any beat that changes nothing.
2. **Thumbnails.** One rough panel per shot, fast. Look at all of them together (`--thumbs`) before adding detail to any.
3. **Top-down map** for every place: walls and furniture, where each person stands, every camera with its direction, and the 180-degree line. Every frame must agree with this map.
4. **Clean panels** for the shots that carry the story, then the rest.
5. **Checks** below, then show the person and talk through each shot.
6. **Animatic** at real length, with the song if there is one. Density check.
7. Ask "is this the cut?" Nothing paid starts before the answer is yes.

Later, set `photo` on a shot to its approved start frame, so the board shows what will really be animated. Keep the sketch files.

If the film will be several clips, draw how each scene ends as well as how it starts, unless the two are the same picture. Where action continues, the end panel of one scene is the start panel of the next. These become the start and end stills later.

## Run

From the skill folder:

```
cd scripts/storyboard-sketch && npm install                      # once
node sketch.cjs spec.json out/ [--thumbs] [--notan] [--no-png]    # panels and board.html
node animatic.cjs spec.json out/ [--song song.mp3 --song-start 143]
```

Keep the spec at `<film>/board/spec.json`; the film document reads it. PNGs need Chrome, Chromium or Edge (set `CHROME_PATH` if it isn't found). `scripts/storyboard-sketch/README.md` lists every element.

| Style | When | Example |
|---|---|---|
| Sketch (default) | fast boards; pencil and wash, placed by percent of the frame | `example-spec.json` |
| Pro (`"style": "pro"`) | staging matters; build the place once in metres, then give each shot a real camera and lens, so scale, horizon and eyelines agree between angles | `example-pro-spec.json` |

## What the tool can draw

- **People:** full figures in many poses (stand, walk, sit, slump, offer, hold, hunch and more) and close-ups with expressions, front, profile or from behind.
- **Places:** ground, streets in perspective, buildings, windows, doors, furniture, trees, vehicles, crowds; in pro mode floors, walls, boxes, prisms and people in real space.
- **Movement:** arrows for the camera and the subject, fat ribbon arrows, orbit arrows on the floor, end frames for a push, A and B frames for a pan, shake, speed lines.
- **Light and value:** washes, hatching, gray marker tones, a glow or sparks in one spot colour.
- **Maps:** top-down plans from rectangles, dots and arrows.
- **Framing:** a 9:16 crop box for films that also post vertically (`safe916`).

Figures are mannequins, not gesture drawings. If a pose can't be drawn, write it in `notes`.

## Drawing a panel that reads

- One idea per panel. Decide what the eye should land on first and put the strongest contrast there.
- Set the horizon first. It sits at the camera's height: everyone standing on the same ground is cut by it at the same body height.
- Shot sizes: wide, the person is about half the frame height or less; medium, waist up; close-up, head and shoulders. Change size or angle clearly between neighbouring shots, or the cut looks like a mistake.
- Depth: something near, the subject, something far. Heavier lines in front, lighter behind.
- Leave space in the direction someone looks or moves. Keep heads clear of lines behind them.
- Keep to one side of the line between two people. If you cross it, do it on purpose and note it.
- Blue for moves, red for notes, one colour per character through the whole board.
- **Silhouette check** (`--notan`): in pure black and white the subject should still stand out from the background.

## Checks before showing it

- Can someone follow the story from the pictures alone, in order?
- Does every shot match the map: sides, eyelines, direction of travel?
- About 3 s or more per beat, 4-8 s on emotional faces, 1-3 places, one emotional turn. The animatic prints seconds per shot and flags thin beats.
- Does it fit the length cap?
- Which shots will video models find hard (`prompting.md`)? Redesign them now, while it's free.

## Without a terminal

Draw each panel as a small inline SVG if the chat shows it: a 160 x 90 box, horizon line, simple figures at the right height, one arrow. If it doesn't, write a table: shot, size, who is where in frame (left, centre, right; near, far), eyeline, camera, seconds, sound. Do the map the same way. Read the timings aloud against a clock.
