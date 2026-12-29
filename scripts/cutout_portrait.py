from PIL import Image, ImageFilter, ImageEnhance
import math

SRC = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait.png'
CUT = r'd:\WEB PROJECTS\link\justin-welish\public\justin-cutout.png'
THEME = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait-theme.jpg'

src = Image.open(SRC).convert('RGBA')
w, h = src.size
px = src.load()

samples = []
for x, y in [(8, 8), (w - 9, 8), (8, h - 9), (w - 9, h - 9), (w // 2, 8), (8, h // 2), (w - 9, h // 2)]:
    r, g, b, a = px[x, y]
    samples.append((r, g, b))
bg = tuple(sum(c[i] for c in samples) // len(samples) for i in range(3))
print('bg', bg, 'samples', samples)

mask = Image.new('L', (w, h), 0)
mp = mask.load()
br, bgc, bb = bg


def dist(r, g, b):
    return math.sqrt((r - br) ** 2 + (g - bgc) ** 2 + (b - bb) ** 2)


for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        d = dist(r, g, b)
        skin = r > 90 and r > b + 18 and g > b and (r + g + b) > 240
        gold = r > 120 and g > 90 and b < 90
        if skin or gold:
            alpha = 255
        elif d < 22:
            alpha = 0
        elif d < 42:
            alpha = int((d - 22) / 20 * 255)
        else:
            alpha = 255
        if y > h * 0.62 and d > 16:
            alpha = max(alpha, 230)
        mp[x, y] = alpha

mask = mask.filter(ImageFilter.GaussianBlur(radius=1.6))
mask = mask.point(lambda v: 0 if v < 18 else (255 if v > 230 else v))

cut = src.copy()
cut.putalpha(mask)
cut.save(CUT)

plate = Image.new('RGBA', (w, h), (250, 243, 232, 255))
graded = cut.copy()
rgb = graded.convert('RGB')
rgb = ImageEnhance.Color(rgb).enhance(0.92)
rgb = ImageEnhance.Contrast(rgb).enhance(1.05)
rgb = ImageEnhance.Brightness(rgb).enhance(1.02)
graded = Image.merge('RGBA', (*rgb.split(), graded.split()[-1]))
plate.alpha_composite(graded)
plate.convert('RGB').save(THEME, quality=92)
print('saved', CUT, THEME)
