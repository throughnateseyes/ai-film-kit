#!/usr/bin/env python3
"""Proportion/scale reviewer for stills.
Usage: python3 scale_check.py frame.json
frame.json: {"camera_in": 47,                      # camera height in inches (assumed or from spec)
  "ref": {"name":"door","foot":325,"top":117,"in":80},   # a known-height object standing on the floor
  "objects":[{"name":"table","foot":398,"top":275,"left":275,"right":538,"expect_h":[28,31],"expect_w":[46,64]}, ...]}
Pixel y grows downward. foot = y where the object touches the floor; top = y of its top.
Method: horizon y from the reference (h_px/(foot-horizon) = H/camera); then for any object,
inches per px at its foot = camera_in/(foot-horizon)."""
import json, sys
f = json.load(open(sys.argv[1])); cam = f["camera_in"]; r = f["ref"]
hz = r["foot"] - (r["foot"] - r["top"]) * cam / r["in"]
print(f"horizon y = {hz:.0f}  (camera {cam} in)")
bad = 0
for o in f["objects"]:
    k = cam / (o["foot"] - hz)                       # inches per px at that depth
    h = (o["foot"] - o["top"]) * k
    line = f"{o['name']:<14} height {h:5.1f} in"
    if "left" in o: line += f"  width {(o['right']-o['left'])*k:5.1f} in"
    flag = []
    for key, val in (("expect_h", h), ("expect_w", (o.get('right',0)-o.get('left',0))*k)):
        if key in o and not (o[key][0] <= val <= o[key][1]):
            flag.append(f"{key[-1]} outside {o[key]}")
    if flag: bad += 1; line += "   <-- " + "; ".join(flag)
    print(line)
print("PASS" if not bad else f"{bad} object(s) out of range")
