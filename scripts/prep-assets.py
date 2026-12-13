"""Generate WebP gallery thumbnails from original public/photos/*.jpg files."""

from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PHOTOS_DIR = ROOT / "public" / "photos"
THUMBS_DIR = PHOTOS_DIR / "thumbs"


def generate_photo_thumbs(target_width: int = 440) -> None:
    THUMBS_DIR.mkdir(parents=True, exist_ok=True)
    photos = sorted(PHOTOS_DIR.glob("*.jpg"))
    total_bytes = 0
    for src in photos:
        dst = THUMBS_DIR / f"{src.stem}.webp"
        with Image.open(src) as img:
            img = ImageOps.exif_transpose(img).convert("RGB")
            w, h = img.size
            new_h = max(1, round(h * (target_width / w)))
            resized = img.resize((target_width, new_h), Image.Resampling.LANCZOS)
            resized.save(dst, "WEBP", quality=84, method=6)
        size = dst.stat().st_size
        total_bytes += size
        print(f"thumb: {dst.name} {target_width}x{new_h} ({size} bytes)")
    print(f"generated {len(photos)} thumbnails ({total_bytes} bytes total)")


if __name__ == "__main__":
    generate_photo_thumbs()
