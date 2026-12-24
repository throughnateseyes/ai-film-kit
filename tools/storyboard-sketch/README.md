# storyboard-sketch

Free, offline, hand-drawn storyboard panels from a JSON shot list. No credits.
Engine: rough.js 4.6.6 (sketchy shapes, Excalidraw's engine), perfect-freehand 1.2.3 (tapered pencil limbs),
SVG filters for paper grain, graphite wobble and watercolor wash. Inter for all text (labels, headings, notes). All MIT/OFL.

Run: `node sketch.cjs spec.json outdir` → `outdir/panels/NN-ID.svg + .png` (PNG needs google-chrome/chromium), `outdir/board.html`.
Add `--no-png` to skip PNGs. Run `npm install` here once to fetch the dependencies.
Example spec: `example-spec.json`.

## Spec
```
{ "title", "logline", "format", "keyExtra", "footer",
  "shots": [ { "id":"1A", "beat":"1. Him", "shot":"WS", "lens":"24mm", "camera":"Track left to right",
               "dur":"3s", "action":"…", "sound":"…", "notes":"red handwritten note", "elements":[ … ] } ] }
```
Frame is 16:9. All x, y, w, h are PERCENT of the frame (x 0-100 left→right, y 0-100 top→bottom).
Elements draw in order: background first, foreground last. y > 100 crops a figure at the frame edge.

## Elements
- figure: x, y (feet on the ground), h (standing height, % of frame), pose, facing (1 right, -1 left),
  color (watercolor wash = "in color"), washOpacity, ghost (true or 0-1: faint background sketch),
  hair (short|long|bun|cap|hood), old, kid, coat, dress, cane, bag, holds (cup|tickets|phone), holdsColor,
  face ("smile"), label (red callout), labelDir (1|-1), noShadow, poseOverride {lean, head, ua, fa, th, sh}
  poses: stand walk trudge sit slump offer hold phone wipe sitphone sitreach hunch
- bust (close-up head+shoulders): x, y (head centre), h (head height %), facing (-1|0|1), color, ghost,
  expr (neutral|smile|hopeful|sad|teary|tired|worried|closed|sleep|back = back of head for OTS), hair (short|long|bun|grey)
- props (x, y = bottom centre on the ground; s = scale; most take color, ghost):
  cup(steam) tickets phone(w,text) paper(w,text) bench(w,s) bus_shelter(w,h) car(w,facing) car_window(w,h)
  table(w,h) counter(w,h) espresso door(w,h,text) window(w,h) building(w,h) tree(h) lamp(h)
  cafe_table tray lunch_table(w,s) crowd(x,y,n,spread,h,ghost,colors[],offset)
- street: vp [x,y], edges [x at bottom…], horizon false, ghost
- ground: y; rect: x,y,w,h,color,noline; wash: points[[x,y]…], color, opacity; shade: points (hatching)
- line: from,to; text: x,y,text,size,color(red|blue|hex),anchor; label: x,y,text,dir
- dots (top-down crowds: sheep, lanterns, leaves, people): points [[x,y]…], r (% width), ar (aspect), fill (hex), ghost
- ellipse: x,y (centre), w,h, color, washOpacity, noline; outline: points, open, stroke (red|blue|hex), sw, dash, ghost
- arrow (blue camera/subject move): from,to,label,bend,color(red); frame (dashed end frame): x,y,w,h,label

## Scale tips
- Sitting figure: bench seat height ≈ 0.25 × figure h. bench `s` ≈ figure h(px) × 0.25 / 38.5. Kid: 0.24.
- Shot sizes: WS figure h 45-55, MS h 60-70 with feet near y 92-98, MCU/CU use bust h 45-55.

shot.photo: path to an approved start-frame JPG; it replaces that shot's sketch on the board (PNG panels still drawn). Use once real frames exist so the board never shows a stale sketch.
Panels with huge SVGs (thousands of dots) are embedded in board.html as JPEG automatically, so the board stays a few MB.
Shape-from-logo trick: rasterize a shape once, then sample a grid of points inside it and pass them to `dots`.

## Type rules
- Every storyboard artifact uses one clean sans serif: Inter (embedded, 400/600/700). No handwriting fonts, no serif or script headings.
- Neutral page colors (white/near-black, gray lines). No orange accent headings or beige "paper" page backgrounds; the sketch panels keep their own paper look.
- Keep headings modest (h1 ~44px max, h2 ~22px) so the page reads clean and legible on a phone.
