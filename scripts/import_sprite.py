"""
Import a PNG into Cocos Creator game assets as sprite-frame.
Usage: python scripts/import_sprite.py <source.png> <dest_folder>

Example:
  python scripts/import_sprite.py Temp/my_bg.png game/assets/textures/ui/
"""
import sys
import os
import shutil
import uuid
import json
from PIL import Image


def make_meta(image_uuid: str, name: str, width: int, height: int) -> dict:
    tex_uuid = f"{image_uuid}@6c48a"
    sf_uuid = f"{image_uuid}@f9941"
    hw = width / 2
    hh = height / 2
    return {
        "ver": "1.0.27",
        "importer": "image",
        "imported": True,
        "uuid": image_uuid,
        "files": [".json", ".png"],
        "subMetas": {
            "6c48a": {
                "importer": "texture",
                "uuid": tex_uuid,
                "displayName": name,
                "id": "6c48a",
                "name": "texture",
                "userData": {
                    "wrapModeS": "clamp-to-edge",
                    "wrapModeT": "clamp-to-edge",
                    "minfilter": "linear",
                    "magfilter": "linear",
                    "mipfilter": "none",
                    "anisotropy": 0,
                    "isUuid": True,
                    "imageUuidOrDatabaseUri": image_uuid,
                    "visible": False,
                },
                "ver": "1.0.22",
                "imported": True,
                "files": [".json"],
                "subMetas": {},
            },
            "f9941": {
                "importer": "sprite-frame",
                "uuid": sf_uuid,
                "displayName": name,
                "id": "f9941",
                "name": "spriteFrame",
                "userData": {
                    "trimThreshold": 1,
                    "rotated": False,
                    "offsetX": 0,
                    "offsetY": 0,
                    "trimX": 0,
                    "trimY": 0,
                    "width": width,
                    "height": height,
                    "rawWidth": width,
                    "rawHeight": height,
                    "borderTop": 0,
                    "borderBottom": 0,
                    "borderLeft": 0,
                    "borderRight": 0,
                    "packable": True,
                    "pixelsToUnit": 100,
                    "pivotX": 0.5,
                    "pivotY": 0.5,
                    "meshType": 0,
                    "vertices": {
                        "rawPosition": [-hw, -hh, 0, hw, -hh, 0, -hw, hh, 0, hw, hh, 0],
                        "indexes": [0, 1, 2, 2, 1, 3],
                        "uv": [0, height, width, height, 0, 0, width, 0],
                        "nuv": [0, 0, 1, 0, 0, 1, 1, 1],
                        "minPos": [-hw, -hh, 0],
                        "maxPos": [hw, hh, 0],
                    },
                    "isUuid": True,
                    "imageUuidOrDatabaseUri": tex_uuid,
                    "atlasUuid": "",
                    "trimType": "auto",
                },
                "ver": "1.0.12",
                "imported": True,
                "files": [".json"],
                "subMetas": {},
            },
        },
        "userData": {
            "type": "sprite-frame",
            "fixAlphaTransparencyArtifacts": False,
            "hasAlpha": True,
            "redirect": tex_uuid,
        },
    }


def main():
    if len(sys.argv) < 3:
        print("Usage: python scripts/import_sprite.py <source.png> <dest_folder>")
        sys.exit(1)

    src = sys.argv[1]
    dest_folder = sys.argv[2]

    if not os.path.exists(src):
        print(f"Error: file not found: {src}")
        sys.exit(1)

    os.makedirs(dest_folder, exist_ok=True)

    name = os.path.splitext(os.path.basename(src))[0]
    dest_png = os.path.join(dest_folder, f"{name}.png")

    # Copy PNG
    shutil.copy2(src, dest_png)

    # Read dimensions
    img = Image.open(dest_png)
    width, height = img.size

    # Generate UUID
    image_uuid = str(uuid.uuid4()).replace("-", "")[:32]
    # Format as cocos UUID (8-4-4-4-12 not needed, cocos uses plain hex)
    image_uuid = str(uuid.uuid4())

    # Write meta
    meta = make_meta(image_uuid, name, width, height)
    meta_path = dest_png + ".meta"
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)

    print(f"OK {dest_png}")
    print(f"OK {meta_path}")
    print(f"   Size: {width}x{height}, UUID: {image_uuid}")


if __name__ == "__main__":
    main()
