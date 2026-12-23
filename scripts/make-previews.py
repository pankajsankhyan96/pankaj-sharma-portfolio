from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1] / "public" / "projects"

PREVIEWS = [
    ("eurocharged.jpg", "Eurocharged", "Automotive business website", "#1b1a17", "#d7b48a"),
    ("guilds.jpg", "Guilds Control", "Desktop lighting app", "#111111", "#f2f2f2"),
    ("hihellohr.jpg", "HiHelloHR", "HRMS software", "#12324d", "#f4a261"),
]


def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/georgia.ttf" if not bold else "C:/Windows/Fonts/georgiab.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


for filename, title, subtitle, bg, accent in PREVIEWS:
    image = Image.new("RGB", (1280, 800), bg)
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((70, 70, 1210, 730), radius=36, outline=accent, width=3)
    draw.text((120, 250), title, fill="#f7f3eb", font=font(78, bold=True))
    draw.text((120, 360), subtitle, fill=accent, font=font(36))
    draw.text((120, 560), "Pankaj Sharma  ·  Full-stack work", fill="#d9d3c7", font=font(28))
    image.save(ROOT / filename, quality=90)
    print(filename)
