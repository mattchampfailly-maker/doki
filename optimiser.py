# Convertit uniquement les PNG restants (place/overlay/*.png) en .webp allégés et redimensionnés (max 1200px de large).
# Ne touche à aucun fichier .webp existant (lieux et sprites conservés à leur qualité d'origine).
# Usage : python optimiser.py (à lancer dans le dossier yurei, nécessite : pip install pillow)
import os
from PIL import Image

MAX_LARGEUR = 1200

for racine, _, fichiers in os.walk("place"):
    for f in fichiers:
        nom, ext = os.path.splitext(f)
        if ext.lower() == ".png":
            chemin_src = os.path.join(racine, f)
            chemin_dst = os.path.join(racine, nom + ".webp")
            with Image.open(chemin_src) as im:
                if im.width > MAX_LARGEUR:
                    ratio = MAX_LARGEUR / im.width
                    im = im.resize((MAX_LARGEUR, int(im.height * ratio)), Image.Resampling.LANCZOS)
                im.save(chemin_dst, "WEBP", quality=88, method=6)
            print("PNG -> WebP :", chemin_dst)