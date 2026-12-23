from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1] / "public" / "projects"


def blur_box(image, box, radius=22):
    x1, y1, x2, y2 = [int(value) for value in box]
    x1 = max(0, x1)
    y1 = max(0, y1)
    x2 = min(image.size[0], x2)
    y2 = min(image.size[1], y2)
    crop = image.crop((x1, y1, x2, y2)).filter(ImageFilter.GaussianBlur(radius))
    image.paste(crop, (x1, y1))


def redact(src_name, dest_name, boxes, crop_bottom=42):
    image = Image.open(ROOT / src_name).convert("RGB")
    width, height = image.size
    image = image.crop((0, 0, width, max(0, height - crop_bottom)))
    for box in boxes:
        blur_box(image, box)
    blur_box(image, (0, image.size[1] - 70, 180, image.size[1]), radius=20)
    image.save(ROOT / dest_name, quality=90)
    print(dest_name, image.size)


redact(
    "ricochet-dashboard-raw.png",
    "ricochet-dashboard.jpg",
    [(168, 300, 1024, 444)],
)
redact(
    "ricochet-campaigns-raw.png",
    "ricochet-campaigns.jpg",
    [
        (180, 155, 760, 250),
        (180, 275, 700, 375),
    ],
)
redact(
    "ricochet-tasks-raw.png",
    "ricochet-tasks.jpg",
    [(180, 395, 760, 469)],
)
redact(
    "ricochet-reports-raw.png",
    "ricochet-reports.jpg",
    [(180, 240, 1024, 465)],
)
redact(
    "ricochet-analytics-raw.png",
    "ricochet-analytics.jpg",
    [],
)
