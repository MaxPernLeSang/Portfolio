#!/usr/bin/env python3
"""Prépare des photos pour le site : redimensionne et compresse.

Usage :
    python3 outils/preparer-images.py photo1.jpg photo2.jpg ...
    python3 outils/preparer-images.py dossier/*.jpg

Chaque image est enregistrée dans img/ en JPEG (1800 px max sur le grand côté,
qualité 80). Une photo de 30 Mo passe à environ 300 Ko.
Il faut Pillow : pip3 install pillow
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

COTE_MAX = 1800
QUALITE = 80
SORTIE = Path(__file__).resolve().parent.parent / "img"


def nom_propre(chemin: Path) -> str:
    nom = chemin.stem.lower().replace(" ", "-").replace("_", "-")
    return "".join(c for c in nom if c.isalnum() or c == "-") + ".jpg"


def preparer(chemin: Path) -> None:
    with Image.open(chemin) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((COTE_MAX, COTE_MAX), Image.LANCZOS)
        cible = SORTIE / nom_propre(chemin)
        im.save(cible, "JPEG", quality=QUALITE, optimize=True, progressive=True)
    print(f"{chemin.name} -> img/{cible.name} ({im.width}x{im.height}, {cible.stat().st_size // 1024} Ko)")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    SORTIE.mkdir(exist_ok=True)
    for arg in sys.argv[1:]:
        preparer(Path(arg))
