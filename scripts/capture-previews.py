"""Capture live build preview thumbnails into public/builds/previews/<slug>.webp."""

import json
import subprocess
from io import BytesIO
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "builds" / "previews"


def load_builds() -> list[dict]:
    cmd = [
        "node",
        "--input-type=module",
        "-e",
        "import { DATA } from './data/resume.mjs'; console.log(JSON.stringify(DATA.featuredProjects.filter(p => p.liveUrl).map(p => ({ slug: p.slug, title: p.title, liveUrl: p.liveUrl }))));",
    ]
    out = subprocess.check_output(cmd, cwd=ROOT, text=True)
    return json.loads(out)


def capture_previews(thumb_width: int = 640, thumb_height: int = 400) -> None:
    builds = load_builds()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(
            viewport={"width": 960, "height": 600},
            device_scale_factor=1,
            color_scheme="light",
        )
        page = context.new_page()
        for build in builds:
            url = build["liveUrl"]
            dst = OUT_DIR / f"{build['slug']}.webp"
            page.goto(url, wait_until="load", timeout=30000)
            page.wait_for_timeout(1200)
            raw = page.screenshot(type="png")
            with Image.open(BytesIO(raw)) as img:
                resized = img.convert("RGB").resize(
                    (thumb_width, thumb_height), Image.Resampling.LANCZOS
                )
                resized.save(dst, "WEBP", quality=84, method=6)
            print(f"preview: {dst.name} {thumb_width}x{thumb_height} ({dst.stat().st_size} bytes)")
        browser.close()


if __name__ == "__main__":
    capture_previews()
