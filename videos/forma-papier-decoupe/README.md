# Alatere forMa : New York en papier découpé (vertical 9:16)

`alatere-forma-papier-decoupe-2027.mp4` : 45 s, 1080 x 1920, 30 i/s, son original.

- `scene.js` : toute l'animation (`renderAt(t)`), titres des journaux dans `NEWS`, horaires dans `ST` et `NW_`.
- `art/` : pièces illustrées détourées (générées par IA, logo posé ensuite) et feuille de papier froissé.
- `musique.py` : arrangement original de « Jingle Bells » puis, à minuit, de « We Wish You a Merry Christmas » (airs du domaine public), joué avec la banque de sons libre FluidR3 GM. `python3 musique.py musique.wav` (mido, fluidsynth et fluid-soundfont-gm requis).
- `musique-joy.py` : variante « Joy to the World » (domaine public), pour `alatere-forma-papier-decoupe-2027-joy-to-the-world.mp4`. Bruitages accordés en ré : `python3 audio.py musique.wav son.wav -5`.
- `audio.py` : bruitages, mixés avec la musique : `python3 audio.py musique.wav son.wav` (numpy requis). Ses horaires suivent ceux de `scene.js`.
- `render.mjs` : `node render.mjs <dossier contenant node_modules/@fontsource/poppins> <sortie> [--part i/n]`, puis assemblage avec ffmpeg.

## Versions

- `alatere-forma-papier-decoupe-2027-arrivee-usa-prospection.mp4` : version actuelle, avec huit journaux (dont « de la prospection », dans le tableau du BNI), l'arrivée en avion de papier au-dessus de New York (`arrival` dans `scene.js`) et « Joy to the World ». C'est elle que `scene.js` et `audio.py` produisent.
- `alatere-forma-papier-decoupe-2027-arrivee-usa.mp4` : la même, sans le journal sur la prospection.
- `...-joy-to-the-world.mp4` et `alatere-forma-papier-decoupe-2027.mp4` (« Jingle Bells ») : versions précédentes, sans l'arrivée. Leur code est dans l'historique git.
