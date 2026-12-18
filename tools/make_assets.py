#!/usr/bin/env python3
"""Generate ARA 1477 assets with PIL: logo.svg, print.png, demo.gif.
Reflects the real dark-violet neighbourhood-ring UI. Deterministic."""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(ROOT, "assets")
os.makedirs(ASSETS, exist_ok=True)

BG = (13, 10, 26)
VIOLET = (167, 139, 250)
LIGHT = (237, 233, 254)
MUTED = (167, 159, 208)
MAGENTA = (240, 171, 252)
CARD = (30, 24, 54)
LINE = (76, 58, 125)

GALAXIES = [
    ("MW", 0.0, 100, 0), ("LMC", 0.163, 14, 278), ("SMC", 0.206, 7, 158),
    ("FORNAX", 0.46, 2, 53), ("LEO1", 0.82, 2, 282), ("NGC6822", 1.63, 7, -57),
    ("NGC185", 2.08, 3.5, -202), ("IC10", 2.2, 5, -348), ("IC1613", 2.38, 10, -234),
    ("M32", 2.49, 6.5, -200), ("M31", 2.537, 152, -301), ("NGC147", 2.58, 8, -193),
    ("M110", 2.69, 17, -241), ("M33", 2.73, 61, -179), ("WLM", 3.04, 8, -122),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if os.path.exists(n):
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def draw_map(d, cx, cy, scale, max_dist, highlight=None):
    for r in (0.5, 1, 1.5, 2, 2.5, 3):
        rr = r * scale
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], outline=LINE, width=1)
        d.text((cx + 6, cy - rr - 16), f"{r:.1f} Mly", fill=(143, 134, 196), font=font(13))
    for i, (gid, dist, diam, vel) in enumerate(GALAXIES):
        if dist > max_dist:
            continue
        ang = math.radians(i * 137.508 + 24)
        x, y = cx + dist * scale * math.cos(ang), cy + dist * scale * math.sin(ang)
        rad = min(19, 4.5 + math.sqrt(diam) * 1.25)
        fill = MAGENTA if vel < 0 else (196, 181, 253)
        outline = (255, 255, 255) if gid == highlight else VIOLET
        d.ellipse([x - rad, y - rad, x + rad, y + rad], fill=fill, outline=outline,
                  width=3 if gid == highlight else 2)
        if diam >= 14 or gid == highlight:
            d.text((x + rad + 5, y - 8), gid, fill=(221, 214, 254), font=font(15, True))
    d.text((cx - 70, cy + 30), "You are here — MW", fill=(143, 134, 196), font=font(13))


def frame(max_dist, highlight, w=1200, h=760):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -320, w + 260, 300], fill=(167, 139, 250, 46))
    d.rounded_rectangle([36, 30, 338, 62], 16, outline=VIOLET, fill=(167, 139, 250, 28))
    d.text((52, 38), "ARA 1477 · LOCAL & PRIVATE", fill=(196, 181, 253), font=font(14, True))
    d.text((36, 76), "Local Group Atlas", fill=LIGHT, font=font(44, True))
    d.text((36, 130), "Our galactic neighbourhood, ring by ring.", fill=MUTED, font=font(20))
    # language pills
    for i, lab in enumerate(("EN", "PT", "ES")):
        x = w - 250 + i * 72
        d.rounded_rectangle([x, 36, x + 60, 72], 18,
                            fill=VIOLET if i == 0 else CARD, outline=LINE)
        d.text((x + 17, 46), lab, fill=(30, 16, 51) if i == 0 else MUTED, font=font(16, True))
    # map card
    d.rounded_rectangle([36, 176, 760, 724], 24, fill=(255, 255, 255, 14), outline=LINE, width=2)
    d.text((60, 192), "Neighbourhood map", fill=LIGHT, font=font(22, True))
    draw_map(d, 398, 472, 228 / 3.2, max_dist, highlight)
    # side stats + detail
    d.rounded_rectangle([784, 176, 1164, 724], 24, fill=(255, 255, 255, 14), outline=LINE, width=2)
    shown = sum(1 for g in GALAXIES if g[1] <= max_dist)
    stats = [(f"{shown} / 15", "IN THE ATLAS"), ("LMC", "NEAREST NEIGHBOUR"),
             ("M31", "LARGEST GALAXY"), ("10", "APPROACHING US")]
    for i, (v, lab) in enumerate(stats):
        x = 812 + (i % 2) * 180
        y = 198 + (i // 2) * 86
        d.text((x, y), v, fill=(255, 255, 255), font=font(30, True))
        d.text((x, y + 40), lab, fill=MUTED, font=font(12, True))
    d.line([812, 386, 1136, 386], fill=LINE, width=1)
    d.text((812, 402), "Galaxy card", fill=LIGHT, font=font(20, True))
    d.text((812, 434), "Andromeda (M31)", fill=(255, 255, 255), font=font(26, True))
    d.text((812, 468), "APPROACHING", fill=VIOLET, font=font(14, True))
    rows = [("Distance", "2.537 Mly"), ("Absolute magnitude", "-21.01"),
            ("Diameter", "152 kly"), ("Radial velocity", "-301 km/s"),
            ("Light travel time", "2.54 Myr"), ("Approach estimate", "2.53 Gyr"),
            ("Size vs Milky Way", "1.52x")]
    for i, (k, v) in enumerate(rows):
        y = 500 + i * 30
        d.text((812, y), k, fill=MUTED, font=font(15))
        tw = d.textlength(v, font=font(15, True))
        d.text((1136 - tw, y), v, fill=LIGHT, font=font(15, True))
    # slider caption
    d.rounded_rectangle([36, 724 - 0, 36, 724], 1, fill=BG)
    return img


def main():
    # logo.svg — concentric rings + violet galaxies
    dots = []
    for i, (gid, dist, diam, vel) in enumerate(GALAXIES):
        ang = math.radians(i * 137.508 + 24)
        x, y = 128 + dist * 34 * math.cos(ang), 128 + dist * 34 * math.sin(ang)
        rad = min(15, 3.5 + math.sqrt(diam) * 1.0)
        fill = "#f0abfc" if vel < 0 else "#c4b5fd"
        dots.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rad:.1f}" fill="{fill}" stroke="#a78bfa" stroke-width="1.6"/>')
    rings = "\n".join(
        f'<circle cx="128" cy="128" r="{r * 34:.0f}" fill="none" stroke="#4c3a7d" stroke-dasharray="4 6"/>'
        for r in (0.5, 1, 1.5, 2, 2.5, 3))
    logo = f'''<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" role="img" aria-label="ARA 1477 Local Group Atlas logo">
<rect width="256" height="256" rx="48" fill="#0d0a1a"/>
{rings}
{chr(10).join(dots)}
<text x="128" y="240" fill="#ede9fe" font-family="system-ui,sans-serif" font-size="17" font-weight="bold" text-anchor="middle">ARA 1477</text>
</svg>
'''
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as f:
        f.write(logo)

    frame(3.2, "M31").save(os.path.join(ASSETS, "print.png"))

    steps = [(0.3, "LMC"), (0.9, "LEO1"), (1.8, "NGC6822"), (2.6, "M31"),
             (3.2, "M33"), (3.2, "M31"), (3.2, "M31")]
    frames = [frame(md, hl, 960, 608) for md, hl in steps]
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=650, loop=0)
    print("assets: logo.svg print.png demo.gif")


if __name__ == "__main__":
    main()
