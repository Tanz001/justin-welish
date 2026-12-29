from PIL import Image, ImageFilter, ImageDraw
from collections import deque
import math

SRC = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait.png'
CUT = r'd:\WEB PROJECTS\link\justin-welish\public\justin-cutout.png'
THEME = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait-theme.jpg'

src = Image.open(SRC).convert('RGBA')
w, h = src.size
px = src.load()

# Flood-fill background from the image border.
visited = [[False] * w for _ in range(h)]
is_bg = [[False] * w for _ in range(h)]
q = deque()


def neighbors(x, y):
    for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
        if 0 <= nx < w and 0 <= ny < h:
            yield nx, ny


def similar(a, b, tol):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2) <= tol


# Seed all border pixels
for x in range(w):
    q.append((x, 0, px[x, 0][:3]))
    q.append((x, h - 1, px[x, h - 1][:3]))
for y in range(h):
    q.append((0, y, px[0, y][:3]))
    q.append((w - 1, y, px[w - 1, y][:3]))

TOL = 38
while q:
    x, y, seed = q.popleft()
    if visited[y][x]:
        continue
    visited[y][x] = True
    cur = px[x, y][:3]
    # Don't eat the subject: skin / shirt / glasses stay
    r, g, b = cur
    skin = r > 95 and r > b + 16 and g > b - 4 and (r + g + b) > 250
    shirt = y > int(h * 0.58) and b + 8 >= r and (r + g + b) > 70
    if skin or shirt:
        continue
    if not similar(cur, seed, TOL) and not similar(cur, (90, 88, 84), 46):
        continue
    is_bg[y][x] = True
    for nx, ny in neighbors(x, y):
        if not visited[ny][nx]:
            q.append((nx, ny, cur))

mask = Image.new('L', (w, h), 255)
mp = mask.load()
for y in range(h):
    for x in range(w):
        if is_bg[y][x]:
            mp[x, y] = 0

mask = mask.filter(ImageFilter.GaussianBlur(radius=1.4))
mask = mask.point(lambda v: 0 if v < 20 else (255 if v > 235 else v))

cut = src.copy()
cut.putalpha(mask)
cut.save(CUT)

# Cream editorial plate with soft forest glow behind subject
plate = Image.new('RGBA', (w, h), (250, 243, 232, 255))
glow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
draw = ImageDraw.Draw(glow)
draw.ellipse((int(w * 0.12), int(h * 0.08), int(w * 0.88), int(h * 0.92)), fill=(47, 62, 44, 38))
glow = glow.filter(ImageFilter.GaussianBlur(radius=48))
plate.alpha_composite(glow)
plate.alpha_composite(cut)
plate.convert('RGB').save(THEME, quality=93)
print('flood cutout saved')
