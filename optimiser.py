# Optionnel : crée une copie .webp (beaucoup plus légère) à côté de chaque image du jeu.
# Usage : python optimiser.py  (à lancer dans le dossier yurei, nécessite : pip install pillow)
# Ensuite, mets WEBP = true dans index.html. Les PNG d'origine ne sont pas touchés.
import os
from PIL import Image
for racine, _, fichiers in os.walk("place"):
    if "overlay" in racine:
        continue
    for f in fichiers:
        nom, ext = os.path.splitext(f)
        if ext.lower() == ".png":
            Image.open(os.path.join(racine, f)).save(os.path.join(racine, nom + ".webp"), "WEBP", quality=82, method=6)
            print("ok", os.path.join(racine, nom + ".webp"))
