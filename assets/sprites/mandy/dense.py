#!/usr/bin/env python3
"""Export denser consecutive loops from already-extracted video frames."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

WORK = Path("/workspace/assets/sprites/mandy")
OUT = Path("/workspace/public/avatar")
PREV = WORK / "previews"
FRAMES = WORK / "frames"

JOBS = [
    # name, start_idx (1-based files), count, height
    ("sit", 8, 24, 320),
    ("walk", 16, 16, 200),
    ("sleep", 10, 24, 176),
    ("play", 14, 16, 200),
]


def chroma(im: Image.Image, erode: int = 3) -> Image.Image:
    im = im.convert("RGBA")
    if max(im.size) > 720:
        im = im.copy()
        im.thumbnail((720, 720), Image.Resampling.LANCZOS)
    rgba = np.array(im)
    rgb = rgba[:, :, :3].astype(np.float32)
    h, w = rgb.shape[:2]
    band = min(8, h, w)
    edges = np.concatenate(
        [
            rgb[:band].reshape(-1, 3),
            rgb[-band:].reshape(-1, 3),
            rgb[:, :band].reshape(-1, 3),
            rgb[:, -band:].reshape(-1, 3),
        ]
    )
    key = np.median(edges, axis=0)
    dist = np.linalg.norm(rgb - key, axis=2)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    magentaish = (r > 145) & (b > 90) & (g < 90) & ((r + b) / 2 - g > 40)
    mask = (dist < 70) | magentaish
    rgba[mask, 3] = 0
    rgba[rgba[:, :, 3] == 0, :3] = 0
    out = Image.fromarray(rgba, "RGBA")
    alpha = out.split()[3].filter(ImageFilter.MinFilter(erode))
    out.putalpha(alpha)
    arr = np.array(out)
    arr[arr[:, :, 3] == 0, :3] = 0
    return Image.fromarray(arr, "RGBA")


def bbox(im: Image.Image):
    a = np.array(im.split()[3])
    ys, xs = np.where(a > 24)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def align(images: list[Image.Image], height: int, pad: int = 6) -> list[Image.Image]:
    boxes = [bbox(im) for im in images]
    x0 = max(0, min(b[0] for b in boxes) - pad)
    y0 = max(0, min(b[1] for b in boxes) - pad)
    x1 = min(images[0].width, max(b[2] for b in boxes) + pad)
    y1 = min(images[0].height, max(b[3] for b in boxes) + pad)
    cropped = [im.crop((x0, y0, x1, y1)) for im in images]
    cw, ch = cropped[0].size
    nw = max(1, int(round(cw * (height / ch))))
    return [im.resize((nw, height), Image.Resampling.LANCZOS) for im in cropped]


def gif(images, path: Path, ms: int):
    frames = []
    for im in images:
        bg = Image.new("RGBA", im.size, (18, 17, 20, 255))
        bg.alpha_composite(im)
        frames.append(bg.convert("P", palette=Image.Palette.ADAPTIVE, colors=220))
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=ms, loop=0, disposal=2)


def run(name: str, start: int, count: int, height: int):
    src = sorted((FRAMES / name).glob("*.png"))
    if len(src) < start + count - 1:
        raise SystemExit(f"{name}: only {len(src)} frames, need {start + count - 1}")
    picked = [chroma(Image.open(src[start - 1 + i])) for i in range(count)]
    aligned = align(picked, height)
    dest = OUT / name
    dest.mkdir(exist_ok=True)
    for old in dest.glob("*.webp"):
        old.unlink()
    for i, im in enumerate(aligned):
        im.save(dest / f"{i:02d}.webp", "WEBP", quality=80, method=4)
    gif(aligned, PREV / f"{name}-dense.gif", 70 if name in ("walk", "play") else 90)
    print(name, len(aligned), aligned[0].size)


if __name__ == "__main__":
    PREV.mkdir(parents=True, exist_ok=True)
    for job in JOBS:
        run(*job)
    print("ok")
