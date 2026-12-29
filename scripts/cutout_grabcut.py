import cv2
import numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageEnhance

SRC = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait.png'
CUT = r'd:\WEB PROJECTS\link\justin-welish\public\justin-cutout.png'
THEME = r'd:\WEB PROJECTS\link\justin-welish\public\justin-portrait-theme.jpg'

bgr = cv2.imread(SRC, cv2.IMREAD_COLOR)
h, w = bgr.shape[:2]
hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV)

mask = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
bgd = np.zeros((1, 65), np.float64)
fgd = np.zeros((1, 65), np.float64)

# Sure background: outer frame
mask[:12, :] = cv2.GC_BGD
mask[-8:, :] = cv2.GC_BGD
mask[:, :12] = cv2.GC_BGD
mask[:, -12:] = cv2.GC_BGD
mask[: int(h * 0.18), : int(w * 0.18)] = cv2.GC_BGD
mask[: int(h * 0.18), int(w * 0.82) :] = cv2.GC_BGD

# Probable foreground: central portrait body
mask[int(h * 0.08) : int(h * 0.98), int(w * 0.18) : int(w * 0.82)] = cv2.GC_PR_FGD

# Sure foreground: face core
mask[int(h * 0.22) : int(h * 0.58), int(w * 0.32) : int(w * 0.68)] = cv2.GC_FGD

# Sure foreground: shirt / shoulders
shirt = (
    (hsv[:, :, 0] > 90)
    & (hsv[:, :, 0] < 140)
    & (hsv[:, :, 1] > 25)
    & (np.arange(h)[:, None] > int(h * 0.62))
)
mask[shirt] = cv2.GC_FGD

cv2.grabCut(bgr, mask, None, bgd, fgd, 5, cv2.GC_INIT_WITH_MASK)

binary = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype('uint8')

kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))
binary = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel, iterations=2)

num, labels, stats, _ = cv2.connectedComponentsWithStats(binary, connectivity=8)
if num > 1:
    largest = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    binary = np.where(labels == largest, 255, 0).astype('uint8')

# Fill interior holes
flood = binary.copy()
cv2.floodFill(flood, None, (0, 0), 255)
holes = cv2.bitwise_not(flood)
binary = cv2.bitwise_or(binary, holes)

alpha = Image.fromarray(binary, mode='L').filter(ImageFilter.GaussianBlur(radius=1.15))
alpha = alpha.point(lambda v: 0 if v < 18 else (255 if v > 238 else v))

src = Image.open(SRC).convert('RGBA')
cut = src.copy()
cut.putalpha(alpha)
cut.save(CUT)

plate = Image.new('RGBA', (w, h), (250, 243, 232, 255))
glow = Image.new('RGBA', (w, h), (0, 0, 0, 0))
draw = ImageDraw.Draw(glow)
draw.ellipse((int(w * 0.08), int(h * 0.04), int(w * 0.92), int(h * 0.98)), fill=(47, 62, 44, 36))
glow = glow.filter(ImageFilter.GaussianBlur(radius=50))
plate.alpha_composite(glow)

graded = cut.copy()
rgb = graded.convert('RGB')
rgb = ImageEnhance.Color(rgb).enhance(0.92)
rgb = ImageEnhance.Contrast(rgb).enhance(1.05)
graded = Image.merge('RGBA', (*rgb.split(), graded.split()[-1]))
plate.alpha_composite(graded)
plate.convert('RGB').save(THEME, quality=93)
print('refined grabcut saved')
print('fg pixels', int((binary > 0).sum()), 'of', w * h)
