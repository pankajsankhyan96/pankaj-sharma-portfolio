from pathlib import Path
from PIL import Image

ASSETS = Path(
    r"C:\Users\developer1\.cursor\projects\c-Users-developer1-Documents-GitHub-trough-wide\assets"
)
OUT = Path(__file__).resolve().parents[1] / "public" / "projects"

EURO = [
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-d1f2363d-7da4-4811-8af8-09540143ee0a.jpg",
        "eurocharged-home.jpg",
    ),
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-0200446a-0b57-4498-bb97-57ffb9072620.jpg",
        "eurocharged-locations.jpg",
    ),
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-b8e4e7e6-a004-486e-8015-347af4ab5d0f.png",
        "eurocharged-brands.jpg",
    ),
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-0b1fcfa7-c5b9-46ca-96d4-07d75af4accd.png",
        "eurocharged-tuning.jpg",
    ),
]

GUILDS = [
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-bce647d4-0106-442f-938d-39ff36cd1499.png",
        "guilds-connect.jpg",
    ),
    (
        "c__Users_developer1_AppData_Roaming_Cursor_User_workspaceStorage_45130660166f37e5802eeea7941f2253_images_image-0bcdf53b-b524-455e-9110-b23fbafb0eb9.png",
        "guilds-update.jpg",
    ),
]


def crop_browser(image):
    width, height = image.size
    top = 78
    bottom = 42
    return image.crop((0, top, width, height - bottom))


for src_name, dest_name in EURO:
    image = Image.open(ASSETS / src_name).convert("RGB")
    crop_browser(image).save(OUT / dest_name, quality=90)
    print(dest_name)

for src_name, dest_name in GUILDS:
    image = Image.open(ASSETS / src_name).convert("RGB")
    image.save(OUT / dest_name, quality=90)
    print(dest_name)
