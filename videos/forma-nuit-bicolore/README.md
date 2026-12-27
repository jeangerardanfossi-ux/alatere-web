# Alatere forMa : nuit bicolore, New York 2027

Variante de `../forma-papier-decoupe` (même déroulé, mêmes 8 journaux, même musique), en deux couleurs : bleu nuit et orange, silhouettes sombres, brume et reflets. Ambiance inspirée d'un reel d'elyar.vfx ; aucune image de ce reel n'est utilisée.

- `alatere-forma-nuit-bicolore-2027.mp4` : 45 s, 1080 x 1920, 30 i/s.
- `scene.js` : toute l'animation (`renderAt(t)`), `art/` : silhouettes (R = luminosité, G = lumière chaude, A = découpe).
- `preparer-silhouettes.py` : script qui a produit `art/` à partir des illustrations sources (chemins à adapter).
- Rendu : `node render.mjs <dossier three> <sortie> [--part i/n]`, puis ffmpeg.
- Son : *Joy to the World* et bruitages, créés par `musique-joy.py` et `audio.py` dans `../forma-papier-decoupe`.
