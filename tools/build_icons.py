"""Draw the site's icons and link-preview image from the Scarlet Thread mark (brand/favicon.svg) into source/:
favicon.svg, favicon.ico (16/32/48), icon-192.png, icon-512.png, apple-touch-icon.png (180), and og-image.png
(1200x630, shown when a link is shared or searched). Run once after changing the mark:
    python3 tools/build_icons.py
PIL has no SVG renderer, so the mark's cross and thread are drawn here from the same 64x64 coordinates."""
import shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'source'
INK, PAPER, THREAD_LIGHT = '#1D2230', '#E8E8E3', '#D4707E'


def bezier(p0, p1, p2, p3, n=400):
    return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d
                  for a, b, c, d in zip(p0, p1, p2, p3)) for t in (i / n for i in range(n + 1))]


# M6 27 C14 19 22 33 32 25 S48 18 55 26 C58 30 56 36 52 38 (the S reflects 22,33 through 32,25 to 42,17)
THREAD = (bezier((6, 27), (14, 19), (22, 33), (32, 25)) + bezier((32, 25), (42, 17), (48, 18), (55, 26))
          + bezier((55, 26), (58, 30), (56, 36), (52, 38)))


def stroke(d, pts, width, fill):
    # A round brush stamped along the densely sampled path: smooth joins and round caps, like the SVG stroke.
    r = width / 2
    for x, y in pts:
        d.ellipse((x - r, y - r, x + r, y + r), fill=fill)


def mark(size, tile=True):
    """The mark at size px, drawn 8x larger and scaled down for smooth edges."""
    k = size * 8 / 64
    img = Image.new('RGBA', (size * 8,) * 2, (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if tile:
        d.rounded_rectangle((0, 0, 64 * k - 1, 64 * k - 1), radius=14 * k, fill=INK)
    d.rounded_rectangle((29 * k, 6 * k, 35 * k, 58 * k), radius=1.5 * k, fill=PAPER)
    pts = [(x * k, y * k) for x, y in THREAD]
    stroke(d, pts, 8.5 * k, INK)
    stroke(d, pts, 4 * k, THREAD_LIGHT)
    return img.resize((size, size), Image.LANCZOS)


def og_image():
    w, h = 1200, 630
    img = Image.new('RGB', (w, h), INK)
    m = mark(300)
    img.paste(m, (150, (h - 300) // 2), m)
    d = ImageDraw.Draw(img)
    fonts = '/System/Library/Fonts/Supplemental/'
    title = ImageFont.truetype(fonts + 'Georgia.ttf', 72)
    sub = ImageFont.truetype(fonts + 'Georgia Italic.ttf', 34)
    x = 510
    # Letter-spaced like the site header's wordmark
    cx = x
    for ch in 'SCARLET':
        d.text((cx, 220), ch, font=title, fill=PAPER)
        cx += d.textlength(ch, font=title) + 10
    cx = x
    for ch in 'THREAD':
        d.text((cx, 305), ch, font=title, fill=PAPER)
        cx += d.textlength(ch, font=title) + 10
    d.line((x, 410, x + 90, 410), fill=THREAD_LIGHT, width=4)
    d.text((x, 435), 'The story of Scripture, connected', font=sub, fill='#ADA6BE')
    return img


def main():
    shutil.copyfile(ROOT / 'brand' / 'favicon.svg', SRC / 'favicon.svg')
    mark(256).save(SRC / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
    for n in (192, 512):
        mark(n).save(SRC / f'icon-{n}.png')
    # iOS rounds the corners itself and shows transparency as black, so the touch icon is a full square.
    touch = Image.new('RGBA', (180, 180), INK)
    touch.alpha_composite(mark(180))
    touch.convert('RGB').save(SRC / 'apple-touch-icon.png')
    og_image().save(SRC / 'og-image.png', optimize=True)
    print('Wrote favicon.svg, favicon.ico, icon-192.png, icon-512.png, apple-touch-icon.png, og-image.png to source/')


if __name__ == '__main__':
    main()
