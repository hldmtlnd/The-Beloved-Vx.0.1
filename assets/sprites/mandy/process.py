#!/usr/bin/env python3
"""Chroma-key Mandy videos/stills by edge flood-fill and export aligned WebP loops."""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageSequence

ROOT = Path("/workspace")
OUT_PUBLIC = ROOT / "public" / "avatar"
WORK = ROOT / "assets" / "sprites" / "mandy"
CLEAN = WORK / "clean"
FRAMES = WORK / "frames"
PREVIEWS = WORK / "previews"

VIDEOS = {
    "sit": ROOT / "artifacts/imagine_videos/5eb5fc21-7f2f-4e5e-a743-3377f0b39342.mp4",
    "walk": ROOT / "artifacts/imagine_videos/12e638b8-410a-4c36-8824-1582f7e889b4.mp4",
    "sleep": ROOT / "artifacts/imagine_videos/98fbe04d-c1d9-44dc-93af-6eeb719a9da2.mp4",
    "eat": ROOT / "artifacts/imagine_videos/f9f8a573-58c2-4951-9af4-a60cb6ce7080.mp4",
    "play": ROOT / "artifacts/imagine_videos/060c342e-184d-40fb-9158-5b0f6cbcb138.mp4",
}

STILLS = {
    "happy": ROOT / "artifacts/imagine_images/72f8f68e-433b-4336-b6bd-c5b8b9fd3368.jpg",
    "blink": ROOT / "artifacts/imagine_images/155b3dbe-1f01-41c7-aa74-cb5ab27e5142.jpg",
    "sit-still": ROOT / "artifacts/imagine_images/1a6155b5-fcbf-4eb0-8115-8a9863509da5.jpg",
}

# After extract @ 12fps (72 frames / 6s). Pick a single cycle, not the whole clip.
SAMPLE = {
    "sit": list(range(6, 54, 4)),      # 12 frames, skip settle
    "walk": list(range(14, 30, 2)),    # 8 frames ~ one gait
    "sleep": list(range(8, 56, 4)),    # 12 frames
    "eat": list(range(10, 42, 4)),     # 8 frames
    "play": list(range(12, 36, 3)),    # 8 frames
}

TARGET_H = {
    "sit": 420,
    "walk": 280,
    "sleep": 240,
    "eat": 380,
    "play": 260,
    "happy": 420,
    "blink": 420,
    "sit-still": 420,
}


def extract(video: Path, dest: Path) -> list[Path]:
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.glob("*.png"):
        old.unlink()
    pattern = str(dest / "%04d.png")
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(video), "-vf", "fps=12", pattern],
        check=True,
        capture_output=True,
    )
    frames = sorted(dest.glob("*.png"))
    if not frames:
        raise RuntimeError(f"no frames from {video}")
    return frames


def edge_key_color(rgb: np.ndarray) -> np.ndarray:
    h, w, _ = rgb.shape
    band = 6
    edges = np.concatenate(
        [
            rgb[:band, :, :].reshape(-1, 3),
            rgb[-band:, :, :].reshape(-1, 3),
            rgb[:, :band, :].reshape(-1, 3),
            rgb[:, -band:, :].reshape(-1, 3),
        ]
    )
    return np.median(edges, axis=0).astype(np.float32)


def chroma(im: Image.Image, erode: int = 3) -> Image.Image:
    rgba = np.array(im.convert("RGBA"))
    rgb = rgba[:, :, :3].astype(np.float32)
    h, w = rgb.shape[:2]
    key = edge_key_color(rgb)
    dist = np.linalg.norm(rgb - key, axis=2)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    magentaish = (r > 145) & (b > 95) & (g < 85) & ((r + b) / 2 - g > 45)
    mask = (dist < 62) | magentaish

    visited = np.zeros((h, w), dtype=bool)
    from collections import deque

    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, h - 1):
            if mask[y, x]:
                visited[y, x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if mask[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((x, y))
    while q:
        x, y = q.popleft()
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny, nx] and mask[ny, nx]:
                visited[ny, nx] = True
                q.append((nx, ny))

    # Isolated magenta blobs (ghost poses) that didn't touch the edge.
    strong = (dist < 38) | ((r > 170) & (b > 120) & (g < 55))
    visited |= strong & mask

    out = rgba.copy()
    out[visited, 3] = 0
    out[out[:, :, 3] == 0, :3] = 0
    im_out = Image.fromarray(out, "RGBA")
    if erode:
        alpha = im_out.split()[3].filter(ImageFilter.MinFilter(erode))
        im_out.putalpha(alpha)
        arr = np.array(im_out)
        arr[arr[:, :, 3] == 0, :3] = 0
        im_out = Image.fromarray(arr, "RGBA")
    return im_out


def content_bbox(im: Image.Image, a_min: int = 24) -> tuple[int, int, int, int] | None:
    a = np.array(im.split()[3])
    ys, xs = np.where(a > a_min)
    if len(xs) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def align_sequence(images: list[Image.Image], height: int, pad: int = 10) -> list[Image.Image]:
    boxes = [content_bbox(im) for im in images]
    if any(b is None for b in boxes):
        raise RuntimeError("empty chroma frame")
    x0 = min(b[0] for b in boxes)  # type: ignore
    y0 = min(b[1] for b in boxes)  # type: ignore
    x1 = max(b[2] for b in boxes)  # type: ignore
    y1 = max(b[3] for b in boxes)  # type: ignore
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(images[0].width, x1 + pad)
    y1 = min(images[0].height, y1 + pad)
    cropped = [im.crop((x0, y0, x1, y1)) for im in images]
    cw, ch = cropped[0].size
    scale = height / ch
    nw = max(1, int(round(cw * scale)))
    nh = height
    return [im.resize((nw, nh), Image.Resampling.LANCZOS) for im in cropped]


def save_webp_seq(images: list[Image.Image], dest: Path) -> list[str]:
    dest.mkdir(parents=True, exist_ok=True)
    for old in dest.glob("*.webp"):
        old.unlink()
    names = []
    for i, im in enumerate(images):
        name = f"{i:02d}.webp"
        im.save(dest / name, "WEBP", quality=82, method=6)
        names.append(name)
    return names


def save_gif(images: list[Image.Image], path: Path, ms: int) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    frames = []
    for im in images:
        bg = Image.new("RGBA", im.size, (18, 17, 20, 255))
        bg.alpha_composite(im)
        frames.append(bg.convert("P", palette=Image.Palette.ADAPTIVE, colors=240))
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=ms, loop=0, disposal=2)


def process_video(name: str) -> dict:
    print(f"== {name} ==")
    raw = FRAMES / name
    frames = extract(VIDEOS[name], raw)
    print(f"  extracted {len(frames)}")
    idxs = [i for i in SAMPLE[name] if i < len(frames)]
    picked = []
    for i in idxs:
        cleaned = chroma(Image.open(frames[i]))
        (CLEAN / name).mkdir(parents=True, exist_ok=True)
        cleaned.save(CLEAN / name / f"{i:04d}.png")
        picked.append(cleaned)
    aligned = align_sequence(picked, TARGET_H[name])
    public = OUT_PUBLIC / name
    files = save_webp_seq(aligned, public)
    save_gif(aligned, PREVIEWS / f"{name}.gif", ms=90 if name in {"walk", "play", "eat"} else 120)
    # contact of first aligned
    aligned[0].save(PREVIEWS / f"{name}-0.png")
    aligned[len(aligned) // 2].save(PREVIEWS / f"{name}-mid.png")
    print(f"  wrote {len(files)} frames {aligned[0].size}")
    return {"frames": len(files), "size": aligned[0].size, "files": files}


def process_still(name: str) -> dict:
    print(f"== {name} still ==")
    cleaned = chroma(Image.open(STILLS[name]))
    aligned = align_sequence([cleaned], TARGET_H[name])
    dest = OUT_PUBLIC
    dest.mkdir(parents=True, exist_ok=True)
    out_name = "happy.webp" if name == "happy" else "blink.webp" if name == "blink" else "sit-still.webp"
    aligned[0].save(dest / out_name, "WEBP", quality=82, method=6)
    aligned[0].save(PREVIEWS / f"{name}.png")
    print(f"  wrote {out_name} {aligned[0].size}")
    return {"file": out_name, "size": aligned[0].size}


def main() -> None:
    for d in (CLEAN, FRAMES, PREVIEWS, OUT_PUBLIC):
        d.mkdir(parents=True, exist_ok=True)
    # drop old bust portraits so they cannot leak into the new character
    for stale in ("idle.webp", "lookL.webp", "lookR.webp", "hungry.webp", "eat.webp", "play.webp", "sleep.webp"):
        p = OUT_PUBLIC / stale
        if p.exists() and p.is_file():
            p.unlink()
    meta = {"anims": {}, "stills": {}}
    for name in VIDEOS:
        meta["anims"][name] = process_video(name)
        meta["anims"][name]["size"] = list(meta["anims"][name]["size"])
    for name in ("happy", "blink"):
        meta["stills"][name] = process_still(name)
        meta["stills"][name]["size"] = list(meta["stills"][name]["size"])
    (WORK / "manifest.json").write_text(json.dumps(meta, indent=2))
    print("done", json.dumps(meta, indent=2))


if __name__ == "__main__":
    main()
