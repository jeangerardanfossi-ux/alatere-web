# Alatere forMa : nuit bicolore, New York 2027

Variante de `../forma-papier-decoupe` (mêmes 8 journaux), en deux couleurs : bleu nuit et orange, silhouettes sombres, brume et reflets. Ambiance inspirée d'un reel d'elyar.vfx ; aucune image de ce reel n'est utilisée.

- `alatere-forma-nuit-bicolore-2027-jazz.mp4` : version courante, 45 s, 1080 x 1920, 30 i/s. Musique jazz originale ; infomerciales du BNI et prospection (Wall Street) sur deux plans séparés.
- `alatere-forma-nuit-bicolore-2027.mp4` : première version, avec *Joy to the World* (montage du commit précédent).
- `scene.js` : toute l'animation (`renderAt(t)`), `art/` : silhouettes (R = luminosité, G = lumière chaude, A = découpe).
- `preparer-silhouettes.py` : script qui a produit `art/` à partir des illustrations sources (chemins à adapter).
- Rendu : `node render.mjs <dossier three> <sortie> [--part i/n]`, puis ffmpeg.
- Son : `python3 musique-jazz.py musique.wav` (composition originale, clin d'oeil à « Auld Lang Syne », domaine public, à minuit), puis `python3 audio.py musique.wav son.wav -4` (bruitages et mixage).
