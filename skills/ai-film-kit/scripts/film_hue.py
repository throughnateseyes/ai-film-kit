# Usage: python3 film_hue.py frame1.jpg frame2.jpg ...  -> top 3 film hues as OKLCH degrees
import sys, colorsys, math
from PIL import Image
bins = [[0, 0, 0, 0] for _ in range(24)]  # weight, r, g, b
for f in sys.argv[1:]:
    for r, g, b in Image.open(f).convert('RGB').resize((96, 54)).getdata():
        h, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
        if s < .25 or not .2 < v < .95: continue
        w = s * v; k = int(h * 24) % 24
        bins[k][0] += w; bins[k][1] += r*w; bins[k][2] += g*w; bins[k][3] += b*w
def oklch_h(r, g, b):
    lin = [((c/255+.055)/1.055)**2.4 if c/255 > .04045 else c/255/12.92 for c in (r, g, b)]
    l = .4122214708*lin[0]+.5363325363*lin[1]+.0514459929*lin[2]
    m = .2119034982*lin[0]+.6806995451*lin[1]+.1073969566*lin[2]
    s = .0883024619*lin[0]+.2817188376*lin[1]+.6299787005*lin[2]
    l, m, s = (x ** (1/3) for x in (l, m, s))
    a = 1.9779984951*l-2.4285922050*m+.4505937099*s
    bb = .0259040371*l+.7827717662*m-.8086757660*s
    return round(math.degrees(math.atan2(bb, a)) % 360)
tot = sum(x[0] for x in bins) or 1
for w, r, g, b in sorted(bins, reverse=True)[:3]:
    r, g, b = (int(c / w) for c in (r, g, b))
    print(f'--h:{oklch_h(r,g,b)}  share {w/tot:.0%}  sample #{r:02x}{g:02x}{b:02x}')
