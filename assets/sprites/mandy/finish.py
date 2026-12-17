#!/usr/bin/env python3
"""Finish remaining anims with a fast numpy chroma (no flood-fill)."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path("/workspace")
OUT = ROOT / "public" / "avatar"
WORK = ROOT / "assets" / "sprites" / "mandy"
PREV = WORK / "previews"
FRAMES = WORK / "frames"

VIDEOS = {
    "eat": ROOT / "artifacts/imagine_videos/f9f8a573-58c2-4951-9af4-a60cb6ce7080.mp4",
    "play": ROOT / "artifacts/imagine_videos/060c342e-184d-40fb-9158-5b0f6cbcb138.mp4",
}
SAMPLE = {
    "eat": list(range(10, 42, 4)),
    "play": list(range(12, 36, 3)),
}
HEIGHT = {"eat": 380, "play": 260, "happy": 420, "blink": 420}
STILLS = {
    "happy": ROOT / "artifacts/imagine_images/72f8f68e-433b-4336-b6bd-c5b8b9fd3368.jpg",
    "blink": ROOT / "artifacts/imagine_images/155b3dbe-1f01-41c7-aa74-cb5ab27e5142.jpg",
}


def extract(video: Path, dest: Path) -> list[Path]:
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.glob("*.png"):
        old.unlink()
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(video), "-vf", "fps=12,scale=720:-1", str(dest / "%04d.png")],
        check=True,
        capture_output=True,
    )
    return sorted(dest.glob("*.png"))


def chroma(im: Image.Image, erode: int = 3) -> Image.Image:
    if max(im.size) > 900:
        im = im.copy()
        im.thumbnail((900, 900), Image.Resampling.LANCZOS)
    rgba = np.array(im.convert("RGBA"))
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
    magentaish = (r > 145) & (b > 95) & (g < 85) & ((r + b) / 2 - g > 45)
    mask = (dist < 68) | magentaish
    rgba[mask, 3] = 0
    rgba[rgba[:, :, 3] == 0, :3] = 0
    out = Image.fromarray(rgba, "RGBA")
    if erode:
        alpha = out.split()[3].filter(ImageFilter.MinFilter(erode))
        out.putalpha(alpha)
        arr = np.array(out)
        arr[arr[:, :, 3] == 0, :3] = 0
        out = Image.fromarray(arr, "RGBA")
    return out


def bbox(im: Image.Image):
    a = np.array(im.split()[3])
    ys, xs = np.where(a > 24)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def align(images: list[Image.Image], height: int, pad: int = 8) -> list[Image.Image]:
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
        frames.append(bg.convert("P", palette=Image.Palette.ADAPTIVE, colors=240))
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=ms, loop=0, disposal=2)


def process_video(name: str):
    print("==", name)
    frames = extract(VIDEOS[name], FRAMES / name)
    idxs = [i for i in SAMPLE[name] if i < len(frames)]
    picked = [chroma(Image.open(frames[i])) for i in idxs]
    aligned = align(picked, HEIGHT[name])
    dest = OUT / name
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir()
    for i, im in enumerate(aligned):
        im.save(dest / f"{i:02d}.webp", "WEBP", quality=82, method=6)
    gif(aligned, PREV / f"{name}.gif", 90)
    aligned[0].save(PREV / f"{name}-0.png")
    aligned[len(aligned) // 2].save(PREV / f"{name}-mid.png")
    print(" ", len(aligned), aligned[0].size)


def process_still(name: str):
    print("==", name)
    aligned = align([chroma(Image.open(STILLS[name]))], HEIGHT[name])
    aligned[0].save(OUT / f"{name}.webp", "WEBP", quality=82, method=6)
    aligned[0].save(PREV / f"{name}.png")
    print(" ", aligned[0].size)


if __name__ == "__main__":
    PREV.mkdir(parents=True, exist_ok=True)
    for n in VIDEOS:
        process_video(n)
    for n in STILLS:
        process_still(n)
    print("ok")
