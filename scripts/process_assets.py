#!/usr/bin/env python3
"""Process brand assets: transparent logo + chicken cutout for hero composition."""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

ASSETS = Path("/home/ubuntu/.cursor/projects/workspace/assets")
OUT = Path("/workspace/public/images")
OUT.mkdir(parents=True, exist_ok=True)

LOGO_SRC = ASSETS / "2b7c7f7e-413d-40b7-8f3e-14005e0707d0.jpg"
CHICKEN_SRC = ASSETS / "2a58a1ac-47a5-4528-b32e-c91872866983.jpg"
MOCKUP_SRC = ASSETS / "ab32991e-5e08-4564-8bb4-4112c641313c.jpg"


def remove_solid_bg(
    img: Image.Image,
    target_rgb: tuple[int, int, int],
    threshold: float = 55.0,
    soft: float = 25.0,
) -> Image.Image:
    """Chroma-key style removal for near-solid backgrounds with soft edges."""
    rgba = img.convert("RGBA")
    arr = np.asarray(rgba).astype(np.float32)
    rgb = arr[:, :, :3]
    tr, tg, tb = target_rgb
    dist = np.sqrt((rgb[:, :, 0] - tr) ** 2 + (rgb[:, :, 1] - tg) ** 2 + (rgb[:, :, 2] - tb) ** 2)
    alpha = np.clip((dist - threshold + soft) / soft, 0, 1) * 255.0
    # Keep existing non-opaque pixels from source if any
    out = arr.copy()
    out[:, :, 3] = np.minimum(out[:, :, 3], alpha)
    return Image.fromarray(out.astype(np.uint8), "RGBA")


def process_logo() -> Path:
    img = Image.open(LOGO_SRC)
    # Sample corners to confirm red bg
    px = img.convert("RGB")
    corners = [px.getpixel((5, 5)), px.getpixel((px.width - 6, 5)), px.getpixel((5, px.height - 6))]
    avg = tuple(int(sum(c[i] for c in corners) / len(corners)) for i in range(3))
    print("Logo corner avg RGB:", avg)

    # Red background removal — tight threshold around brand red
    cut = remove_solid_bg(img, avg, threshold=48, soft=22)

    # Clean residual fringe near red
    arr = np.asarray(cut).astype(np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    is_reddish = (r > 140) & (r > g * 1.35) & (r > b * 1.35) & (g < 110) & (b < 110)
    fringe = is_reddish & (a < 250) & (a > 5)
    arr[fringe, 3] = 0
    # Despill residual red on semi-transparent edge pixels
    edge = (a > 10) & (a < 230) & is_reddish
    arr[edge, 0] = np.minimum(arr[edge, 0], np.maximum(arr[edge, 1], arr[edge, 2]) * 1.05)
    result = Image.fromarray(arr.astype(np.uint8), "RGBA")

    # Crop to content with small padding
    bbox = result.getbbox()
    if bbox:
        pad = 8
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(result.width, bbox[2] + pad)
        bottom = min(result.height, bbox[3] + pad)
        result = result.crop((left, top, right, bottom))

    out = OUT / "logo-petros.png"
    result.save(out, "PNG", optimize=True)
    print(f"Saved logo {out} size={result.size}")
    return out


def process_chicken_cutout() -> Image.Image:
    img = Image.open(CHICKEN_SRC).convert("RGBA")
    arr = np.asarray(img).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Blue screen: high blue, blue dominates
    blue_dist = np.sqrt((r - 30) ** 2 + (g - 70) ** 2 + (b - 200) ** 2)
    # Also catch lighter/darker blue variants
    is_blue = (b > 120) & (b > r + 40) & (b > g + 20)
    # White plate: high luminance near-neutral
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    is_plate = (lum > 185) & (sat < 35) & ~is_blue

    alpha = np.ones_like(r) * 255.0
    # Soft blue key
    blue_soft = np.clip((blue_dist - 70) / 35, 0, 1)
    alpha = np.minimum(alpha, blue_soft * 255)
    alpha[is_blue & (blue_dist < 95)] = 0
    # Soft plate removal
    plate_factor = np.clip((220 - lum) / 40, 0, 1)
    alpha = np.where(is_plate, np.minimum(alpha, plate_factor * 180), alpha)
    alpha[is_plate & (lum > 210)] = 0

    out = arr.copy()
    out[:, :, 3] = alpha

    # Despill blue edges
    edge = (alpha > 5) & (alpha < 220) & ((b > r + 15) | (b > g + 10))
    out[edge, 2] = np.minimum(out[edge, 2], (out[edge, 0] + out[edge, 1]) / 2)

    result = Image.fromarray(out.astype(np.uint8), "RGBA")
    # Mild cleanup
    alpha_img = result.split()[-1].filter(ImageFilter.MedianFilter(3))
    result.putalpha(alpha_img)

    bbox = result.getbbox()
    if bbox:
        result = result.crop(bbox)

    cut_path = OUT / "chicken-cutout.png"
    result.save(cut_path, "PNG")
    print(f"Saved chicken cutout {cut_path} size={result.size}")
    return result


def make_noise(size: tuple[int, int], opacity: int = 28) -> Image.Image:
    w, h = size
    noise = np.random.randint(0, 255, (h, w), dtype=np.uint8)
    layer = Image.fromarray(noise, "L").convert("RGBA")
    layer.putalpha(opacity)
    return layer


def create_grill_hero(chicken: Image.Image) -> Path:
    W, H = 1600, 1200
    canvas = Image.new("RGBA", (W, H), (16, 13, 11, 255))
    draw = ImageDraw.Draw(canvas, "RGBA")

    # Dark ambient gradient
    for y in range(H):
        t = y / H
        # warmer near bottom (coals), smokier mid
        r = int(16 + 40 * (t ** 2))
        g = int(10 + 12 * t)
        b = int(8 + 4 * t)
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Glowing coals zone
    coal_top = int(H * 0.62)
    for i in range(180):
        x = np.random.randint(80, W - 80)
        y = np.random.randint(coal_top, H - 40)
        radius = np.random.randint(6, 22)
        heat = np.random.random()
        if heat > 0.65:
            color = (255, int(80 + 100 * heat), 10, int(160 + 60 * heat))
        elif heat > 0.35:
            color = (220, int(40 + 40 * heat), 8, 140)
        else:
            color = (40, 18, 10, 200)
        draw.ellipse([x - radius, y - radius, x + radius, y + radius], fill=color)

    # Soft coal glow
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse([W * 0.15, H * 0.55, W * 0.85, H * 1.05], fill=(255, 90, 10, 70))
    glow = glow.filter(ImageFilter.GaussianBlur(60))
    canvas = Image.alpha_composite(canvas, glow)

    # Metal grill grates
    grate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    g = ImageDraw.Draw(grate)
    y0 = int(H * 0.48)
    y1 = int(H * 0.78)
    for i, y in enumerate(range(y0, y1, 28)):
        shade = 70 + (i % 3) * 12
        g.line([(60, y), (W - 60, y)], fill=(shade, shade - 8, shade - 18, 230), width=5)
        # highlight edge
        g.line([(60, y - 2), (W - 60, y - 2)], fill=(140, 120, 90, 90), width=1)
    # vertical supports
    for x in (120, W // 2, W - 120):
        g.line([(x, y0 - 10), (x, y1 + 20)], fill=(55, 45, 35, 200), width=6)
    canvas = Image.alpha_composite(canvas, grate)

    # Flames
    flames = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fd = ImageDraw.Draw(flames)
    for _ in range(35):
        x = np.random.randint(int(W * 0.2), int(W * 0.8))
        base = np.random.randint(int(H * 0.58), int(H * 0.72))
        hgt = np.random.randint(40, 120)
        wdt = np.random.randint(10, 28)
        # layered flame shapes
        fd.ellipse([x - wdt, base - hgt, x + wdt, base + 10], fill=(255, 160, 20, 110))
        fd.ellipse([x - wdt // 2, base - int(hgt * 0.75), x + wdt // 2, base], fill=(255, 220, 80, 130))
        fd.ellipse([x - wdt // 3, base - int(hgt * 0.45), x + wdt // 3, base - 5], fill=(255, 250, 200, 150))
    flames = flames.filter(ImageFilter.GaussianBlur(4))
    canvas = Image.alpha_composite(canvas, flames)

    # Smoke wisps
    smoke = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(smoke)
    for i in range(12):
        x = int(W * (0.25 + 0.05 * i))
        y = int(H * (0.18 + 0.02 * (i % 4)))
        sd.ellipse([x, y, x + 180, y + 220], fill=(180, 170, 160, 18))
    smoke = smoke.filter(ImageFilter.GaussianBlur(28))
    canvas = Image.alpha_composite(canvas, smoke)

    # Place chicken on grill
    target_w = int(W * 0.72)
    ratio = chicken.width / max(chicken.height, 1)
    target_h = int(target_w / ratio)
    chick = chicken.resize((target_w, target_h), Image.Resampling.LANCZOS)
    # Warm color grade
    chick = ImageEnhance.Color(chick).enhance(1.08)
    chick = ImageEnhance.Contrast(chick).enhance(1.05)
    cx = (W - target_w) // 2
    cy = int(H * 0.22)
    canvas.alpha_composite(chick, (cx, cy))

    # Bottom vignette / ember reflection on chicken underside hint
    vignette = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    vd = ImageDraw.Draw(vignette)
    vd.rectangle([0, 0, W, int(H * 0.12)], fill=(0, 0, 0, 90))
    vd.rectangle([0, int(H * 0.88), W, H], fill=(0, 0, 0, 110))
    vignette = vignette.filter(ImageFilter.GaussianBlur(20))
    canvas = Image.alpha_composite(canvas, vignette)

    # Texture noise
    noise = make_noise((W, H), 18)
    canvas = Image.alpha_composite(canvas, noise)

    out = OUT / "hero-chicken-grill.jpg"
    canvas.convert("RGB").save(out, "JPEG", quality=90, optimize=True)
    print(f"Saved hero {out}")

    # Also save a transparent-friendly webp version of composition for layering
    out_png = OUT / "hero-chicken-grill.png"
    canvas.save(out_png, "PNG", optimize=True)
    return out


def create_textures() -> None:
    # Dark charcoal texture
    W, H = 1200, 800
    dark = Image.new("RGB", (W, H), (16, 13, 11))
    noise = np.random.randint(-12, 13, (H, W, 3), dtype=np.int16)
    base = np.array(dark, dtype=np.int16)
    base = np.clip(base + noise, 0, 255).astype(np.uint8)
    Image.fromarray(base).save(OUT / "texture-charcoal.jpg", quality=85)

    # Cream parchment
    cream = np.full((H, W, 3), [241, 223, 192], dtype=np.int16)
    cream += np.random.randint(-10, 11, cream.shape, dtype=np.int16)
    # subtle fiber lines
    for _ in range(40):
        y = np.random.randint(0, H)
        cream[y : y + 1, :, :] = np.clip(cream[y : y + 1, :, :] - 8, 0, 255)
    Image.fromarray(np.clip(cream, 0, 255).astype(np.uint8)).save(
        OUT / "texture-parchment.jpg", quality=88
    )
    print("Saved textures")


def create_brush_svg_assets() -> None:
    # Yellow brush stroke as PNG via PIL for reliability
    W, H = 900, 180
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Irregular brush shape
    points = [
        (20, 90),
        (60, 40),
        (200, 25),
        (450, 20),
        (700, 30),
        (860, 55),
        (880, 95),
        (850, 140),
        (600, 160),
        (300, 155),
        (80, 135),
        (20, 90),
    ]
    d.polygon(points, fill=(255, 196, 0, 245))
    # Rough edges with extra blobs
    for x in range(30, W - 30, 40):
        ry = 25 + (x % 17)
        d.ellipse([x, ry, x + 50, ry + 30], fill=(255, 196, 0, 200))
        d.ellipse([x, H - ry - 35, x + 45, H - ry], fill=(255, 196, 0, 200))
    img = img.filter(ImageFilter.GaussianBlur(1))
    img.save(OUT / "brush-yellow.png", "PNG")

    # Cream brush for delivery banner
    cream_brush = Image.new("RGBA", (1100, 120), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(cream_brush)
    pts = [
        (10, 60),
        (40, 20),
        (300, 10),
        (700, 8),
        (1000, 25),
        (1080, 55),
        (1040, 100),
        (600, 112),
        (200, 105),
        (30, 90),
    ]
    d2.polygon(pts, fill=(241, 223, 192, 250))
    cream_brush.save(OUT / "brush-cream.png", "PNG")
    print("Saved brush assets")


def create_torn_edge() -> None:
    W, H = 1600, 80
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Cream torn paper silhouette
    ys = []
    y = 40
    for x in range(0, W + 1, 8):
        y = int(np.clip(y + np.random.randint(-6, 7), 18, 62))
        ys.append((x, y))
    poly = [(0, H), *ys, (W, H)]
    d.polygon(poly, fill=(241, 223, 192, 255))
    # shadow under tear
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    poly_s = [(0, H), *[(x, y - 4) for x, y in ys], (W, H)]
    sd.polygon(poly_s, fill=(0, 0, 0, 50))
    shadow = shadow.filter(ImageFilter.GaussianBlur(3))
    out = Image.alpha_composite(shadow, img)
    out.save(OUT / "torn-edge-top.png", "PNG")
    out.transpose(Image.Transpose.FLIP_TOP_BOTTOM).save(OUT / "torn-edge-bottom.png", "PNG")
    print("Saved torn edges")


def create_athens_skyline() -> None:
    W, H = 1600, 280
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Warm gold silhouette layers
    colors = [(90, 50, 20, 255), (140, 80, 25, 255), (200, 130, 40, 230), (229, 169, 0, 200)]

    # Far hills
    d.polygon([(0, H), (0, 180), (200, 150), (400, 170), (700, 140), (1000, 160), (1300, 145), (1600, 170), (1600, H)], fill=colors[0])
    # Mid buildings
    for x in range(40, W, 55):
        bw = np.random.randint(28, 48)
        bh = np.random.randint(40, 110)
        base = H - 30
        d.rectangle([x, base - bh, x + bw, base], fill=colors[1])
        # tiny windows
        for wy in range(base - bh + 8, base - 8, 14):
            for wx in range(x + 6, x + bw - 6, 10):
                if np.random.random() > 0.55:
                    d.rectangle([wx, wy, wx + 4, wy + 6], fill=(255, 200, 80, 120))

    # Acropolis / Parthenon centerpiece
    ax = W // 2 - 90
    # rock
    d.polygon([(ax - 40, H - 40), (ax + 40, H - 130), (ax + 200, H - 125), (ax + 280, H - 40)], fill=colors[2])
    # Parthenon columns
    temple_y = H - 125
    d.rectangle([ax + 70, temple_y - 55, ax + 190, temple_y], fill=colors[3])
    for i in range(6):
        cx = ax + 78 + i * 18
        d.rectangle([cx, temple_y - 50, cx + 8, temple_y], fill=(255, 210, 120, 255))
    # pediment
    d.polygon([(ax + 65, temple_y - 55), (ax + 130, temple_y - 85), (ax + 195, temple_y - 55)], fill=colors[3])

    # Warm glow behind
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([W // 2 - 200, 20, W // 2 + 200, 200], fill=(229, 169, 0, 35))
    glow = glow.filter(ImageFilter.GaussianBlur(30))
    img = Image.alpha_composite(glow, img)
    img.save(OUT / "athens-skyline.png", "PNG")
    print("Saved athens skyline")


def create_parthenon_icon() -> None:
    W, H = 80, 60
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    gold = (229, 169, 0, 230)
    d.polygon([(8, 28), (40, 6), (72, 28)], fill=gold)  # pediment
    d.rectangle([12, 28, 68, 52], fill=gold)
    for i in range(5):
        x = 16 + i * 11
        d.rectangle([x, 30, x + 5, 52], fill=(16, 13, 11, 255))
    img.save(OUT / "parthenon-icon.png", "PNG")
    print("Saved parthenon icon")


def create_rotary_phone() -> None:
    W, H = 220, 220
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    white = (255, 249, 239, 230)
    # body
    d.ellipse([40, 70, 180, 200], outline=white, width=3)
    d.ellipse([70, 100, 150, 170], outline=white, width=2)
    # holes
    for i in range(8):
        ang = i * (360 / 8) - 90
        rad = math.radians(ang)
        cx, cy = 110 + int(math.cos(rad) * 28), 135 + int(math.sin(rad) * 28)
        d.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], outline=white, width=2)
    # handset
    d.arc([30, 30, 190, 120], 200, 340, fill=white, width=6)
    d.ellipse([35, 55, 65, 85], outline=white, width=3)
    d.ellipse([155, 55, 185, 85], outline=white, width=3)
    img.save(OUT / "rotary-phone.png", "PNG")
    print("Saved rotary phone")


def copy_mockup_ref() -> None:
    img = Image.open(MOCKUP_SRC)
    img.save(OUT / "mockup-reference.jpg", quality=90)
    print("Copied mockup reference")


def main() -> None:
    np.random.seed(42)
    process_logo()
    chicken = process_chicken_cutout()
    create_grill_hero(chicken)
    create_textures()
    create_brush_svg_assets()
    create_torn_edge()
    create_athens_skyline()
    create_parthenon_icon()
    create_rotary_phone()
    copy_mockup_ref()
    print("Done.")


if __name__ == "__main__":
    main()
