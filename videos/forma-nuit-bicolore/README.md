# Alatere forMa : nuit bicolore, New York 2027

Variante de `../forma-papier-decoupe` (mêmes 8 journaux), en deux couleurs : bleu nuit et orange, silhouettes sombres, brume et reflets. Ambiance inspirée d'un reel d'elyar.vfx ; aucune image de ce reel n'est utilisée.

- `alatere-forma-nuit-bicolore-2027-groupe.mp4` : version validée le 27 décembre 2026, 45 s, 1080 x 1920, 30 i/s. Trompette, saxophone alto, piano, contrebasse, batterie aux balais (script `musique-groupe.py`).
- `alatere-forma-nuit-bicolore-2027-trompette.mp4` : mêmes images, trompette seule en soliste (script `musique-trompette.py`).
- `alatere-forma-nuit-bicolore-2027-jazz.mp4` : mêmes images, première musique jazz (instruments virtuels, script `musique-jazz.py`) ; infomerciales du BNI et prospection (Wall Street) sur deux plans séparés.
- `alatere-forma-nuit-bicolore-2027.mp4` : première version, avec *Joy to the World* (montage du commit précédent).
- `scene.js` : toute l'animation (`renderAt(t)`), `art/` : silhouettes (R = luminosité, G = lumière chaude, A = découpe).
- `preparer-silhouettes.py` : script qui a produit `art/` à partir des illustrations sources (chemins à adapter).
- Rendu : `node render.mjs <dossier three> <sortie> [--part i/n]`, puis ffmpeg.
- Son : `python3 musique-trompette.py musique.wav <dossier>`, puis `python3 audio.py musique.wav son.wav` (bruitages et mixage).
  « Balade à minuit » est une composition originale, avec « Auld Lang Syne » (domaine public) à minuit. Les notes viennent d'enregistrements réels de l'Université de l'Iowa (Musical Instrument Samples, Lawrence Fritts : « may be downloaded and used for any projects, without restrictions », https://theremin.music.uiowa.edu/MIS.html), téléchargés au premier lancement.
  Pour la version groupe, remplacer `musique-trompette.py` par `musique-groupe.py`. Caisse claire aux balais, toms et grosse caisse : banque libre FluidR3 (`fluidsynth` et le module Python `mido` requis).
